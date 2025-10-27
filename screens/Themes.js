import React, { useState, useEffect, map, useContext, createContext   } from 'react';
import { Text, View, Radio, Dimensions } from 'react-native';
import { RadioButton } from 'react-native-paper';
import { themes, Context } from './Context';
export default function Themes() {
const [context, setContext, forceUpdate] = useContext(Context);
  const updateRadio = function(value)
  {
    setContext(value);
  }
  
  return (
    <RadioButton.Group onValueChange={value => {updateRadio(value)}} value={context}>
    <View className="h-full w-full items-center">
      <View className="w-full flex justify-around pt-8 pl-8">
      <Text>Light</Text>
      <RadioButton value='light' />
      </View>
      <View className="w-full flex justify-around pt-8 pl-8">
      <Text>Dark</Text>
      <RadioButton value='dark' />
      </View>
      <View className="w-full flex justify-around pt-8 pl-8">
      <Text>Default</Text>
      <RadioButton value='default' />
      </View>
      <View className="w-full flex justify-around pt-8 pl-8">
      <Text>Red</Text>
      <RadioButton value='red' />
      </View>
      <View className="w-full flex justify-around pt-8 pl-8">
      <Text>Blue</Text>
      <RadioButton value='blue' />
      </View>
    </View>
    </RadioButton.Group>
  )

}
