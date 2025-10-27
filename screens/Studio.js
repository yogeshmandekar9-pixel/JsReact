import React, { useState, useEffect, map } from 'react';
import { Text, View,Dimensions } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faSun } from '@fortawesome/free-solid-svg-icons'
import Svg, { Path, G } from "react-native-svg";
import { library } from '@fortawesome/fontawesome-svg-core'
import axios from 'axios';
import { getWeather, getAirQuaity } from '../store/location';
import { useDispatch, useSelector } from "react-redux";
import { faCheckSquare, faThermometer, faThList } from '@fortawesome/fontawesome-free-solid'

library.add(faSun)
const logo = require("./../assets/logo.png");
const validator = require('validator');

export default function Studio(props) {

  const [weatherResponse, setWeatherResponse] = useState([]);
  const [airResponse, setAirResponse] = useState([]);

  const { latitude } = useSelector((state) => state.location);
  const { longitude } = useSelector((state) => state.location);

  /*
  const { humidity } = useSelector((state) => state.location);
  const { temp } = useSelector((state) => state.location);
  const { airQuality } = useSelector((state) => state.location);
  */

  const [humidity, setHumidity] = useState();
  const [temp, setTemp] = useState();
  const [airQuality, setAirQuality] = useState();

  const dispatch = useDispatch();

  const APP_KEY = process.env.OPEN_WEATHER_API_KEY;
  const WEATHER_API_ENDPOINT = `${process.env.WEATHER_API_URL}lat=${latitude}&lon=${longitude}&appid=${APP_KEY}&units=metric`;
  const AIR_API_ENDPOINT = `${process.env.AIR_API_URL}lat=${latitude}&lon=${longitude}&appid=${APP_KEY}`;
  const DeviceWidth = Dimensions.get('window').width
  useEffect(() => {
    const fetchWeatherData = async () => {
      const result = await axios.get(WEATHER_API_ENDPOINT);
      if (result.data.main) {
        // dispatch(getWeather(result.data));
        setHumidity(result.data.main.humidity);
        setTemp(result.data.main.temp);
      }
    }
    const fetchAirData = async () => {
      const result = await axios.get(AIR_API_ENDPOINT);
      if (result.data.list) {
        //dispatch(getAirQuaity(result.data.list[0]));
        setAirQuality(result.data.list[0].components.co);
      }
    }
    fetchWeatherData();
    fetchAirData();
  }, []);
  return (
    <View className="h-full w-full items-center">

      <View className="w-full flex justify-around pt-8">
        <Text className="mx-6">OUTDOOR AIR Provided by OpenWeather</Text>
      </View>
      <View className="w-full flex mx-4 pt-6 size-2.5">
        <View className="box-border mx-4 h-32 w-300 h-16 rounded-2xl p-4 border-4 border-green-500" >
        

          <View style={{ flexDirection: "column" }}>
            <View style={{ flex: 1, flexDirection: "row" }}>
              <View style={{ width: DeviceWidth * 0.25, height: DeviceWidth * 0.2, marginBottom: 1, }} >
                <Text> <FontAwesomeIcon icon={["fa", "sun"]}></FontAwesomeIcon>
                  &nbsp;{temp} °</Text>
              </View>
              <View style={{ width: DeviceWidth * 0.25, height: DeviceWidth * 0.2, marginBottom: 1, }} >
                <Text><FontAwesomeIcon icon={faThermometer} /> &nbsp;{humidity} %</Text>
              </View>
              <View style={{ width: DeviceWidth * 0.30, height: DeviceWidth * 0.2, marginBottom: 1, }} >
                <Text><FontAwesomeIcon icon={faThList} /> &nbsp;{airQuality} μg/m3</Text>
              </View>
 
            </View>
          </View>
        </View>
      </View>
    </View>
  )

}