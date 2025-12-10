import { StyleSheet } from "react-native";

export const CommonStyles = StyleSheet.create({
  btn: {
    backgroundColor: "black",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  btn_pressed:{
     opacity:0.8,
    // transform:[{scale:1.05},],
  //  elevation: 10
  },
  txt_Basic: {
    color: "white",
    fontSize: 16,
    fontWeight:900,
  },
  screen: {},
  centerScreen: {
     display:"flex",
     justifyContent:"center",
     alignItems:"center",
     borderColor:"black",
     borderRadius:6,
     height:"100%",
  },
});
