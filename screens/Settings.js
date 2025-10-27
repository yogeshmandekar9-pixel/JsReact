import React, { useState } from 'react';
import { useNavigation } from "@react-navigation/native";
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  StyleSheet,
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Switch,
  Image,
  Pressable,
} from 'react-native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import IconButton from './../components/IconButton';
import { useDispatch } from "react-redux";
import { logout } from "./../store/auth";
import Contact from "./../screens/Contact";
import Overlay from './../components/Overlay';

export default function Settings() {

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [isVisible, setVisible] = useState(false);
  function handleLogout() {
    dispatch(logout());
  }
  
  const openModal=()=>{
    navigation.navigate('Contact');
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8f8f8' }}>
      <View className="w-full flex items-center justify-between px-16">
      </View>

      <ScrollView contentContainerStyle={styles.content}>
      <View className="py-1 pt-2">
          <Text className="m-3 ml-3 text-xs tracking-wider font-medium uppercase text-gray-400">User</Text>

          <View className="rounded-xl shadow-black shadow-lg shadow-grey-500/40 border-gray-400" >
          <View style={[styles.rowWrapper, styles.rowFirst]}>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Profile');
                }}
                style={styles.row}>
                  <FeatherIcon
                  color="#bcbcbc"
                  name="user"
                  size={19} />
                <Text className="pl-2" style={styles.rowLabel}>Profile</Text>                
                

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="chevron-right"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>Name & Email</Text></View>
            </View>
            <View style={[styles.rowWrapper]}>
            
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Units');
                }}
                style={styles.row}>
                  <FeatherIcon
                  color="#bcbcbc"
                  name="maximize-2"
                  size={19} />
                <Text className="pl-2" style={styles.rowLabel}>Units</Text>

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="chevron-right"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>Radon, temperature & pressure</Text></View>
            </View>
            <View style={[styles.rowWrapper, styles.rowLast]}>
            
              <TouchableOpacity
                onPress={() => {
                  // handle onPress
                  navigation.navigate('DataPrivacy');
                }}
                style={styles.row}>
                  <FeatherIcon
                  color="#bcbcbc"
                  name="lock"
                  size={19} />
                <Text className="pl-2" style={styles.rowLabel}>Data and Privacy</Text>

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="chevron-right"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>Here you can manage all your consents</Text></View>
            </View>
          </View>
        </View>
        <View className="py-1 pt-2">
          <Text className="m-3 ml-3 text-xs tracking-wider font-medium uppercase text-gray-400">Your Airify Systems</Text>

          <View className="rounded-xl shadow-black shadow-lg shadow-grey-500/40 border-gray-400" >
          <View style={[styles.rowWrapper, styles.rowFirst]}>
              <TouchableOpacity
                onPress={() => {
                  // handle onPress
                }}
                style={styles.row}>
                  <FeatherIcon
                  color="#bcbcbc"
                  name="monitor"
                  size={19} />
                <Text className="pl-2" style={styles.rowLabel}>Devices</Text>

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="chevron-right"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>Your device settings</Text></View>
            </View>
            <View style={[styles.rowWrapper, styles.rowLast]}>
            
              <TouchableOpacity
                onPress={() => {
                  // handle onPress
                }}
                style={styles.row}>
                  <FeatherIcon
                  color="#bcbcbc"
                  name="home"
                  size={19} />
                <Text className="pl-2" style={styles.rowLabel}>My Homes</Text>

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="chevron-right"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>List of your homes</Text></View>
            </View>
          </View>
        </View>

        <View className="py-1 pt-0">
          <Text className="m-3 ml-3 text-xs tracking-wider font-medium uppercase text-gray-400">App</Text>

          <View style={styles.sectionBody}>
            <View style={[styles.rowWrapper, styles.rowFirst]}>
              <TouchableOpacity
                onPress={() => {
                  // handle onPress
                  navigation.navigate('Themes');
                }}
                style={styles.row}>
                <FeatherIcon
                  color="#bcbcbc"
                  name="image"
                  size={19} />
                 
                <Text className="pl-2" style={styles.rowLabel}>Themes</Text>

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="link"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>Light, dark, system</Text></View>
            </View>

            <View style={styles.rowWrapper}>
           
              <TouchableOpacity
                onPress={() => {
                  // handle onPress
                }}
                style={styles.row}>
                   <IconButton className="pr-5" icon="cloud-offline-outline" color="#bcbcbc" size={19} /> 
                <Text className="pl-2" style={styles.rowLabel}>Licenses</Text>

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="link"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>Open source licenses</Text></View>
            </View>

            <View style={[styles.rowWrapper, styles.rowLast]}>
              <View style={styles.row}>
              <IconButton className="pr-5" icon="wifi" color="#bcbcbc" size={19} /> 
                <Text className="pl-2" style={styles.rowLabel}>Poor Connection</Text>
                <View style={styles.rowSpacer} />
                <FeatherIcon
                  color="#bcbcbc"
                  name="link"
                  size={19} />
              </View>
            </View>
          </View>
        </View>

        <View className="py-1 pt-0">
          <Text className="m-3 ml-3 text-xs tracking-wider font-medium uppercase text-gray-400">Support</Text>

          <View style={styles.sectionBody}>
            <View style={[styles.rowWrapper, styles.rowFirst]}>
              <TouchableOpacity
                onPress={() => {
                  // handle onPress
                  navigation.navigate('Help');
                }}
                style={styles.row}>
                  <FeatherIcon
                  color="#bcbcbc"
                  name="help-circle"
                  size={19} />
                <Text className="pl-2" style={styles.rowLabel}>Help Center</Text>

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="link"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>Faq of help topics</Text></View>
            </View>

            <View style={[styles.rowWrapper]}>
              <TouchableOpacity
                onPress={openModal}
                style={styles.row}>
                  <FeatherIcon
                  color="#bcbcbc"
                  name="message-circle"
                  size={19} />
                  
                <Text className="pl-2" style={styles.rowLabel}>Contact</Text>

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="chevron-right"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>contact customer care specialists</Text></View>
            </View>
            <View style={[styles.rowWrapper]}>
              <TouchableOpacity
                onPress={() => {
                  // handle onPress
                  navigation.navigate('Tips');
                }}
                style={styles.row}>
                  <FeatherIcon
                  color="#bcbcbc"
                  name="message-circle"
                  size={19} />
                <Text className="pl-2" style={styles.rowLabel}>Tips</Text>

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="chevron-right"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>Learn about your Airify System</Text></View>
            </View>
            <View style={[styles.rowWrapper]}>
              <TouchableOpacity
                onPress={() => {
                  // handle onPress
                }}
                style={styles.row}>
                  <FeatherIcon
                  color="#bcbcbc"
                  name="shopping-cart"
                  size={19} />
                <Text className="pl-2" style={styles.rowLabel}>Buy a Device</Text>

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="chevron-right"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>Get help selecting right device</Text></View>
            </View>
            <View style={[styles.rowWrapper, styles.rowLast]}>
              <TouchableOpacity
                onPress={() => {
                  // handle onPress
                  console.log('on click ratin');
                  navigation.navigate('Rating');
                }}
                style={styles.row}>
                  <FeatherIcon
                  color="#bcbcbc"
                  name="star"
                  size={19} />
                <Text className="pl-2" style={styles.rowLabel}>Rate Airify</Text>

                <View style={styles.rowSpacer} />

                <FeatherIcon
                  color="#bcbcbc"
                  name="chevron-right"
                  size={19} />
              </TouchableOpacity>
              <View className="pb-4"><Text className="pl-7" style={styles.rowNote}>Leave rating on app store</Text></View>
            </View>
          </View>
        </View>

        <View className="pt-24" style={styles.section}>
          <View style={styles.sectionBody}>            
              <View  className="w-full">
                        <Pressable className="w-full p-2 rounded-2xl mb-2 bg-mint-green"  onPress={() =>
                  handleLogout()
                }>
                            <Text className="text-xl font-bold text-white text-center" >Logout</Text>
                        </Pressable>
                    </View >
          </View>
        </View>

        <Text style={styles.contentFooter}>V1.23.1</Text>
      </ScrollView>
    </SafeAreaView>
  );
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