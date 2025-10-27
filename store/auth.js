import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setMessage } from "./message";
import AsyncStorage from '@react-native-async-storage/async-storage';
const base64 = require('js-base64'); 
import AuthService from "./../utilities/auth.service";
import { Buffer } from 'buffer'
const user = AsyncStorage.getItem("user");

export const register = createAsyncThunk(
  "auth/register",
  async ({ username, password, name }, thunkAPI) => {
    
      const response = await AuthService.register(username, Buffer.from(password, 'utf-8').toString('base64'), name);
     // console.log('in response auth');
     // console.log(response);
     // thunkAPI.dispatch(setMessage(response.data.message));
      if(response.data.data.code == 200)
      return response;
      else
      {
      const message = "There is some error!";
      console.log('in auth error');
      //   console.log(error);
      thunkAPI.dispatch(setMessage(message));
        return thunkAPI.rejectWithValue();

      }
    
  }
);

export const login = createAsyncThunk(
  "auth/login",
  async ({ username, password }, thunkAPI) => {
    
    //const data = await AuthService.login(username, Buffer.from(password, 'utf-8').toString('base64'));
    const data = await AuthService.login(username, password);
    if(data.data.token !=undefined)
    {
      const token = data.data.token;
      const refreshtoken = data.data.refreshtoken;
      await AsyncStorage.setItem("token", token);        
      await AsyncStorage.setItem("refreshtoken", refreshtoken);        
      const user = Buffer.from(data.data.token, 'base64').toString('utf-8');
      return { user: user};
    }
      return null;    
} 
);

export const logout = createAsyncThunk("auth/logout", async () => {
  await AuthService.logout();
});
/*
const initialState = user
  ? { isLoggedIn: true, user }
  : { isLoggedIn: false, user: null };
*/
const authSlice = createSlice({
  name: "auth",
  initialState:{
    isLoggedIn: false,
    user: [],
  },
  reducers: {
  },
  extraReducers: (builder) => {
    builder
    .addCase(register.fulfilled,(state, action) => {
      state.isLoggedIn = false;
    })
    .addCase(register.rejected, (state, action) => {
      state.isLoggedIn = false;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.isLoggedIn = true;
      state.user = action.payload.user;
      console.log('state user = ');
      console.log(state.user);
    })
    .addCase(login.rejected, (state, action) => {
      state.isLoggedIn = false;
      state.user = null;
    })
    .addCase(logout.fulfilled, (state, action) => {
      state.isLoggedIn = false;
      state.user = null;
    })
    .addCase(logout.rejected, (state, action) => {
      state.isLoggedIn = false;
      state.user = null;
    })
  },
});

//const { reducer } = authSlice;
export default authSlice.reducer;