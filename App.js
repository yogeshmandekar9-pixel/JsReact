import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, View, Button, PermissionsAndroid, Linking } from 'react-native';
import UserLogin from './screens/UserLogin';
import Studio from './screens/Studio';
import Notification from './screens/Notifications';
import UserRegister from './screens/UserRegister';
import ForgotPassword from './screens/ForgotPassword';
import Profile from './screens/Profile';
import DataPrivacy from './screens/DataPrivacy';
import Units from './screens/Units';
import Themes from './screens/Themes';
import Tips from './screens/Tips';
import Contact from './screens/Contact';
import Help from './screens/Help';
import Settings from './screens/Settings';
import Home from './screens/Home';
import Rating from './screens/Rating';
import NetInfo from '@react-native-community/netinfo';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useEffect, useState, useContext } from 'react';
import * as Location from 'expo-location';
import { logout } from "./store/auth";
import { useDispatch, useSelector } from "react-redux";
import { getLatLang } from './store/location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FlashMessage from "react-native-flash-message";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import IconButton from './components/IconButton';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Context, getTheme } from './screens/Context';
import { useNavigation } from "@react-navigation/native";


const Stack = createStackNavigator();

export default function App() {
	//const [location, setLocation] = Location.useForegroundPermissions();
	const [errorMsg, setErrorMsg] = useState(null);
	const [isConnected, setConnected] = useState(true);
	const { isLoggedIn } = useSelector((state) => state.auth);
	const [initialRouteName, setInitialRouteName] = useState('UserLogin');
	const [context, setContext, forceUpdate] = useContext(Context);

	//const navigation = useNavigation();
	let theme = getTheme(context);

	const dispatch = useDispatch();

	const Tab = createBottomTabNavigator();

	useEffect(() => {
		(async () => {
			mapInitialization();
		})();

		const unsubscribe = NetInfo.addEventListener((state) => {
			setConnected(state.isConnected);
			if (!state.isConnected) {
				showAlert();
			}
		});
		return () => {
			unsubscribe();
		};
	}, []);
	//location permission function
	const mapInitialization = async () => {
		let { status } = await Location.requestForegroundPermissionsAsync();
		if (status !== 'granted') {
			setErrorMsg('Permission to access location was denied');
			Alert.alert("Location access is required!", "", [
				{
					text: 'Go to Settings',
					onPress: () => locationAccessPrompt(),
				},
			]);
			return;
		}
		else {		
			let location = await Location.getCurrentPositionAsync({accuracy: Location.Accuracy.Highest, maximumAge: 10000});
			//setLocation(location);
			dispatch(getLatLang(location));
			console.log(JSON.stringify(location));
		}
	}
	//Opens settings and runs the mapinitialization() to update the latest state
	// TODO - We need to move this function to open weather API realted screen.
	const locationAccessPrompt = () => {
		Linking.openSettings();
	//	mapInitialization();
	}

	const showAlert = () => {
		Alert.alert(
			'Mobile Data is Turned Off',
			'Turn on mobile data or use Wi-fi to access data.'
		);
	};

	function AuthStack(){

		return <Stack.Navigator screenOptions={{ headerShown: false }} className="flex-row justify-around w-full absolute  pt-20" style={{ backgroundColor: "#3EB489"}}>
			<Stack.Screen name="UserLogin" component={UserLogin} options={{ title: "Log In" }} />
			<Stack.Screen name="UserRegister" component={UserRegister} options={{ title: "Sign Up" }} />
			<Stack.Screen name="ForgotPassword" component={ForgotPassword} options={{ title: "Forgot Password" }} />
		</Stack.Navigator>
	}

	function AuthenticatedStack(){

		return <Stack.Navigator screenOptions={{ headerShown: false }} className="flex-row justify-around w-full absolute  pt-20" style={{ backgroundColor: "#3EB489"}}>
					<Stack.Screen name="Home" component={Home} options={{headerShown: false }} />
					<Stack.Screen name="Studio" component={Studio} options={{ title: "Studio", headerShown: true }} />
					<Stack.Screen name="Notification" component={Notification} options={{ title: "Notification", headerShown: true }} />
					<Stack.Screen name="Profile" component={Profile} options={{ title: "Profile", headerShown: true,navigationOptions: {
      header: ({ goBack }) => ({
      left: <Left onPress={goBack} />,
      })
 }, }} />
					<Stack.Screen name="Units" component={Units} options={{ title: "Units", headerShown: true }} />
					<Stack.Screen name="DataPrivacy" component={DataPrivacy} options={{ title: "DataPrivacy", headerShown: true }}/>
					<Stack.Screen name="Themes" component={Themes} options={{ title: "Themes", headerShown: true }}/>
					<Stack.Screen name="Tips" component={Tips} options={{ title: "Tips", headerShown: true }}/>
					<Stack.Group screenOptions={{presentation:'modal'}}>
					    <Stack.Screen name="Contact" component={Contact} options={{ title: "Contact", headerShown: true }}/>
						<Stack.Screen name="Help" component={Help} options={{ title: "Help", headerShown: true }}/>
						<Stack.Screen name="Rating" component={Rating} options={{ title: "Rating", headerShown: false }}/>
                    </Stack.Group>
					
					
									
				</Stack.Navigator>
		
	}

	function TabNavigator () {
		console.log('in bottom tab navigation');
		return (
			<Tab.Navigator> 
				<Tab.Screen name="Authenticated" component={AuthenticatedStack} 
							options={{ title: "Home", headerShown: false,
								tabBarIcon: (tabInfo) => { 
									return ( 
									  <IconButton 
										icon="home"
										size={20} 
										color={tabInfo.focused ? theme.tileColor: 'black'} 
									  /> 
									)},
								tabBarActiveTintColor: theme.tileColor,
                                tabBarInactiveTintColor: 'black',
							 }}/>
				<Tab.Screen name="Settings" component={Settings} 
							options={{ title: "Settings", headerShown: true, 
								tabBarIcon: (tabInfo) => { 
									return ( 
									  <IconButton 
										icon="settings"
										size={20} 
										color={tabInfo.focused ? theme.tileColor: 'black'} 
									  /> 
									)},
								tabBarActiveTintColor: theme.tileColor,
                                tabBarInactiveTintColor: 'black',

							}}/>			
			</Tab.Navigator>
		)
	}


	return (
		<><NavigationContainer>
			{!isLoggedIn && <AuthStack /> }
			{isLoggedIn && <TabNavigator /> }			
		</NavigationContainer><FlashMessage position={"top"}></FlashMessage></>
	  );
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fff',
		alignItems: 'center',
		justifyContent: 'center',
	}
});
