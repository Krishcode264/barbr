import { RootStackParamList } from "@/navigation/NavigationTypes";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../app/screens/HomeScreen";
import SecondScreen from "../app/screens/SecondScreen";
import ThirdScreen from "../app/screens/ThirdScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStack() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="ScreenTwo" component={SecondScreen} />
      <Stack.Screen name="ScreenThree" component={ThirdScreen} />
    </Stack.Navigator>
  );
}
