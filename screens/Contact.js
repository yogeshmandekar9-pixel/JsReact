import React, { useState, useEffect, map } from 'react';
import { Text, View, Button, TouchableOpacity, StyleSheet, Image, Modal } from 'react-native';

import FeatherIcon from 'react-native-vector-icons/Feather';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from "@react-navigation/native";

export default function Contact({isVisible}) {

  const navigation = useNavigation();
  const [isModalVisible, setModalVisible] = useState(true);
  const toggleModal = () => {
    console.log('in toggle modal');
    setModalVisible(false);
    navigation.navigate('Settings')
  };


  return (   
    <View style={{ flex: 1}} >
      <Modal visible={isModalVisible}>
      <View className="flex-1 items-center flex-col rounded-2xl z-[1000] justify-around" >
      <LinearGradient colors={['#3EB489', '#b9e1cf', '#eef8f3']} className="rounded-2xl">
        <View className="w-[380] h-[770] rounded-2xl">  
          <View>
          <View className="ml-[350] pt-2">
              <TouchableOpacity
                onPress={() => {
                  toggleModal()
                }} className=""
               >
            <Text title="Hide modal">x</Text>
            </TouchableOpacity></View>
            </View> 
          <View className="pr-64">
              <View >
                <Image className="resize-none md:resize" style={{width:'50', height:'200'}} source={require('../assets/logo.png')}/>
              </View>
              <Text className="text-lg pl-5">Airify!</Text>                        
          </View>       
          <View className="pt-10 pl-5">
            <Text className="mr-64 text-lg">Hi there!</Text>
            <Text className="text-lg">How can we help you?</Text>
            
          </View>
          <View className="pl-4 ml-4 mr-4 mt-4 flex-row items-center bg-white order-t-[1px] rounded-tl-lg rounded-tr-lg">
              <TouchableOpacity
                onPress={() => {
                 
                }}
                style={styles.row}>
                <Text className="pl-2">Messages</Text>                
                

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="black"
                  name="message-square"
                  size={19} />
              </TouchableOpacity>              
            </View>
            <View className="pl-4 ml-4 mr-4 mb-4 flex-row items-center bg-white order-t-[1px] rounded-bl-lg rounded-br-lg border-t-[1px]">
              <TouchableOpacity
                onPress={() => {
                 
                }}
                style={styles.row}>
                <Text className="pl-2">Help</Text>                
                

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="black"
                  name="help-circle"
                  size={19} />
              </TouchableOpacity>              
            </View>
            <View className="pl-4 m-4 flex-row items-center bg-white order-t-[1px] rounded">
              <TouchableOpacity
                onPress={() => {
                 
                }}
                style={styles.row}>
                <Text className="pl-2">Send us a message</Text>                
                

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="black"
                  name="send"
                  size={19} />
              </TouchableOpacity>
            </View>
            <View className="pl-4 m-4 flex-row items-center bg-white order-t-[1px] rounded">
              <TouchableOpacity
                onPress={() => {
                 
                }}
                style={styles.row}>
                <Text className="pl-2">Search for help</Text>                
                

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="black"
                  name="search"
                  size={19} />
              </TouchableOpacity>
            </View>
        </View>
        </LinearGradient>
          </View>
      </Modal>
      </View>
  )
}


const styles = StyleSheet.create({
  /** Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 16,
  },
  headerAction: {
    width: 40,
    height: 40,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '600',
    color: '#000',
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    textAlign: 'center',
  },
  /** Content */
  content: {
    paddingHorizontal: 16,
  },
  contentFooter: {
    marginTop: 24,
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
    color: '#a69f9f',
  },
  /** Section */
  section: {
    paddingVertical: 12,
  },
  sectionTitle: {
    margin: 8,
    marginLeft: 12,
    fontSize: 13,
    letterSpacing: 0.33,
    fontWeight: '500',
    color: '#a69f9f',
    textTransform: 'uppercase',
  },
  sectionBody: {
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  /** Profile */
  profile: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 9999,
    marginRight: 12,
  },
  profileBody: {
    marginRight: 'auto',
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#292929',
  },
  profileHandle: {
    marginTop: 2,
    fontSize: 16,
    fontWeight: '400',
    color: '#858585',
  },
  /** Row */
  row: {
    height: 44,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingRight: 12,
  },
  rowWrapper: {
    paddingLeft: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#f0f0f0',
  },
  rowFirst: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  rowLabel: {
    fontSize: 16,
    letterSpacing: 0.24,
    color: '#000',
  },
  rowNote: {
    fontSize: 12,
    letterSpacing: 0.24,
    color: '#000',
  },
  rowSpacer: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
  },
  rowValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ababab',
    marginRight: 4,
  },
  rowLast: {
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  rowLabelLogout: {
    width: '100%',
    textAlign: 'center',
    fontWeight: '600',
    color: '#dc2626',
  },
});