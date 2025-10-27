module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'react-native-classname-to-style', 'nativewind/babel',
      ['react-native-platform-specific-extensions', { extensions: ['css'] }],
      ['react-native-reanimated/plugin'],
      ["transform-inline-environment-variables"],
    ],
  };
};
