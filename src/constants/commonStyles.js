import { Dimensions, PixelRatio } from "react-native";

export const { height, width } = Dimensions.get('window');
export const fontScale = PixelRatio.getFontScale();

export const commonStyles = {
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  pContainer: {
    flex: 1,
    backgroundColor: colors.patientTheme,
  },
  paddingBox: {
    width: width - scale(40),
    alignSelf: 'center',
  },
  text: (s, c, w, marginVertical) => {
    return {
      fontSize: moderateScale(s) / fontScale,
    //   fontFamily:
    //     w == 'thin'
    //       ? fontFamily.AptosMono
    //       : w == 'bold'
    //       ? fontFamily.AptosBold
    //       : w == 'semi'
    //       ? fontFamily.AptosSemiBold
    //       : w
    //       ? w
    //       : fontFamily.MulishRegular,
      color: c ? c : colors.black,
      marginVertical: verticalScale(marginVertical ? marginVertical : 0),
    };
  },
  textCenter: (fs, c, w) => {
    return {
      fontSize: moderateScale(fs || 12) / fontScale,
      color: c || colors.black,
    //   fontFamily:
    //     w == 'thin'
    //       ? fontFamily.AptosMono
    //       : w == 'bold'
    //       ? fontFamily.AptosBold
    //       : w == 'semi'
    //       ? fontFamily.AptosSemiBold
    //       : w
    //       ? w
    //       : fontFamily.MulishRegular,
      // fontWeight: w ? '700' : '400',
      textAlign: 'center',
    };
  },
  textCapitalise: (fs, c, w, s) => {
    return {
      fontSize: moderateScale(fs || 12) / fontScale,
      color: c || colors.black,
    //   fontFamily:
    //     w == 'thin'
    //       ? fontFamily.AptosMono
    //       : w == 'bold'
    //       ? fontFamily.AptosBold
    //       : w == 'semi'
    //       ? fontFamily.AptosSemiBold
    //       : w
    //       ? w
    //       : fontFamily.MulishRegular,
      textTransform: 'capitalize',
    };
  },
  icon: s => {
    return {
      height: verticalScale(s || 15),
      width: verticalScale(s || 15),
      resizeMode: 'contain',
    };
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    zIndex:2
  },
  images: (h, w, m) => {
    return {
      height: verticalScale(h),
      width: verticalScale(w),
      resizeMode: m,
    };
  },
};
