import React, { useState, useEffect, map, useContext } from 'react';
import {  StyleSheet, Text, View, Modal, TouchableOpacity, Image, ScrollView, FlatList, TextInput, Pressable } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Rate, AirbnbRating } from 'react-native-ratings';
import { LinearGradient } from 'expo-linear-gradient';
import { Context, getTheme, themes } from './Context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

export default function Rating({navigation}) {

  const [isModalVisible, setModalVisible] = useState(true);
  const [context, setContext, forceUpdate] = useContext(Context);
  const [rating, setRating] = useState(3);
  const [review, setReview] = useState([]);
  let theme = getTheme(context);
 // const navigation = useNavigation();
  const toggleModal = () => {
    //navigation.navigate('Settings')
    navigation.goBack();
    navigation.navigate('Settings')
  };
console.log('in rating page');
  const handleRating = () => {
      console.log('rating' + rating);
      console.log('comment' + review);
  }
  return (
    <View>
       <Modal >
          <View className="flex-1 items-center mt-4 flex-col rounded-2xl z-[1000] " >
          <View className="w-full rounded-2xl" >  
              <View className="justify-center flex-row items-center pt-10">   
                    <Text className="text-center text-lg">Write a Review</Text>
              </View>
              <View className="flex">    
                  <AirbnbRating reviews="" defaultRating={3} selectedColor={theme.tileColor} size={25} onFinishRating={(rating) => {setRating(rating);alert(rating)}}></AirbnbRating>
              </View>
              <View className="pt-10 pl-3 pr-3">
                                <TextInput className="h-[100] rounded-xl border-solid border-2 border-grey-100" 
                                multiline={true} placeholder='Comment' onChangeText={(text) => (setReview(text))} value={this.review}
                                numberOfLines={10}
                                >  </TextInput>
              </View>
              <View className = "w-full flex-row  mt-8 justify-center items-center">
                        <View className="w-36 justify-center items-center">
                          <Animated.View entering={FadeInDown.delay(300).duration(300).springify()}>
                              <Pressable className="p-3 rounded-2xl mb-3 shadow-sm w-32" 
                              style={{backgroundColor: theme.tileColor}} 
                              onPress={() =>{handleRating()}}>
                                  <Text className="text-xl font-bold text-center text-white">Send</Text> 
                              </Pressable>                      
                          </Animated.View >
                        </View>
                        <View className="w-34 justify-center items-center">
                        <Animated.View entering={FadeInDown.delay(300).duration(300).springify()}>
                              <Pressable className="w-32 p-3 rounded-2xl mb-3 shadow-sm" style={{backgroundColor: theme.tileColor}} 
                              onPress={() => {
                                    toggleModal()
                                  }}>
                                  <Text className="text-xl font-bold text-center text-white">Cancel</Text> 
                              </Pressable>                      
                          </Animated.View >

                        </View>
              </View>
              </View>
          </View>
        </Modal>
    </View>
  )
}
