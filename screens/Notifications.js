import React, { useState, useEffect } from 'react';
import { Alert, Button, View, TouchableOpacity, Text, Platform } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });

export default function Notification(props) {

    const [expoPushToken, setExpoPushToken] = useState('');

    

    useEffect(() =>{
        async function configurePushNotification(){
            const{status} = await Notifications.getPermissionsAsync();
            let finalStatus = status;
            if (finalStatus !== 'granted') {
                const { status } = await Notifications.requestPermissionsAsync();
                finalStatus = status;
            }
            if (finalStatus !== 'granted') {
                Alert.alert('Permission Required','Push notification requires appropriate permission!');
                //handleRegistrationError('Permission not granted to get push token for push notification!');
                return;
            }

            const pushTokenData = (await Notifications.getExpoPushTokenAsync()).data;
            setExpoPushToken(pushTokenData);
            console.log(pushTokenData);
        }
        configurePushNotification();

        if (Platform.OS === 'android') {
            Notifications.setNotificationChannelAsync('default', {
              name: 'default',
              importance: Notifications.AndroidImportance.MAX,
              //vibrationPattern: [0, 250, 250, 250],
              //lightColor: '#FF231F7C',
            });
          }
       

    },[]);

    useEffect(() => {
        const subscription = Notifications.addNotificationReceivedListener((notification) => {
    
            console.log('Notification received!');
            console.log(notification);
    
        });
    
        return () => {
          subscription.remove();
    
        }
     
      }, []);

      
    function scheduleNotificationHandler(){
        console.log('in schedule notifications');
        Notifications.scheduleNotificationAsync({
        content:{
            title:'First local Notification',
            body: 'Body of notification',
            data: {userName: 'Swati' }
        },
        trigger:{
            seconds: 5
        }
        });
    }

    async function sendPushNotificationHandler(expoPushToken){
        console.log('In sending push notification');
        console.log(expoPushToken);
        const message = {
            to: expoPushToken,
            sound: 'default',
            title: 'Push Notification from Airify',
            body: 'And here is the body!',
            data: { someData: 'goes here' },
          };

        console.log(expoPushToken);
        console.log(message);
        const response = await fetch('https://exp.host/--/api/v2/push/send', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Accept-encoding': 'gzip, deflate',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(message),
          }).then((response) => response.json())
          .then((responseJson) => {
              console.log(responseJson);
          })
          .catch((error) => {
              console.error('Error:', error);
          });
          console.log(response);
    }

    return (
        <KeyboardAwareScrollView innerRef={ref => {
            this.scroll = ref
        }}>
            
            <View className="h-fullflex pt-6">
                    <TouchableOpacity onPress={scheduleNotificationHandler}>
                                        <Text className="font-medium text-mint-green">Schedule Notification</Text>
                                    </TouchableOpacity>
            </View>

            <View className="h-fullflex pt-6">
                    <TouchableOpacity onPress={async () => await sendPushNotificationHandler(expoPushToken)}>
                                        <Text className="font-medium text-mint-green">Send Push Notification</Text>
                                    </TouchableOpacity>
            </View>
        </KeyboardAwareScrollView>
    )

}