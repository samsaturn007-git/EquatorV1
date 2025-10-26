import React, {useState} from 'react';
import CustomGradient from '../../components/global/CustomGradient';
import CustomSafeAreaView from '../../components/global/CustomSafeAreaView';
import ProfileDetails from '../../components/profile/ProfileDetails';
import ReelListTab from '../../components/profile/ReelListTab';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {Colors} from '../../constants/Colors';
import Icon from 'react-native-vector-icons/Ionicons';
import {RFValue} from 'react-native-responsive-fontsize';
import {useAppSelector} from '../../redux/reduxHook';
import {selectUser} from '../../redux/reducers/userSlice';

const ProfileScreen = () => {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const user = useAppSelector(selectUser) as User;

  const renderHeader = () => (
    <>
      <ProfileDetails user={user} />
      <View style={styles.tabBarContainer}>
        {['apps-sharp', 'heart', 'logo-tableau'].map((icon, index) => (
          <TouchableOpacity
            key={index}
            style={styles.tabBar}
            onPress={() => setFocusedIndex(index)}>
            <Icon
              name={icon}
              size={RFValue(20)}
              color={
                focusedIndex === index ? Colors.text : Colors.inactive_tint
              }
            />
          </TouchableOpacity>
        ))}
      </View>
    </>
  );

  const MyTabs = [
    {
      name: 'Reel',
      component: <ReelListTab user={user} type="post" header={renderHeader()} />,
      icon: 'apps-sharp',
    },
    {
      name: 'Liked',
      component: <ReelListTab user={user} type="liked" header={renderHeader()} />,
      icon: 'heart',
    },
    {
      name: 'History',
      component: <ReelListTab user={user} type="watched" header={renderHeader()} />,
      icon: 'logo-tableau',
    },
  ];

  return (
    <CustomSafeAreaView style={styles.container}>
      <View style={{flex: 1}}>
        {MyTabs[focusedIndex].component}
      </View>
      <CustomGradient position="bottom" />
    </CustomSafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
    overflow: 'hidden',
    paddingTop: 10,
    paddingVertical: 0,
    backgroundColor: Colors.background,
  },
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderColor: Colors.background,
  },
  tabBar: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
});

export default ProfileScreen;