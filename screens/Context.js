import React from "react";

export const themes = {
  light: {
    backgroundColor: '#fefcff',
    textColor: '#575757',
    tileColor: '#c1d7cb',
    labelColor: '#ffffff',
  },
  dark: {
    backgroundColor: '#97a8a0',
    textColor: '#232323',
    tileColor: '#2b2d30',
    labelColor: '#ffffff',

  },
  default: {
    backgroundColor: '#e0dede',
    textColor: '#232323',
    tileColor: '#3EB489',
    labelColor: '#ffffff',
  },
  red : {
    backgroundColor: '#e0dede',
    textColor: '#232323',
    tileColor: '#EE4B2B',
    labelColor: '#ffffff',
  },
  blue : {
    backgroundColor: '#e0dede',
    textColor: '#232323',
    tileColor: '#6A5ACD',
    labelColor: '#ffffff',
  }
};

    
export const Context = React.createContext();


export const getTheme = function(context) {
  let theme = {
   'light' : themes.light,
   'dark' : themes.dark,
   'default' : themes.default,
   '' : themes.default,
   'red' : themes.red,
   'blue' : themes.blue,
   'green' : themes.green
  };
  
  return  theme[context];
}
