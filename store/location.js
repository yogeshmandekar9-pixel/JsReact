import { createSlice } from "@reduxjs/toolkit";

const initialState = {};

const locationSlice = createSlice({
  name: "location",
  initialState:{
    latitude: [],
    longitude: [],
    humidity: [],
    temp: [],
    airQuality: [],
  },
  reducers: {
    getLatLang: (state, action) => {
     state.latitude = action.payload.coords.latitude;
      state.longitude = action.payload.coords.longitude;
    }, 
    getWeather: (state, action) => { 
      state.humidity = action.payload.main.humidity;
      state.temp = action.payload.main.temp;      
    },
    getAirQuaity: (state, action) => {
      state.airQuality = action.payload.components.co;
    }
  },
});

const { reducer, actions } = locationSlice;

export const { getLatLang, getWeather, getAirQuaity } = actions
export default reducer;