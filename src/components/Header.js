import { StyleSheet, Text, View } from "react-native";
import { VERTICAL } from "react-native/types_generated/Libraries/Components/ScrollView/ScrollViewContext";
import { commonStyles, width } from "../constants/commonStyles";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { Colors } from "../constants/Colors";
import { Icons } from "../constants/Icons";

const Header = () => {
  return (
    <View style={style.container}>
      <View style={{top:verticalScale(90)}}>
        <View style={style.header}>
          <Text style={commonStyles.text(16, Colors.black)}>
            Hi , Manny Lorem
          </Text>
          <Text style={commonStyles.text(14, Colors.gray)}>Let's Start</Text>
        </View>
        {/* <View style={style.image}> */}
        <Image source={Icons.profile} style={style.image} />
      </View>
      {/* </View> */}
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
  image: {
    width: scale(20),
    height: scale(20),
    borderRadius: moderateScale(19),
    borderWidth: 1,
    borderColor: Colors.white,
  },
});
