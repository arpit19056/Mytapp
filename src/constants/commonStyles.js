import { Dimensions, PixelRatio } from "react-native";

export const { height, width } = Dimensions.get('window');
export const fontScale = PixelRatio.getFontScale();