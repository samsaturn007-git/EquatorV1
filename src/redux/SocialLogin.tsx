import {Alert} from 'react-native';
import {navigate, resetAndNavigate} from '../utils/NavigationUtil';
import {setUser} from './reducers/userSlice';
import {token_storage} from './storage';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import axios from 'axios';
import {LOGIN} from './API';
import {appAxios} from './apiConfig';
import {
  LoginManager,
  AccessToken,
  GraphRequest,
  GraphRequestManager,
} from 'react-native-fbsdk';

interface RegisterData {
  id_token: string;
  provider: string;
  name: string;
  email: string;
  userImage: string;
}

const handleSignInSuccess = async (res: any, dispatch: any) => {
  token_storage.set('access_token', res.data.tokens.access_token);
  token_storage.set('refresh_token', res.data.tokens.refresh_token);
  await dispatch(setUser(res.data.user));
  resetAndNavigate('BottomTab');
};

const handleSignInError = (error: any, data: RegisterData) => {
  console.log('Login error:', error);
  
  // Check if it's a timeout error
  if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
    Alert.alert(
      'Connection Timeout',
      'Unable to connect to server. Please check if the server is running and your network connection.',
    );
    return;
  }
  
  // Check if there's no response (network error)
  if (!error.response) {
    Alert.alert(
      'Network Error',
      'Unable to reach the server. Please check your internet connection and ensure the server is running.',
    );
    return;
  }
  
  if (error.response.status == 401) {
    navigate('RegisterScreen', {
      ...data,
    });
    return;
  }
  Alert.alert('We are facing issues, try again later');
};

export const signInWithGoogle = () => async (dispatch: any) => {
  try {
    await GoogleSignin.hasPlayServices();
    await GoogleSignin.signOut();
    const {idToken, user} = await GoogleSignin.signIn();
    await axios
      .post(LOGIN, {
        provider: 'google',
        id_token: idToken,
      }, {
        timeout: 30000, // 30 seconds timeout
      })
      .then(async res => {
        await handleSignInSuccess(res, dispatch);
      })
      .catch((err: any) => {
        const errorData = {
          email: user.email,
          name: user.name,
          userImage: user.photo,
          provider: 'google',
          id_token: idToken,
        };
        handleSignInError(err, errorData as RegisterData);
      });
  } catch (error) {
    console.log('GOOGLE ERROR', error);
  }
};

export const signInWithFacebook = () => async (dispatch: any) => {
  LoginManager.logOut();
  LoginManager.logInWithPermissions(['email public_profile']).then(
    result => {
      if (result.isCancelled) {
      } else {
        AccessToken.getCurrentAccessToken().then(async (data: any) => {
          const infoRequest = new GraphRequest(
            '/me?fields=name,picture,email',
            null,
            async (err: any, result: any) => {
              if (err) {
                Alert.alert('Facebook Error');
                return;
              }
              console.log(result, err);

              await axios
                .post(LOGIN, {
                  provider: 'facebook',
                  id_token: data?.accessToken,
                }, {
                  timeout: 30000, // 30 seconds timeout
                })
                .then(async res => {
                  await handleSignInSuccess(res, dispatch);
                })
                .catch((err: any) => {
                  const errorData = {
                    email: result.email,
                    name: result.name,
                    userImage: result?.picture?.data?.url,
                    provider: 'facebook',
                    id_token: data?.accessToken,
                  };
                  handleSignInError(err, errorData);
                });
            },
          );

          new GraphRequestManager().addRequest(infoRequest).start();
        });
      }
    },
    error => {
      console.log(`FB Error`, error);
    },
  );
};
