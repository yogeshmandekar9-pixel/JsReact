import React, { useState, useCallback, useEffect, useContext } from 'react'
import { useNavigation } from "@react-navigation/native";
import { TouchableOpacity, Text, View, Image, StyleSheet, Pressable, Modal, Button, ScrollView, SafeAreaView, TextInput } from 'react-native'
import styles from './../css/Style.module.css'
import { StatusBar } from 'expo-status-bar';
import { FlatGrid } from 'react-native-super-grid';
import IconButton from './../components/IconButton';
import { useDispatch, useSelector } from "react-redux";
import { logout } from "./../store/auth";
import AsyncStorage from '@react-native-async-storage/async-storage';
import WavyHeader from "../components/WavyHeader";
import UserLogin from './UserLogin';
import AddEditForm from '../Forms/Form';
import global from './../config';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import axios from 'axios';
import { handleChange, handleUsernameValidation } from "../utilities/formUtilities";
import { Context, getTheme, themes } from './Context';
export default function Home(props) {
  const stylecontainer = 
  StyleSheet.create({
    scrollContainer: {
      flexGrow:1 //added flexGrow
    }
  });
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const [errors, setErrors] = useState('');
  const [context, setContext, forceUpdate] = useContext(Context);
  let theme = getTheme(context);
  const [modalVisible, setModalVisible] = useState(false);
  let [items, setItems] = useState([
    { name: 'Add Device' },
    { name: 'My Device', type: 'device' },
    { name: 'Studio' },
    { name: 'FAQs' },
    { name: 'Contact Us' },
    { name: 'Push Notifications' }
  ]);
  const updateState = (item) => {
    const itemIndex = items.findIndex((data) => data.name === item.name);
    const newArray = [
      ...items.slice(0, itemIndex),
      item,
      ...items.slice(itemIndex + 1)
    ];
    setItems(newArray);
  };

   const deleteitemFromState = (name) => {
    const updateitems = items.filter((item) => item.name !== name);
    setItems(updateitems);
  };

  const addItemToState = (item) => {
    items.splice(1, 0, item);
    setItems(items);
  };

    let devices = [];
    const responseurl = global.url + global.api.devices;
    useEffect(() => {
     
    const fetch = async() =>{
      await axios.post(responseurl, {},
      {
        "headers": {
          'Content-Type': 'application/json'
        }
      }
    ).
      then((response) => {
        //  console.log(response);
         // console.log(items);
          response.data.data.devices.forEach(device => {
            const name = device.deviceName;
          setItems((item) => addItemToState({ name: name, type : 'device'}));
      });
    });

  }

  fetch();
}, []);
   


const saveDeviceToDB = (name) => {
  const responseurl = global.url + global.api.createdevices;
  axios.post(responseurl, {"deviceName" : name},
    {
      "headers": {
        'Content-Type': 'application/json'
      }
    }
  ).
  then((response) => {
    if(response.data.data.code == 200)
    {
    form.name= '';
    setErrors('');
    console.log(response);
    }
  });
  return !items.map(a => a.name).includes(name);
}

let [form, setValues] = useState({ name: '' , type: 'device'});

  function navigateToPage(props) {
    if (props == 'Studio') {
      navigation.navigate('Studio');
    }
    if (props == 'Settings') {
      navigation.navigate('Settings');
    }
    if(props == 'Add Device')
    {
      setModalVisible(!modalVisible);
    }
    if (props == 'Push Notifications') {
      navigation.navigate('Notification');
    }
  }

  function handleLogout() {
    dispatch(logout());
  }
  
  

  const submitFormAdd = (e) => {
  
    if (form.name != '') {
      setValues(form);
      if (saveDeviceToDB(form.name)) {
        addItemToState(form);
        setModalVisible(false);
      }
      else
      {
         setErrors('Device already exists!');
      }
    }
    else {
      setErrors('Device name is required');
    }
    };

   const closemodal = (e) => {
    setModalVisible(false);
    form.name = '';
    setErrors('')
      }

  const styles = StyleSheet.create({

    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      width : 'auto',   
      height : '300px'  
    },
    modalView: {
      backgroundColor: 'white',
      borderRadius: 20,
      paddingTop: 40,
      paddingBottom : 60,
      alignItems: 'center',
      shadowColor: '#000',
      width : 'auto',   
      shadowOffset: {
        width: 0,
        height: 2,
      },
      justifyContent: "center",
      shadowOpacity: 0.25,
      position: 'initial',
      shadowRadius: 4,
      elevation: 5,
      top : 200,
      bottom : 10,
      marginLeft: 'auto',
      marginRight: 'auto',
      paddingLeft : 10,
      paddingRight : 10
    }
  })
  
  return (
<KeyboardAwareScrollView contentContainerStyle={stylecontainer.scrollContainer} innerRef={ref => {
            this.scroll = ref
        }}>
    <View className="h-full w-full items-center">

      <StatusBar style='dark' />
      <View className="h-fullflex pt-14">

        <Text className="text-left text-2xl object-left" style={{color: theme.textColor}}>Welcome to Airify   </Text>

      </View>
      <View className="h-full w-full flex justify-around pt-1">
      <ScrollView>
        <FlatGrid 
        scrollEnabled = {false}
          itemDimension={130}
          data={items}
          spacing={10}
          style={styles.gridView}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.itemName} onPress={() => navigateToPage(item.name)}>
              <View className="border-solid rounded bg-green items-center h-40 "

                style={[item.name == "Add Device" ? { borderColor: "#808080", borderWidth: 1 } : { borderColor: "#808080", borderWidth: 1, backgroundColor: (theme.backgroundColor) }]}>
                <View>
                  <Text > </Text>
                </View>
                {item.name === "Add Device"
                  ? <IconButton className="flex items-center pl-5" icon="add" color={theme.tileColor} size={54}  />
                  :
                  (
                    item.type === "device" ?

                      <IconButton className="flex items-center pl-5" icon="phone-portrait" color={theme.tileColor} size={54} /> 
                      : 
                      (item.name === "Studio" ? 
                        <IconButton className="flex items-center pl-5" icon="analytics" color={theme.tileColor} size={54} /> 
                        :
                        (item.name === "Contact Us" ? 
                          <IconButton className="flex items-center pl-5" icon="call" color={theme.tileColor} size={54} /> 
                          :
                          (item.name === "Settings" ? 
                            <IconButton className="flex items-center pl-5" icon="settings" color={theme.tileColor} size={54} />
                            :
                            (item.name === "Push Notifications" ? 
                              <IconButton className="flex items-center pl-5" icon="notifications-circle" color={theme.tileColor} size={54} />
                              :
                              <IconButton className="flex items-center pl-5 " icon="help-buoy" color={theme.tileColor} size={54} /> 
                          )
                        )
                
                        )
                      ))
                      
                }
                <Text className="text-center pt-2" style={{color: theme.textColor}}>{item.name}</Text>
                
              </View>
            </TouchableOpacity>
          )}
        />
        </ScrollView>
      </View>
      <View style={styles.centeredView}>
      <Modal statusBarTranslucent={true}
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        backgroundColor="black"
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}>
      <View className = "flex-row">
        <View className="h-400" style={{width:'100%'}}>
          <View style={styles.modalView} className="text-white">
          <SafeAreaView>
        <Text className="font-medium text-mint-green text-xl text-center mb-8" style={{color : theme.textColor}}>Add Device</Text>
        <TextInput placeholderTextColor={'gray'} placeholder='Device Name'
          className = "bg-black/5 ml-px ps-8 rounded-2xl mb-2 w-64 p-2"
          onChangeText={(val)=>{setErrors('');handleChange('name',setValues, form,val)}}
          value = {form.name}
          name = {'device'}
        /> 
                    {errors !== '' ? (
                      <Text className="text-red-900 mb-2">{errors} </Text>
                    ) : null
                    }

      {<View className = "flex-row  mt-8"><Pressable
       className= "mr-2 p-1 w-32 mr-1 h-10 items-center top-0 rounded-2xl shadow-sm shadow-mint-green" style={{backgroundColor: theme.tileColor}}
        onPress={(e) => { submitFormAdd(e); } }>
        <Text className="text-xl text-center text-white">
          Save</Text>
      </Pressable>
      <Pressable
        className= "mr-2 p-1 w-32 mr-1 h-10 items-center top-0 bg-mint-green rounded-2xl shadow-sm shadow-mint-green" style={{backgroundColor: theme.tileColor}}
        onPress={(e) => { closemodal(e); } }>
           <Text className="text-xl text-center text-white">
            Cancel</Text>
        </Pressable></View>}
    </SafeAreaView>
          {/*<AddEditForm items={items} className = "text-orange-600"
            addItemToState={addItemToState}
            setModalVisible = {setModalVisible}
            saveDeviceToDB = {saveDeviceToDB}
          />
            /* <Pressable
              style={[styles.button, styles.buttonClose]}
              onPress={() =>  setModalVisible(!modalVisible)}>
              <Text style={styles.textStyle}>Hide Modal</Text>
            </Pressable> */}
          </View>
        </View>
      </View>
      </Modal>
      {/* <Pressable
        style={[styles.button, styles.buttonOpen]}
        onPress={() => setModalVisible(true)}>
        <Text style={styles.textStyle}>Show Modal</Text>
      </Pressable> */}
    </View>
      
      
    </View>
    </KeyboardAwareScrollView>
  )

}
