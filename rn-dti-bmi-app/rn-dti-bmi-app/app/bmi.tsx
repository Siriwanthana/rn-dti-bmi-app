import React from "react";


import {
    Alert,
    Image,
    Keyboard,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";

export default function Bmi() {
  //สร้าง state สำหรับ ค่าน้ำหนัก ส่วนสูง แปรผล
  const [weight, setWeight] = React.useState("");
  const [height, setHeight] = React.useState("");
  const [result, setResult] = React.useState("0.00");
  const [resultText, setResultText] = React.useState("การแปรผล");

  //ฟังก์ชั่นรีเซ็ต
  const handleResetPress = () => {
    Keyboard.dismiss(); //ปิดคีย์บอร์ด
    setWeight("");
    setHeight("");
    setResult("0.00");
    setResultText("การแปรผล");
  };

  //ฟังก์ชั่นคำนวณ
  const handleCalPress = () => {
    Keyboard.dismiss(); //ปิดคีย์บอร์ด

    //validate ถ้ามันว่าง
    if (weight.length == 0 || height.length == 0) {
      Alert.alert("คำเตือน!!! กรุณาป้อนน้ำหนักและส่วนสูง");
      return;
    }
    if (weight == "0" || height == "0") {
      Alert.alert("คำเตือน!!! น้ำหนัก ส่วนสูง ต้องไม่เป็น 0");
      return;
    }

    //คำนวณ BMI = น้ำหนัก(กก.) / ส่วนสูง(ม.) * ส่วนสูง(ม.)
    let heightValue = parseFloat(height) / 100; //แปลง cm => m
    let weightValue = parseFloat(weight);
    let bmiValue = weightValue / (heightValue * heightValue);
    setResult(bmiValue.toFixed(2)); //ผลลัพธ์ ทศนิยม 2 ตำแหน่ง

    //แปลง BMI
    if (bmiValue < 18.5) {
      setResultText("ผอม");
    } else if (bmiValue < 25) {
      setResultText("ปกติ");
    } else if (bmiValue < 30) {
      setResultText("อ้วน");
    } else {
      setResultText("อ้วนมาก");
    }
  };

  return (
    <ScrollView>
      <View>
        <TouchableWithoutFeedback>
          <View style={styles.container}>
            <Image
              source={require("../assets/images/bmi.png")}
              style={styles.imagelogo}
            />
            <View style={styles.CardInput}>
              <Text style={styles.labelInput}>ป้อนน้ำหนัก</Text>
              <TextInput
                style={styles.textInput}
                keyboardType="numeric"
                value={weight}
                onChangeText={setWeight}
              />
              <View style={{ height: 20 }} />
              <Text style={styles.labelInput}>ป้อนส่วนสูง</Text>
              <TextInput
                style={styles.textInput}
                keyboardType="numeric"
                value={height}
                onChangeText={setHeight}
              />
              <View style={{ flexDirection: "row", marginTop: 30, gap: 10 }}>
                <TouchableOpacity
                  style={styles.bmiReset}
                  onPress={handleResetPress}
                >
                  <Text style={styles.textButtom}>รีเซ็ต</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.bmiCal}
                  onPress={handleCalPress}
                >
                  <Text style={styles.textButtom}>คำนวณ</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.CardResult}>
              <Text
                style={{
                  fontSize: 20,
                  fontFamily: "Kanit_400Regular",
                  color: "white",
                }}
              >
                BMI
              </Text>
              <Text
                style={{
                  fontSize: 40,
                  fontFamily: "Kanit_400Regular",
                  color: "#ff4141",
                }}
              >
                {result}
              </Text>
              <Text
                style={{
                  fontSize: 40,
                  fontFamily: "Kanit_400Regular",
                  color: "white",
                }}
              >
                {resultText}
              </Text>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  CardResult: {
    width: "90%",
    marginTop: 20,
    alignItems: "center",
    backgroundColor: "#266474",
    borderRadius: 10,
    padding: 10,
    shadowColor: "#fbff00",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.5,
  },
  textButtom: {
    fontFamily: "Kanit_400Regular",
    fontSize: 20,
    color: "white",
  },
  bmiReset: {
    flex: 1,
    padding: 10,
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: "red",
    shadowColor: "#fbff00",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.5,
  },
  bmiCal: {
    flex: 2,
    padding: 10,
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: "green",
    shadowColor: "#fbff00",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.5,
  },
  textInput: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#ffffff",
    padding: 10,
    borderRadius: 10,
  },
  labelInput: {
    fontFamily: "Kanit_400Regular",
    fontSize: 17,
    color: "white",
  },
  container: {
    flex: 1,
    alignItems: "center", // กลางแนวนอน
  },
  imagelogo: {
    width: 100,
    height: 100,
    marginTop: 10,
  },
  CardInput: {
    backgroundColor: "#1a187c",
    width: "90%",
    padding: 20,
    borderRadius: 10,
    shadowColor: "#fbff00",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.5,
    marginTop: 10,
  },
});
