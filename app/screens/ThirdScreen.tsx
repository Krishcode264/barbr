import Button from "@/components/ui/Button";
import { CommonStyles } from "@/constants/styles";
import { ThirdScrenProps } from "@/navigation/NavigationTypes";
import { getvalueBykey } from "@/utils/asyncStorage/store";
import { StackActions } from "@react-navigation/native";
import { useFocusEffect } from "expo-router";
import React, { useState } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ThirdScreen = ({ route, navigation }: ThirdScrenProps) => {
  let color = route.params?.color;

  const [bg, setBg] = useState(color ? color : "");

  useFocusEffect(
    React.useCallback(() => {
      const loadColor = async () => {
        if (!bg) {
          const color = await getvalueBykey("color");

          setBg(color);
        }
      };

      loadColor();
    }, [])
  );

  return (
    <SafeAreaView style={[CommonStyles.centerScreen, { backgroundColor: bg }]}>
      <Button
        onPress={() => {
          navigation.dispatch(StackActions.popToTop);
        }}
      >
        <Text style={CommonStyles.txt_Basic}>Go to Home Screen</Text>
      </Button>
    </SafeAreaView>
  );
};

export default ThirdScreen;
