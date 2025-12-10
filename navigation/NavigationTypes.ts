export type RootStackParamList = {
  Home: undefined;
  ScreenTwo: { random: number } | undefined;
  ScreenThree: { color: string } | undefined;
};


import { NativeStackScreenProps } from "@react-navigation/native-stack";

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type SecondScreenProps = NativeStackScreenProps<RootStackParamList, 'ScreenTwo'>;
export type ThirdScrenProps = NativeStackScreenProps<RootStackParamList, 'ScreenThree'>;

