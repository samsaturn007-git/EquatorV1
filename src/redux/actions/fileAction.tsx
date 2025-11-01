import axios from 'axios';
import {Alert} from 'react-native';
import {UPLOAD} from '../API';

export const uploadFile =
  (local_uri: string, mediaType: string) => async (dispatch: any) => {
    try {
      console.log('📤 Starting upload:', {
        url: UPLOAD,
        mediaType,
        uri: local_uri,
      });

      const formData = new FormData();
      
      // Determine the correct MIME type based on mediaType
      let mimeType = 'application/octet-stream';
      if (mediaType === 'reel_video') {
        mimeType = 'video/mp4';
      } else if (mediaType === 'reel_thumbnail' || mediaType === 'user_image') {
        mimeType = 'image/jpeg';
      }
      
      formData.append('image', {
        uri: local_uri,
        name: 'file',
        type: mimeType,
      });
      formData.append('mediaType', mediaType);
      
      const res = await axios.post(UPLOAD, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        transformRequest: (data, headers) => {
          // !!! override data to return formData
          // since axios converts that to string
          return formData;
        },
        onUploadProgress: progressEvent => {
          // use upload data, since it's an upload progress
          console.log('📊 Upload progress:', progressEvent);
          // iOS: {"isTrusted": false, "lengthComputable": true, "loaded": 123, "total": 98902}
        },
        timeout: 30000, // 30 second timeout
      });

      console.log('✅ Upload successful:', res.data);
      return res.data.mediaUrl;
    } catch (error: any) {
      console.error('❌ Upload failed:', {
        message: error.message,
        code: error.code,
        url: UPLOAD,
        response: error.response?.data,
        status: error.response?.status,
      });
      
      // More descriptive error messages
      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
        Alert.alert(
          'Network Error',
          'Cannot connect to server. Please check:\n\n' +
          '1. Your device is on the same WiFi network\n' +
          '2. Server is running\n' +
          '3. Firewall is not blocking the connection\n\n' +
          `Server: ${UPLOAD.replace('/file/upload', '')}`,
          [{text: 'OK'}]
        );
      } else if (error.code === 'ECONNABORTED') {
        Alert.alert(
          'Upload Timeout',
          'The upload took too long. Please try again with a smaller file or check your connection.',
          [{text: 'OK'}]
        );
      } else {
        Alert.alert(
          'Upload Error',
          error.response?.data?.message || error.message || 'An unknown error occurred',
          [{text: 'OK'}]
        );
      }
      
      return null;
    }
  };
