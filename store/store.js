import { configureStore } from '@reduxjs/toolkit'
import authReducer from "./../store/auth";
import messageReducer from "./../store/message";
import locationReducer from "./../store/location";

const reducer = {
  auth: authReducer,
  message: messageReducer,
  location:locationReducer,
}

export const store = configureStore({
  reducer: reducer,
  devTools: true,
});