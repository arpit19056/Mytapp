import { StyleSheet, Text, View } from "react-native";
import { VERTICAL } from "react-native/types_generated/Libraries/Components/ScrollView/ScrollViewContext";
import { width } from "../constants/commonStyles";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const Header = () => {
  return (
    <View style={style.container}>
      <View style={style.header}>
        <Text>Hi , Manny Lorem</Text>
        <Text>Let's Start</Text>
      </View>
      <View style={style.image}>
        <Image />
      </View>
    </View>
  );
};
export default Header;
const style = StyleSheet.create({
  container: {
    width: width,
    height: verticalScale(200),
    backgroundColor: "#33a39e",
    borderBottomLeftRadius: moderateScale(10),
    borderBottomRightRadius: moderateScale(10),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scale(10),
  },
});
