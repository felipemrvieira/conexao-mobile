import { Image, type ImageStyle, type StyleProp } from "react-native";
import { useTheme } from "../theme";

type LogoProps = {
  width?: number;
  height?: number;
  style?: StyleProp<ImageStyle>;
};

export function Logo({ width = 160, height = 64, style }: LogoProps) {
  const theme = useTheme();

  return (
    <Image
      source={theme.tenant.logo}
      resizeMode="contain"
      style={[{ width, height }, style]}
      accessibilityLabel={`${theme.tenant.schoolName} logo`}
    />
  );
}
