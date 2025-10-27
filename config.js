import { refresh } from "@react-native-community/netinfo";

export default global.config = { url : "https://airifywebapi.azurewebsites.net",
    api: { changepassword: '/User/ChangePassword', requestotp: '/User/RequestOTP', verifyotp: '/User/VerifyOTP', devices: '/Device/List', createdevices: '/Device/Create', test : '/User/Test', getuser: '/User/GetUser', requesttoken: '/User/RequestToken' },
    mode: { light: 'light', dark: 'dark', default: 'default'}
} 