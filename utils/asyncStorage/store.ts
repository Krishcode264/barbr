import AsyncStorage from "@react-native-async-storage/async-storage";

export const storeKeyValue = async (key: string, value: string) => {
  try {
    await AsyncStorage.setItem(key, value.toString());
  } catch (e) {
    console.log(" error storing ", e);
  }
};

export const getvalueBykey = async (key: string): Promise<string> => {
  try {
    const val = await AsyncStorage.getItem(key);
    return val ? val : "";
  } catch (err) {
    console.log("issue with storage");
    return "";
  }
};
