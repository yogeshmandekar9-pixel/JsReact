import React, { useState, useEffect, useContext } from 'react';
import { useNavigation } from "@react-navigation/native";
import { Alert, Button, Image, Pressable, SafeAreaView, StyleSheet, Switch, Text, TextInput, View, ActivityIndicator, Modal } from 'react-native'
import styles from '../css/Style.module.css';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { handleChange, handleLoginPasswordValidation, handleUsernameValidation } from "../utilities/formUtilities";
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { FadeInUp } from 'react-native-reanimated';
import WavyHeader from "../components/WavyHeader";
import Overlay from "../components/Overlay";
import { useDispatch, useSelector } from "react-redux";
import { login } from "./../store/auth";
import { clearMessage } from "./../store/message";
import global from './../config';
import { showMessage, hideMessage } from "react-native-flash-message";

const lightlogo = require("../assets/light.png")

import { Context, getTheme, themes } from './Context';
const validator = require('validator');

import axios from 'axios';
export default function UserLogin(props) {

    const [context, setContext, forceUpdate] = useContext(Context);
    let theme = getTheme(context);
    const [formData, setFormData] = useState([]);
    const [errors, setErrors] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const { isLoggedIn } = useSelector((state) => state.auth);
    const { message } = useSelector((state) => state.message);

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const responseurl = global.url + global.api.test;
    useEffect(() => {
     
    const fetch = () =>{
      axios.post(responseurl, {userName: 'test@test.com'},
      {
        "headers": {
          'Content-Type': 'application/json'
        }
      }
    ).
      then((response) => {
          //console.log(response);
      });
    }
  fetch();
}, []);

    const handleFormValidation = () => {
        const usernameValidation = handleUsernameValidation(formData, setErrors);
        const passwordValidation = handleLoginPasswordValidation(formData, setErrors);
        if (!usernameValidation || !passwordValidation) {
            return false;
        }
        return true;
    };

    const handleSubmit = async() => {
        if (!handleFormValidation()) {
            return;
        }
        setLoading(true);
        const username = formData.username;
        const password = formData.password;
        dispatch(login({ username, password }))
            .unwrap()
            .then(() => {
                setLoading(false);
            })
            .catch((error) => {
                setErrorMessage('Wrong Username or Password.');
                setLoading(false);
            });
    };
    return (
        <KeyboardAwareScrollView innerRef={ref => {
            this.scroll = ref
        }}>
            <View className="h-full w-full items-center">
                <StatusBar style='light' />
                                <WavyHeader customHeight={2.72} customTop={3.72} customBgColor= {theme.tileColor} />

                <View className="flex items-center absolute pt-64">
                    <Animated.Text entering={FadeInUp.duration(1000).springify()} className="font-bold tracking-wider text-3xl text-bold" style={{color : theme.labelColor}}>Login</Animated.Text>
                </View>
                <View className="flex-row justify-around w-full absolute">
                    <Animated.Image entering={FadeInUp.delay(400).duration(1000).springify()} className="h-[225] w-[90]" source={lightlogo} />
                    <Animated.Image entering={FadeInUp.delay(700).duration(1000).springify()} className="h-[160] w-[65]  " source={lightlogo} />
                </View>
                <View className="h-full w-full flex justify-around pt-24">
                    {errorMessage && (<View className="flex pb-12 pl-6 text-red-600"><Text style={{color: 'red'}}>{errorMessage}</Text></View>)}
                    <View className="flex h-full mx-4 space-y-4">
                        <Animated.View entering={FadeInDown.duration(1000).springify()} className="bg-black/5 p-5 rounded-2xl w-full">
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

                        <Animated.View entering={FadeInDown.delay(200).duration(1000).springify()} className="bg-black/5 p-5 rounded-2xl w-full mb-3">
                            <TextInput id="password" placeholderTextColor={'gray'} placeholder='Password' secureTextEntry
                                value={formData.password}
                                onBlur={() => handleLoginPasswordValidation(formData, setErrors)}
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

                        <Animated.View entering={FadeInDown.delay(400).duration(1000).springify()} className="flex flex-row justify-end">
                            <TouchableOpacity onPress={() => navigation.push('ForgotPassword')}>
                                <Text className="font-medium"  style={{color: theme.tileColor}}>Forgot Password?</Text>
                            </TouchableOpacity>

                        </Animated.View >
                        <Animated.View entering={FadeInDown.delay(600).duration(1000).springify()} className="w-full ">
                            <Pressable   className="w-full p-3 rounded-2xl mb-3 shadow-sm" style={{backgroundColor: theme.tileColor}} onPress={handleSubmit} >
                                <Text className="text-xl font-bold text-center text-white">LOGIN
                               
                                </Text> 
                            </Pressable>
                            <Overlay loading={loading}></Overlay>                            
                        </Animated.View >
                        
                        <Animated.View entering={FadeInDown.delay(800).duration(1000).springify()} className="flex-row justify-center">
                            <Text className="text-gray-500">Don't have an account? </Text>
                            <TouchableOpacity onPress={() =>
                                navigation.push('UserRegister')
                            }>
                                <Text className="font-medium" style={{color: theme.tileColor}}>Register</Text>
                            </TouchableOpacity>
                        </Animated.View>
                        <View>
                            <Pressable className="flex-row justify-center" onPress={() => Alert.alert("Privacy!")}>
                                <Text className="font-medium " style={{color: theme.tileColor}}>Privacy</Text>
                            </Pressable>

                        </View>
                    </View>
                </View>
            </View>
        </KeyboardAwareScrollView>
    )

}


