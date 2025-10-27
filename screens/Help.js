import React, { useState, useEffect, map } from 'react';
import {  StyleSheet, Text, View, Modal, TouchableOpacity, Image, ScrollView, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from "@react-navigation/native";
import FeatherIcon from 'react-native-vector-icons/Feather';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Searchbar } from  'react-native-paper';

export default function Help() {

  const [isModalVisible, setModalVisible] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredDataSource, setFilteredDataSource] = useState([]);
  const navigation = useNavigation();
  const toggleModal = () => {
    setModalVisible(false);
    navigation.navigate('Settings')
  };

 /* const handleSearch = (query) => {
    console.log(query);
    setSearchQuery(query);
    // Implement search logic here
  };*/


  let [items, setItems] = useState([
    { question: 'Airify App', answer: 'How to navigate and use airify app' },
    { question: 'About radon and air quality', answer: 'Everything you need to know about our sensors measures'},
    { question: 'Reaching customer support' , answer: 'Need customer support or technical support with you Airify devices or account'},
    { question: 'View series', answer: 'Getting started, FAQs and troubleshooting for View radon, view pollution' },
    { question: 'Wave series', answer: 'Getting started, FAQs and troubleshooting for Wave radon, Wave mini' },
    { question: 'Renew', answer: 'Getting started, FAQs and troubleshooting for renew air purifier' }
  ]);

  useEffect(() => {
      setFilteredDataSource(items);
  }, []);
  
  const handleSearch = (searchQuery) => {
    // Check if searched text is not blank
    if (searchQuery) {
      // Inserted text is not blank
      // Filter the masterDataSource and update FilteredDataSource
      const newData = items.filter(
        function (item) {
          // Applying filter for the inserted text in search bar
          const questionData = item.question
              ? item.question.toUpperCase()
              : ''.toUpperCase();

            const ansData = item.answer
            ? item.answer.toUpperCase()
            : ''.toUpperCase();
          const textData = searchQuery.toUpperCase();
          if(questionData.indexOf(textData) > -1)
            return questionData.indexOf(textData) > -1;
          else          
            return ansData.indexOf(textData) > -1;
        }
      );
      setFilteredDataSource(newData);
      setSearchQuery(searchQuery);
    } else {
      // Inserted text is blank
      // Update FilteredDataSource with masterDataSource
      setFilteredDataSource(items);
      setSearchQuery(searchQuery);
    }
  };
  return (
    <KeyboardAwareScrollView  innerRef={ref => {
      this.scroll = ref
  }}>
    <View style={{ flex: 1}} >
    <Modal visible={isModalVisible}>
          <View className="flex-1 items-center flex-col rounded-2xl z-[1000] justify-around" >
          <LinearGradient colors={['#3EB489', '#b9e1cf', '#eef8f3']} className="rounded-2xl">
            <View className="w-[380] h-[770] rounded-2xl" >
              <View>
                <View className="ml-[350] pt-2">
                  <TouchableOpacity
                    onPress={() => {
                      toggleModal()
                    }} className=""
                  >
                  <Text title="Hide modal">x</Text>
                  </TouchableOpacity>
                 
                  </View>
                </View>       
                <View className="pt-10 p-4 ">
                <View >
                  <Searchbar className="pl-2"
                      placeholder="Search"
                      onChangeText={handleSearch}
                      value={searchQuery}
                    />
                </View>
                </View>
                <View className="p-5">
                  <Text className="pl-2 text-base">
                    {filteredDataSource.length} collections
                  </Text>
                <ScrollView>
                  <FlatList 
                    data={filteredDataSource}
                    keyExtractor={(item, index) => `key-${index}`}
                    scrollEnabled = {false}
                    renderItem={({ item }) => (
                        <View className="p-2 flex-row rounded border-b-[1px]" >
                          <View className="pl-2 order-y-1">                            
                              <Text className="text-base tracking-normal">{item.question}</Text>
                              <View className="grow shrink basis-0"/>
                            <View className="pb-4"><Text >{item.answer}</Text>
                            </View>
                            
                          </View>
                        </View>
                    )}
                  />
                  </ScrollView>
                </View>
            </View>
            </LinearGradient>
          </View>
    </Modal>
    </View>
    </KeyboardAwareScrollView>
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