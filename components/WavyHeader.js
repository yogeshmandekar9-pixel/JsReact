import React from "react";
import { View,Dimensions } from "react-native";
import Svg, { Path } from "react-native-svg";

export default function WavyHeader({
    customStyles,
    customHeight,
    customTop,
    customBgColor,
  }) {
    return (
      <View className="absolute" style={{width: Dimensions.get("window").width}}>
        <View style={{ backgroundColor: customBgColor, height: Dimensions.get("window").height /customHeight}}>
          <Svg
            height="70%"
            width="100%"
            viewBox="0 0 1440 320"
            style={{ position: "absolute", top: Dimensions.get("window").height /customTop }}
          >
            <Path fill={customBgColor} d="M0,224L80,229.3C160,235,320,245,480,213.3C640,181,800,107,960,106.7C1120,107,1280,181,1360,218.7L1440,256L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0ZM0,224L80,229.3C160,235,320,245,480,213.3C640,181,800,107,960,106.7C1120,107,1280,181,1360,218.7L1440,256L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z" />
          </Svg>
        </View>
      </View>
    );
  }