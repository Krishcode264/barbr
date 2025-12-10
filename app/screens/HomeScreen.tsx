import Button from "@/components/ui/Button";
import { CommonStyles } from "@/constants/styles";
import { HomeScreenProps } from "@/navigation/NavigationTypes";
import { storeKeyValue } from "@/utils/asyncStorage/store";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const HomeScreen = ({navigation}:HomeScreenProps) => {
 

  const generateRandomNumber = async (): Promise<number> => {
    const num = Math.floor(Math.random() * 80000);
    await storeKeyValue("random", num.toString());
    return num;
  };

  return (
    <SafeAreaView style={CommonStyles.centerScreen}>
      <Button
        onPress={async () => {
          const random = await generateRandomNumber();
          navigation.navigate("ScreenTwo", { random });
        }}
      >
        <Text style={CommonStyles.txt_Basic}>Go to Screen 2</Text>
      </Button>

      <View style={style.testcontainer}>
        <Text style={{color:"black",fontSize:16}}> test async Storage : </Text>
        <Button
          style={{ marginTop: 18 }}
          onPress={async () => {
            const random = await generateRandomNumber();
            navigation.navigate("ScreenThree", {color:""});
          }}
        >
          <Text style={CommonStyles.txt_Basic}>Go to Screen 3 </Text>
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const style = StyleSheet.create({
  testcontainer: {
    width: "80%",
    marginTop:18,

    padding: 12,
    backgroundColor: "#ce84627a",

    
    borderRadius: 8,
  },
});
