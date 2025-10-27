import axios from 'axios';
import global from './../config';
import AsyncStorage from '@react-native-async-storage/async-storage';
const api = axios.create({
  baseURL: global.baseURL, //replace with your BaseURL
  headers: {
    'Content-Type': 'application/json', // change according header type accordingly
  },
});
// Add a request interceptor
api.interceptors.request.use(
    async (config) => {
        let token = '';
        await AsyncStorage.getItem("token").then((value) => { 
          token = value;
        })
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );
// Add a response interceptor


export default api;