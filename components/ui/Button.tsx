import { CommonStyles } from "@/constants/styles";
import { ReactNode } from "react";
import { Pressable, Text, StyleSheet } from "react-native";

import { type PressableProps, TextProps } from "react-native";

interface ButtonType extends PressableProps {
  children: ReactNode;
  textstyle?: TextProps["style"];
}

export default function Button({ children,style, ...props }: ButtonType) {
  return (
    <Pressable
      style={({ pressed }) => [
        CommonStyles.btn,
        pressed && CommonStyles.btn_pressed,
      ]}
      {...props}
    >
      {children}
    </Pressable>
  );
}
