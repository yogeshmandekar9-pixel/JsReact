import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
import global from '../config';
const API_URL = "https://localhost:7129/";

const register = async (username, password, name) => {  
   return await axios.post(API_URL + "User/Create", {    
    'fullName': name,
    'userName': username,
    'password': password,
  }).then((response) => {
    console.log('API Response of registration.');
    return {'message':'User registered successfully!'};
    /*
    if (response.data.username) {
      AsyncStorage.setItem("user", JSON.stringify(response.data));
    }*/
  }).catch((error) => {
    console.log(error);
    return {'message':'User already Exist!'};
  });
};

const login = async  (username, password) => {  
  return await axios
    .post(API_URL + "User/Login", {
      username,
      password,
    })
    .then((response) => {
      return response.data;
    })
};

const requestotp = async(userName) => {
  const responseurl = global.url + global.api.requestotp;
  console.log(responseurl);
  return await axios.post(responseurl, { "userName": userName },
      {"headers": {
        'Content-Type': 'application/json'
      }
    }
    ).
    then((response) => 
      { 
        console.log(response);
        return response.data;
      });
}

const verifyotp = async(userName, otp) => {
  const responseurl = global.url + global.api.verifyotp;
  console.log(responseurl);
  return await axios.post(responseurl, { "userName": userName, otp: otp },
      {"headers": {
        'Content-Type': 'application/json'
      }
    }
    ).
    then((response) => 
      { 
        console.log(response);
        return response.data;
      });
}

const changepassword = (userName, password) => {
  const responseurl = global.url + global.api.changepassword;
  console.log(responseurl);
  return axios.post(responseurl, { "userName": userName, password: password },
      {"headers": {
        'Content-Type': 'application/json'
      }
    }
    ).then((response) => 
      { 
        console.log(response);
        return response.data;
      })
}

const logout = () => {
  AsyncStorage.removeItem("user");
 /* return axios.post(API_URL + "signout").then((response) => {
    return response.data;
  });*/
};

const getCurrentUser = () => {  
  return JSON.parse(AsyncStorage.getItem("user"));
};

const AuthService = {
  register,
  login,
  logout,
  getCurrentUser,
  requestotp,
  verifyotp,
  changepassword
}

export default AuthService;