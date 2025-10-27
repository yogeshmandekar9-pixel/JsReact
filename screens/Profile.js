import { Text, View, SafeAreaView,
  SectionList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import global from '../config';
import api from '../utilities/api';
import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import IconButton from './../components/IconButton';
import {
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import FeatherIcon from 'react-native-vector-icons/Feather';

export default function Profile() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  //const { userdata } = useSelector((state) => state.user);
  useEffect(() => {    

    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      let getrefreshtoken = true;
    //  while (getrefreshtoken) 
     // {
        let token = '';
        await AsyncStorage.getItem("token").then((value) => { 
          token = value;
        });
        let refreshtoken = '';
        await AsyncStorage.getItem("refreshtoken").then((value) => { 
          refreshtoken = value;
        });
        const responseurl = global.url + global.api.getuser;
        const requesttokenurl  = global.url + global.api.requesttoken;
        axios.post(responseurl, {"token" : token},
          {
            "headers": {
              'Content-Type': 'application/json',
              'Authorization' : 'Bearer '+token+''
            }
          }
                  ).
        then((response) => {
          if(response.data.data.code == 200)
          {
            var result = response.data.data.result;
            setFullName(result.fullName);
            setEmail(result.userName);
            getrefreshtoken = false;
          }
          else
          {
            try {
            axios.post(requesttokenurl, {"token" : token, "refreshtoken" : refreshtoken},
              {
                "headers": {
                  'Content-Type': 'application/json'
                }
              }).
              then(async (response) => {
               await AsyncStorage.setItem("token", response.data.data.token);
               await AsyncStorage.setItem("refreshtoken", response.data.data.refreshtoken);
              });
            } catch (error) {
              // Handle error or redirect to login
            }
          }
        });
      
          
      //}
    } catch (error) {
      // Handle error or redirect to login
    }
  };
  
  return (

    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <View className="rounded-xl m-2 border-slate-300 border ">
        <View className="w-full p-4">
          <View>
            <View className="w-full flex-row align-center justify-start pr-12">
            <IconButton icon="person-circle-outline" color="black" size={19} /> 
            {fullName!='' && (<Text className="mx-3">{fullName}</Text>)}
            </View>
            <View>
              <Text className="mx-8 flex justify-start" style={{color:"#bcbcbc"}}>Your first and last name</Text>
            </View>
          </View>
          <View className="w-full flex-row align-center justify-start pr-12 pt-6">
          <IconButton icon="mail" color="black" size={19} /> 
          {email!='' && (<Text className="mx-3">{email}</Text>)}
          </View>
          <View>
            <Text className="mx-8" style={{color:"#bcbcbc"}}>Your email address</Text>
          </View>           
        </View>
      </View>
    </SafeAreaView>
  )

}


const styles = StyleSheet.create({
  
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
  }
});