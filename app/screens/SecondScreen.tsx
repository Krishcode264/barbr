import Button from "@/components/ui/Button";
import { CommonStyles } from "@/constants/styles";
import { SecondScreenProps } from "@/navigation/NavigationTypes";
import { storeKeyValue } from "@/utils/asyncStorage/store";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SecondScreen = ({ route,navigation }:SecondScreenProps) => {
 
 
 
  const generateRandomHexCode = async (): Promise<string> => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    await storeKeyValue("color", color);
    return color;
  };

  return (
    <SafeAreaView style={CommonStyles.centerScreen}>
      <Text
        style={[CommonStyles.txt_Basic, { color: "black", marginBottom: 4 }]}
      >
        Random Number :{route.params?.random}
      </Text>

     
        <Button
          onPress={async () => {
            const color = await generateRandomHexCode();
            navigation.navigate("ScreenThree",{color});
          }}
        >
          <Text style={CommonStyles.txt_Basic}>Go to Screen 3</Text>
        </Button>
      
    </SafeAreaView>
  );
};

export default SecondScreen;


