import React, { useState, useEffect, useContext } from 'react'
import { useNavigation } from "@react-navigation/native";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { Alert, Button, Image, Pressable, SafeAreaView, TouchableOpacity, Text, TextInput, View, ActivityIndicator } from 'react-native'
import styles from './../css/Style.module.css'
import { handleChange, handlePasswordValidation, handleConfirmPasswordValidation, handleUsernameValidation, handleNameValidation } from "../utilities/formUtilities"
import PasswordStrengthMeterBar from 'react-native-password-strength-meter-bar';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { FadeInUp } from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';
import WavyHeader from "../components/WavyHeader";
import Overlay from "../components/Overlay";
import { register } from "./../store/auth";
import { useDispatch, useSelector } from "react-redux";
import AuthService from "./../utilities/auth.service";
import axios from "axios";
import { showMessage, hideMessage } from "react-native-flash-message";
const lightlogo = require("../assets/light.png")
const validator = require('validator');
import { Buffer } from 'buffer';
const API_URL = process.env.API_URL;
import { Context, getTheme, themes } from './Context';
export default function UserRegister(props) {
  const [context, setContext, forceUpdate] = useContext(Context);
  let theme = getTheme(context);
  const [formData, setFormData] = useState([]);
  const [errors, setErrors] = useState([]);
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const dispatch = useDispatch();

  const handleFormValidation = () => {
 
    const nameValidation = handleNameValidation(formData, setErrors);
    const usernameValidation = handleUsernameValidation(formData, setErrors);
    const passwordValidation = handlePasswordValidation(formData, setErrors);
    const confirmpasswordValidation = handleConfirmPasswordValidation(formData, setErrors);
    
    if (!nameValidation || !confirmpasswordValidation || !usernameValidation || !passwordValidation) {      
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!handleFormValidation()) {
      return;
    }//else{
        let isValidPassword = {};
        const username = formData.username;
        const password = formData.password;
        const name = formData.name;
        try
        {
          setLoading(true);
          isValidPassword = await axios.post(API_URL + "User/Create", {    
                            'fullName': name,
                            'userName': username,
                            'password': password,
                            }).
                            then((response) => 
                              { 
                                setLoading(false);
                                return response.data;
                              }).catch((error) => {
                                setErrorMessage('User registration failed!');
                                setLoading(false);
                            });;

          
        }catch(error)
        {
          console.log(error);
          console.log('Error while Registration.');
        }
        if (isValidPassword.data.code == 200) {
          console.log('User updated successfully!');
          navigation.push('UserLogin')
          }
          showMessage({
            message: isValidPassword.data.message,
            description: isValidPassword.data.code == 200 ? "Success" : "Error",
            type: isValidPassword.data.code == 200 ? "success" : "error",
          });
  };

  return (
    <KeyboardAwareScrollView>
      <View className="h-full w-full items-center">
        <StatusBar style='light' />
        <WavyHeader customHeight={3.72} customTop={4.72} customBgColor= {theme.tileColor} />
            <View className="flex items-center absolute pt-48">
                <Animated.Text entering={FadeInUp.duration(1000).springify()} className="font-bold tracking-wider text-3xl" style={{color : theme.labelColor}}>Sign Up</Animated.Text>
            </View>
            <View className="flex-row justify-around w-full absolute">
                <Animated.Image entering={FadeInUp.delay(400).duration(1000).springify()} className="h-[175] w-[70]" source={lightlogo} />
                <Animated.Image entering={FadeInUp.delay(700).duration(1000).springify()} className="h-[100] w-[40]  " source={lightlogo} />
            </View>
        
         <View className="h-full w-full flex justify-around">
        
            <View className="flex h-full mx-4 space-y-3 pt-20">
           
          <Animated.View entering={FadeInDown.duration(1000).springify()} className="bg-black/5 p-5 rounded-2xl w-full">  
            <TextInput id="name"  placeholderTextColor={'gray'}  placeholder='Full Name'
                onBlur={() => handleNameValidation(formData, setErrors)}
                onFocus={() => handleChange("name", setErrors, errors, "")}
                onChangeText={(value) =>
                  handleChange("name", setFormData, formData, value)
                } autoCorrect={false} value={formData.name} 
                    autoCapitalize='none' />
                {errors.name !== null && (
                    errors.name ? (
                        <Text style={{color: 'red'}}>{errors.name}</Text>
                    ) : null
                )}
          </Animated.View >
            <Animated.View entering={FadeInDown.delay(200).duration(1000).springify()} className="bg-black/5 p-5 rounded-2xl w-full">
              <TextInput id="username"
                placeholderTextColor={'gray'} placeholder='Email'
                onBlur={() => handleUsernameValidation(formData, setErrors)}
                onFocus={() => handleChange("username", setErrors, errors, "")}
                onChangeText={(value) =>
                  handleChange("username", setFormData, formData, value)
                } autoCorrect={false} value={formData.username}
                autoCapitalize='none' />
              {errors.username !== null && (
                errors.username ? (
                  <Text style={{color: 'red'}}>{errors.username}</Text>
                ) : null
              )}

            </Animated.View>
            <Animated.View entering={FadeInDown.delay(400).duration(1000).springify()} className="bg-black/5 p-5 rounded-2xl w-full">
              <TextInput id="password" placeholderTextColor={'gray'} placeholder='Password' secureTextEntry
                value={formData.password}
                onBlur={() => handlePasswordValidation(formData, setErrors)}
                onFocus={() => handleChange("password", setErrors, errors, "")}
                onChangeText={(value) =>
                  handleChange("password", setFormData, formData, value)}
                autoCorrect={false}
                autoCapitalize='none' />
              {errors.password !== null && (
                errors.password ? (
                  <Text style={{color: 'red'}}>{errors.password} </Text>
                ) : null
              )}


            </Animated.View >
            <Animated.View entering={FadeInDown.delay(600).duration(1000).springify()} className="bg-black/5 p-5 rounded-2xl w-full mb-2">
              <TextInput id="password" placeholderTextColor={'gray'} placeholder='Confirm Password' secureTextEntry
                value={formData.confirmpassword}
                onBlur={() => handleConfirmPasswordValidation(formData, setErrors)}
                  onFocus={() => handleChange("confirmpassword", setErrors, errors, "")}
                  onChangeText={(value) =>
                    handleChange("confirmpassword", setFormData, formData, value)
                  }  autoCapitalize='none' /> 
                  {errors.confirmpassword !== null && (
                    errors.confirmpassword ? (
                        <Text style={{color: 'red'}}>{errors.confirmpassword} </Text>
                    ) : null   
                )}                
            </Animated.View >
          
            <Animated.View entering={FadeInDown.delay(800).duration(1000).springify()} className="w-full">
              <Pressable className="w-full p-3 rounded-2xl mb-3 shadow-sm shadow-mint-green" style={{backgroundColor:theme.tileColor}} onPress={handleSubmit} >
                <Text className="text-xl font-bold text-white text-center" >Sign Up</Text>
              </Pressable>
              <Overlay  loading={loading} />
            </Animated.View >
            <Animated.View entering={FadeInDown.delay(1000).duration(1000).springify()} className="flex-row justify-center">
              <Text className="text-gray-500">Already have an account? </Text>
              <TouchableOpacity onPress={() =>
                navigation.push('UserLogin')
              }>
                <Text className="font-medium" style={{color:theme.tileColor}}>Login</Text>
              </TouchableOpacity>
            </Animated.View>
            <Animated.View entering={FadeInDown.delay(1000).duration(1000).springify()} className="flex-row justify-center" >
                    <Pressable className="flex-row justify-center" onPress={() => Alert.alert("Privacy!")}>
                        <Text className="font-medium" style={{color:theme.tileColor}}>Privacy</Text>
                    </Pressable>

                    </Animated.View>
          </View>

         
        </View>

      </View>
      </KeyboardAwareScrollView>
 
  )

}