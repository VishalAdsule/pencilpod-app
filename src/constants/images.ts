import { Image } from "react-native";

export const IMAGES = {
  loginBg: require("../../assets/Images/pencil_pod_Background_image.png"),
  logo: require("../../assets/Images/pencil_pod_logo.png"),
  mascot: require("../../assets/Images/pencil_pod_pencil.png"),
  plane: require("../../assets/Images/pencil_pod_plane.png"),
  screenBg: require("../../assets/Dashboard/Dashboard_Background_Image.png"),
  mascotWelcome: require("../../assets/Dashboard/Dashboard_Mascot_Image.png"),

  logoIcon: null as number | null,
  iconAttendance: null as number | null,
  iconHomework: null as number | null,
  iconExam: null as number | null,
  iconFee: null as number | null,
  iconTrophy: null as number | null,
  iconNotice: null as number | null,
};

export const fitWidth = (asset: number, width: number) => {
  const { width: w, height: h } = Image.resolveAssetSource(asset);
  return { width, height: (width * h) / w };
};
