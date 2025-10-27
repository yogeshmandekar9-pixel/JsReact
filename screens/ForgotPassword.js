import React, { useState, useEffect, useContext } from 'react';
import { useNavigation } from "@react-navigation/native";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { Pressable, Text, TextInput, View, TouchableOpacity, StyleSheet,Alert } from 'react-native'
import { handleChange, handleConfirmValidation, handlePasswordValidation, handleUsernameValidation } from "../utilities/formUtilities"
const base64 = require('js-base64');
import Animated, { BounceInLeft, BounceInRight, BounceOutRight, FadeInDown, FadeOutLeft } from 'react-native-reanimated';
import { FadeInUp } from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';
import WavyHeader from "../components/WavyHeader";
import OTPTextView from 'react-native-otp-textinput'; 
import Overlay from "../components/Overlay";            
import AuthService from "./../utilities/auth.service";
import { Context, getTheme, themes } from './Context';
const lightlogo = require("../assets/light.png")
const validator = require('validator');
import { showMessage, hideMessage } from "react-native-flash-message";
import { Colors } from '../constants/Colors';

import { Buffer } from 'buffer'
export default function ForgotPassword(props) {
      const [context, setContext, forceUpdate] = useContext(Context);
      let theme = getTheme(context);

  const [formData, setFormData] = useState([]);
  const [errors, setErrors] = useState([]);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const handleFormValidation = () => {
    const usernameValidation = handleUsernameValidation(formData, setErrors);
    if (!usernameValidation) {
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    let isValidEmail = {};
    console.log("Request OTP.");

    if (!handleFormValidation()) {
      return;
    }
    setLoading(true);
    try {
      isValidEmail = await AuthService.requestotp(formData.username);
      if(isValidEmail)
      {
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
    }
    if (isValidEmail.data.code == 200) {
      setOtpConfirmed(false);
      setEmailSent(true);
      setLoading(false);
      console.log("OTP reqeusted successfully.")
    }
    showMessage({
      message: isValidEmail.data.message,
      description: isValidEmail.data.code == 200 ? "Success" : "Error",
      type: isValidEmail.data.code == 200 ? "success" : "error",
    });
  };
  const handleDone = async () => {
    // setOtpConfirmed(true);
    
     console.log(otptext);
     let isValidOTP = {};
     console.log("Verify OTP.");
     if (otptext.length != 5) {
       showMessage({
         message: "OTP is invalid!",
         description: "Error",
         type: "error",
       });
       return;
     }
     try {
       isValidOTP = await AuthService.verifyotp(formData.username, otptext);
       if (isValidOTP.data.code == 200) {
         setOtpConfirmed(true);
         setEmailSent(false);
         console.log("OTP verified succuesfully.")
       }
       showMessage({
         message: isValidOTP.data.message,
         description: isValidOTP.data.code == 200 ? "Success" : "Error",
         type: isValidOTP.data.code == 200 ? "success" : "error",
       });
     }
     catch (error) {
       const message =
         (error.response &&
           error.response.data &&
           error.response.data.message) ||
         error.message ||
         error.toString();
         console.log(message);
     }
     //setLoading(true);
     
   };
   const handleChangePassword = async () => {
    let isValidPassword = {};
    console.log("Change password.");
    //console.log(formData.username);
    //console.log(formData.password);
    errors.password = '';
    errors.confirmpassword = '';
    const confirmpasswordvalidation = handleConfirmValidation(password, confirmpassword, setErrors);
    if (!confirmpasswordvalidation) {
      return false;
    }
    if (password.length < 6 || errors.password != '' || errors.confirmpassword!='') {
      showMessage({
        message: "Password is invalid!",
        description: "Error",
        type: "error",
      });
      return;
    }    
    try {
      isValidPassword = await AuthService.changepassword(formData.username, Buffer.from(password, 'utf-8').toString('base64'));
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
        console.log(message);
    }
    //setLoading(true);
    if (isValidPassword.data.code == 200) {
    setEmailSent(false);
    setOtpConfirmed(false);
    console.log('Changed password successfully!');
    navigation.push('UserLogin')
    }
    showMessage({
      message: isValidPassword.data.message,
      description: isValidPassword.data.code == 200 ? "Success" : "Error",
      type: isValidPassword.data.code == 200 ? "success" : "error",
    });
  };

  const [otptext, setText] = useState("");
  const onChange = (textValue) => setText(textValue)
  const [password, setPassword] = useState("");
  const [isEmailSent, setEmailSent] = useState(false);
  const [isOtpConfirmed, setOtpConfirmed] = useState(false);
  const [confirmpassword, setConfirmPassword] = useState("");
  return (
    <KeyboardAwareScrollView innerRef={ref => {
      this.scroll = ref
    }}>
      <View className="h-full w-full items-center">
        <WavyHeader customHeight={2.8} customTop={3.55} customBgColor= {theme.tileColor} />
        <View className="flex items-center absolute pt-64">

          <Animated.Text entering={FadeInUp.duration(1000).springify()} className="font-bold tracking-wider text-3xl" style={{color : theme.labelColor}}>Forgot Password</Animated.Text>
        </View>
        <View className="flex-row justify-around w-full absolute">
          <Animated.Image entering={FadeInUp.delay(400).duration(1000).springify()} className="h-[225] w-[90]" source={lightlogo} />
          <Animated.Image entering={FadeInUp.delay(700).duration(1000).springify()} className="h-[160] w-[65]  " source={lightlogo} />
        </View>

        {isOtpConfirmed ? (
          <Animated.View entering={BounceOutRight.delay(1000).duration(2000).springify()} className="w-full flex justify-around pt-24">
            <View className="flex mx-4 space-y-2">
              <View className="w-full p-1 justify-left">
                <Text className="text-gray-500">Please enter a new password.</Text>
              </View>
              <View className="bg-black/5 p-5 rounded-2xl w-full">
              <TextInput id="password" placeholderTextColor={'gray'} placeholder='Password' secureTextEntry 
                value={password}  autoCorrect={false} autoCapitalize='none' onChangeText={(password) =>
                  setPassword(password)
                }/>
            {errors.password !== null && (
                errors.password ? (
                  <Text style={{color: 'red'}}>{errors.password}</Text>
                ) : null
              )}
            </View >
            <View className="bg-black/5 p-5 rounded-2xl w-full mb-2">
              <TextInput id="confirmpassword" placeholderTextColor={'gray'} placeholder='Confirm Password' secureTextEntry
                value={confirmpassword} autoCapitalize='none' 
                onChangeText={(confirmpassword) =>
                  setConfirmPassword(confirmpassword)
                }
                /> 
                {errors.confirmpassword !== null && (
                errors.confirmpassword ? (
                  <Text style={{color: 'red'}}>{errors.confirmpassword}</Text>
                ) : null
              )}
                
            </View >
            <View className="w-full pt-5">
                  <Pressable className="w-full p-3 rounded-2xl mb-3 shadow-sm " style={{backgroundColor: theme.tileColor}} onPress={handleChangePassword} >
                    <Text className="text-xl font-bold text-center text-white" >Change Password</Text>
                  </Pressable>
                </View >
            </View>
          </Animated.View>
        ) : (
          isEmailSent ? (
            <Animated.View entering={BounceInRight.duration(1000).springify()} className="w-full flex justify-around pt-24">
              <View className="flex mx-4 space-y-2">
                <View className="w-full p-1 justify-left">
                  <Text className="text-gray-500">Please enter your Verification Code.</Text>
                </View>
                <View className="w-full p-1 justify-left">
                  <Text className="text-gray-400 text-xs">We have sent a verification code to your registered email ID.</Text>
                </View>
                <View className="w-full p-1 justify-left pt-5">
                  <OTPTextView 
                    handleTextChange={onChange}
                    textInputStyle={{
                      borderRadius: 10,
                      borderWidth: 4,
                      color: theme.tileColor,
                    }}
                    inputType="text"
                    cellTextLength={1}
                    inputCount={5} 
                  />
                </View>
                <View className="w-full pt-5">
                  <Pressable className="w-full p-3 rounded-2xl mb-3 shadow-sm" style={{backgroundColor: theme.tileColor}} onPress={handleDone} >
                    <Text className="text-xl font-bold text-center text-white">Done</Text>
                  </Pressable>
                </View >
                <View>
                <TouchableOpacity onPress={() =>
                  navigation.push('UserLogin')
                }>
                  <Text className="font-medium" style={{color: theme.tileColor}}>Login now</Text>
                </TouchableOpacity>
                </View>
              </View>
            </Animated.View>
          ) : <View className="w-full flex justify-around pt-24">
            <View className="flex mx-4 space-y-4">
              <Animated.View entering={FadeInDown.duration(1000).springify()} className="w-full p-1 justify-left">
                <Text className="text-gray-500">Please enter your registered email ID.</Text>
              </Animated.View>
              <Animated.View entering={FadeInDown.delay(200).duration(1000).springify()} className="w-full p-1 justify-left">
                <Text className="text-gray-400 text-xs">We will send a verification code to your registered email ID.</Text>
              </Animated.View>
              <Animated.View entering={FadeInDown.delay(400).duration(1000).springify()} className="bg-black/5 p-5 rounded-2xl w-full">
                <TextInput id="username"
                  placeholderTextColor={'gray'} placeholder='Email Id'
                  onBlur={() => handleUsernameValidation(formData, setErrors)}
                  onFocus={() => handleChange("username", setErrors, errors, "")}
                  onChangeText={(value) =>
                    handleChange("username", setFormData, formData, value)
                  } autoCorrect={false} value={formData.username}
                  autoCapitalize='none' />

              </Animated.View>
              {errors.username !== null && (
                errors.username ? (
                  <Text style={{color: 'red'}}>{errors.username}</Text>
                ) : null
              )}
              <Animated.View entering={FadeInDown.delay(600).duration(1000).springify()} className="w-full">
                <Pressable className="w-full p-3 rounded-2xl mb-3 shadow-sm shadow-mint-green" onPress={handleSubmit} style={{backgroundColor:theme.tileColor}} >
                  <Text className="text-xl font-bold text-center text-white">Next</Text>
                </Pressable>
                <Overlay loading={loading}></Overlay>   
              </Animated.View >
              <Animated.View entering={FadeInDown.delay(800).duration(1000).springify()} className="flex-row justify-center">
                <TouchableOpacity onPress={() =>
                  navigation.push('UserLogin')
                }>
                  <Text className="font-medium" style={{color: theme.tileColor}}>Login now</Text>
                </TouchableOpacity>
              </Animated.View>
            </View>

          </View>
        )}
      </View>
    </KeyboardAwareScrollView>
  )
}
