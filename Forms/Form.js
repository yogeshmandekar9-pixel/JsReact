import React, { useState, useEffect } from "react";
import { Alert, Button, StyleSheet, Text, View, PermissionsAndroid, Linking, TextInput, Pressable, SafeAreaView, Modal } from 'react-native';
import { handleChange, handleUsernameValidation } from "../utilities/formUtilities"
function AddEditForm(props) {
    let [form, setValues] = useState({ name: '' , type: 'device'});

const [modalVisible, setModalVisible] = useState(props.modalVisible);

let [name, onChangeText] = useState('');

 
  const styles = StyleSheet.create({
    input: {
      height: 40,
      margin: 0,
      padding : 5,
      borderWidth: 1,
      width: 250
    },
    button: {
      marginTop : 10,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 12,
      paddingHorizontal: 32,
      borderRadius: 4,
      elevation: 3,
      backgroundColor: 'black',
    },
    text: {
      fontSize: 16,
      lineHeight: 21,
      fontWeight: 'bold',
      letterSpacing: 0.25,
      color: 'white',
    }
  });

const submitFormAdd = (e) => {
  
   if (form.name!= '') {
     setValues(form);
     props.saveDeviceToDB(form.name);
     props.addItemToState(form);
     props.setModalVisible(false);
   }
  };

  const submitFormEdit = (e) => {
    e.preventDefault();
    props.updateState();
  };

  useEffect(() => {
    if (props.item) {
      const { type, name } = props.item;
      setValues({ type, name });
    }
  }, [props.item]);

  return (
    <SafeAreaView>
        <Text className = "text-orange-600">Device Name</Text>
        <TextInput
          style={styles.input}
          onChangeText={(val)=>{handleChange('name',setValues, form,val)}}
          value = {form.name}
          name = {'device'}
        /> 

      {<Pressable style={styles.button} 
              className="w-full p-3 rounded-2xl mb-3 bg-mint-green shadow-sm shadow-mint-green"
              onPress={(e) => { submitFormAdd(e);}}>
              <Text style={styles.text}>
              Save</Text>
            </Pressable>}
    </SafeAreaView>
  );
}

export default AddEditForm;
