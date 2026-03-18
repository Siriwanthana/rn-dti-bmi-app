import { router } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  //ใช้ useEffect เพื่อหน่วงหน้าจอ 3 วิ แล้วไปหฟน้า bmi
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/bmi");
    }, 3000);

    return () => clearTimeout(timer);
  });

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/bmi.png")}
        style={{ width: 200, height: 200 }}
      />
      <Text style={[styles.appname, { fontSize: 40 }]}>BMI Calculator</Text>
      <Text style={[styles.appname, { fontSize: 30 }]}>คำนวณ Bmi</Text>
      <ActivityIndicator
        size="large"
        color="#6ab7ff"
        style={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1a187c",
  },
  appname: {
    color: "white",
    marginTop: 20,
    fontFamily: "Kanit_400Regular",
  },
});
