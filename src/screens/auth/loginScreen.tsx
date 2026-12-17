import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet,
  Platform,
  ActivityIndicator,
  Alert,
  Image,
  Keyboard,
  Linking,
  Animated,
  Easing,
  LayoutChangeEvent,
  KeyboardEvent as RNKeyboardEvent,
  ViewStyle,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Svg, { Path } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "../../context/authContext";
import { loginApi } from "../../api/endpoints/auth.api";

// ---------------------------------------------------------------------------
// IMAGE ASSETS - names must match the files in MyApp/assets/Images exactly
// ---------------------------------------------------------------------------
const bgAsset = require("../../../assets/Images/pencil_pod_Background_image.png");
const logoAsset = require("../../../assets/Images/pencil_pod_logo.png");
const mascotAsset = require("../../../assets/Images/pencil_pod_pencil.png");
const planeAsset = require("../../../assets/Images/pencil_pod_plane.png");

// Explicit { width, height } for an image at the width you want (keeps proportions)
const fit = (asset: number, targetWidth: number) => {
  const { width, height } = Image.resolveAssetSource(asset);
  return { width: targetWidth, height: (targetWidth * height) / width };
};

// ---------------------------------------------------------------------------
// SIZES: fraction of the screen width. Change these to resize an image.
// ---------------------------------------------------------------------------
const SIZE = {
  logo: 0.52,
  mascot: 0.46,
  plane: 0.26,
};

// Vertical position of the card's top edge, as a fraction of screen height
const CARD_TOP = 0.28;

const LOGO_OFFSET_Y = 28;

// How the background fills the screen:
//   "stretch" -> shows ALL shapes, nothing cut off (slight horizontal squeeze
//                on tall phones, barely visible on soft blob shapes)
//   "cover"   -> no squeeze, but the left/right edges get cropped

const BG_RESIZE: "stretch" | "cover" = "stretch";

// Design tokens for this screen. Later, move these into styles/colors.ts.

const BRAND = {
  bg: "#F8FCFF",
  yellow: "#FFC928",
  navy: "#0B2E9E",
  blue: "#0A4BD6",
  blueDark: "#0636A6",
  inputBg: "#EAF4FE",
  inputBorder: "#C5E0F8",
  cardBorder: "#D6E9FB",
  glow: "#5AA9EE",
  muted: "#5F6B7A",
};

const URLS = {
  about: "https://pencilpod.in/about-us/",
  terms: "https://pencilpod.in/terms-conditions/",
};

// Draws the card background as an SVG path: slanted top edge (left side lower,
// right side higher), large rounded corners, soft blue glow and a thin border.
const PAD = 16;

const CARD_SLANT = 0.06;
const CORNER = { tl: 46, tr: 40, br: 44, bl: 50 };

const GLOW_LAYERS = [
  { width: 22, opacity: 0.03 },
  { width: 15, opacity: 0.045 },
  { width: 9, opacity: 0.06 },
  { width: 4, opacity: 0.08 },
];

function buildCardPath(width: number, height: number, ox: number, oy: number) {
  const slant = width * CARD_SLANT;
  const { tl, tr, br, bl } = CORNER;

  // direction of the slanted top edge, from the top-left corner to the top-right corner
  const len = Math.hypot(width, slant);
  const ux = width / len;
  const uy = -slant / len;

  const p = (x: number, y: number) => `${x + ox} ${y + oy}`;

  return [
    `M ${p(0, slant + tl)}`,
    `Q ${p(0, slant)} ${p(tl * ux, slant + tl * uy)}`,
    `L ${p(width - tr * ux, -tr * uy)}`,
    `Q ${p(width, 0)} ${p(width, tr)}`,
    `L ${p(width, height - br)}`,
    `Q ${p(width, height)} ${p(width - br, height)}`,
    `L ${p(bl, height)}`,
    `Q ${p(0, height)} ${p(0, height - bl)}`,
    "Z",
  ].join(" ");
}

function CardShape({ width, height }: { width: number; height: number }) {
  const glowPath = buildCardPath(width, height, PAD, PAD + 6);
  const cardPath = buildCardPath(width, height, PAD, PAD);

  return (
    <Svg
      width={width + PAD * 2}
      height={height + PAD * 2}
      style={{ position: "absolute", left: -PAD, top: -PAD }}
      pointerEvents="none"
    >
      {GLOW_LAYERS.map((g) => (
        <Path
          key={g.width}
          d={glowPath}
          fill="none"
          stroke={BRAND.glow}
          strokeOpacity={g.opacity}
          strokeWidth={g.width}
          strokeLinejoin="round"
        />
      ))}
      <Path
        d={cardPath}
        fill="#FFFFFF"
        fillOpacity={0.96}
        stroke={BRAND.cardBorder}
        strokeWidth={1.5}
      />
    </Svg>
  );
}

// Small yellow "burst" strokes near the title
function Sparkle({ style }: { style?: ViewStyle }) {
  return (
    <View style={[{ flexDirection: "row", alignItems: "flex-end" }, style]}>
      <View style={[sparkStyles.bar, { transform: [{ rotate: "-30deg" }] }]} />
      <View style={[sparkStyles.bar, { height: 18, marginHorizontal: 4 }]} />
      <View style={[sparkStyles.bar, { transform: [{ rotate: "30deg" }] }]} />
    </View>
  );
}

export default function LoginScreen() {
  const { login } = useAuth();
  const insets = useSafeAreaInsets();

  // The "stage" is the full screen size measured while the keyboard is closed.
  // Everything is laid out on this fixed stage, so the keyboard can never
  // squash, crop or re-flow the design.
  const [stage, setStage] = useState<{ w: number; h: number } | null>(null);
  const stageRef = useRef(stage);
  stageRef.current = stage;

  // Real size of the card (needed to draw its custom shape)
  const [cardSize, setCardSize] = useState<{ w: number; h: number } | null>(
    null,
  );

  const s = useMemo(
    () => (stage ? makeStyles(stage.w, stage.h, insets.top) : null),
    [stage, insets.top],
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Keyboard "lift": the whole picture (background, logo, card, mascot) slides
  // up together by just enough to keep the Login button above the keyboard.
  const lift = useRef(new Animated.Value(0)).current;
  const liftNow = useRef(0);
  const buttonRef = useRef<View>(null);

  const animateLift = (to: number) => {
    liftNow.current = to;
    Animated.timing(lift, {
      toValue: -to,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    const showEvt =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvt =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const onShow = (e: RNKeyboardEvent) => {
      const st = stageRef.current;
      if (!st) return;
      const keyboardTop = e.endCoordinates.screenY;
      buttonRef.current?.measureInWindow((_x, y, _w, bh) => {
        // y includes the current lift, so add it back to get the resting position
        const buttonBottom = y + bh + liftNow.current;
        const needed = buttonBottom + 24 - keyboardTop;
        const maxLift = st.h * CARD_TOP - insets.top - 8; // never push the card under the status bar
        animateLift(Math.max(0, Math.min(needed, maxLift)));
      });
    };
    const onHide = () => animateLift(0);

    const a = Keyboard.addListener(showEvt, onShow);
    const b = Keyboard.addListener(hideEvt, onHide);
    return () => {
      a.remove();
      b.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [insets.top]);

  // Measure the real screen size. Height never shrinks (so the keyboard
  // opening can't change the stage).
  const onRootLayout = (e: LayoutChangeEvent) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    setStage((prev) =>
      !prev || h > prev.h + 1 || Math.abs(w - prev.w) > 1 ? { w, h } : prev,
    );
  };

  const onCardLayout = (e: LayoutChangeEvent) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    setCardSize((prev) =>
      prev && Math.abs(prev.w - w) < 1 && Math.abs(prev.h - h) < 1
        ? prev
        : { w, h },
    );
  };

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert("Missing fields", "Please enter both username and password.");
      return;
    }

    setLoading(true);
    try {
      const response = await loginApi({ username: username.trim(), password });
      const result = response.data;

      if (result.status === true && result.data?.user?.length > 0) {
        const loggedInUser = result.data.user[0];
        const authToken = result.data.token;
        await login(loggedInUser, authToken);
      } else {
        Alert.alert("Login Failed", result.message || "Invalid credentials");
      }
    } catch (error: any) {
      console.log("Login error:", error?.response?.data || error.message);
      Alert.alert(
        "Login Failed",
        error?.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={rootStyle.root} onLayout={onRootLayout}>
      {s && (
        // Tap anywhere outside the fields to close the keyboard
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={s.stage}>
            <Animated.View
              style={[
                StyleSheet.absoluteFill,
                { transform: [{ translateY: lift }] },
              ]}
            >
              {/* 1. Background */}
              <Image
                source={bgAsset}
                style={s.bgImage}
                resizeMode={BG_RESIZE}
              />

              {/* 2. Paper plane */}
              <View style={s.plane} pointerEvents="none">
                <Image
                  source={planeAsset}
                  style={s.planeImg}
                  resizeMode="contain"
                />
              </View>

              {/* 3. Logo */}
              <View style={s.header} pointerEvents="none">
                <Image source={logoAsset} style={s.logo} resizeMode="contain" />
              </View>

              {/* 4. Card: custom-shaped background + real inputs and button */}
              <View style={s.card} onLayout={onCardLayout}>
                {cardSize && (
                  <CardShape width={cardSize.w} height={cardSize.h} />
                )}

                <Sparkle style={s.cardSparkle} />

                <Text style={s.title}>Welcome Back!</Text>
                <Text style={s.subtitle}>
                  Login to continue your learning journey
                </Text>

                {/* curved yellow underline */}
                <Svg width={120} height={12} style={s.underline}>
                  <Path
                    d="M 4 9 Q 60 1 116 5"
                    stroke={BRAND.yellow}
                    strokeWidth={4.5}
                    strokeLinecap="round"
                    fill="none"
                  />
                </Svg>

                {/* Username */}
                <View style={s.inputWrapper}>
                  <Ionicons
                    name="person-outline"
                    size={22}
                    color={BRAND.blue}
                  />
                  <TextInput
                    placeholder="Username"
                    placeholderTextColor={BRAND.muted}
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    autoCorrect={false}
                    style={s.input}
                  />
                </View>

                {/* Password */}
                <View style={s.inputWrapper}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={22}
                    color={BRAND.blue}
                  />
                  <TextInput
                    placeholder="Password"
                    placeholderTextColor={BRAND.muted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    style={s.input}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword((v) => !v)}
                    hitSlop={10}
                  >
                    <Ionicons
                      name={showPassword ? "eye-outline" : "eye-off-outline"}
                      size={22}
                      color={BRAND.muted}
                    />
                  </TouchableOpacity>
                </View>

                {/* Login button */}
                <View ref={buttonRef} collapsable={false}>
                  <TouchableOpacity
                    onPress={handleLogin}
                    disabled={loading}
                    activeOpacity={0.85}
                    style={[s.loginButton, { opacity: loading ? 0.7 : 1 }]}
                  >
                    {loading ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <>
                        <Text style={s.loginButtonText}>Login</Text>
                        <Ionicons name="arrow-forward" size={22} color="#fff" />
                      </>
                    )}
                  </TouchableOpacity>
                </View>

                {/* Footer links */}
                <View style={s.footerRow}>
                  <Text
                    style={s.link}
                    onPress={() => Linking.openURL(URLS.about)}
                  >
                    About Us
                  </Text>
                  <Text style={s.divider}>|</Text>
                  <Text
                    style={s.link}
                    onPress={() => Linking.openURL(URLS.terms)}
                  >
                    Terms and Conditions
                  </Text>
                </View>
              </View>

              {/* 5. Mascot: always visible, on top of the card edge, not touchable */}
              <View style={s.mascotWrap} pointerEvents="none">
                <Image
                  source={mascotAsset}
                  style={s.mascot}
                  resizeMode="contain"
                />
              </View>
            </Animated.View>
          </View>
        </TouchableWithoutFeedback>
      )}
    </View>
  );
}

const rootStyle = StyleSheet.create({
  root: { flex: 1, backgroundColor: BRAND.bg, overflow: "hidden" },
});

// ---------------------------------------------------------------------------
// Styles. Everything is positioned on the fixed stage (w x h).
// Spacing shrinks slightly on short screens so the card always fits.
// ---------------------------------------------------------------------------
const makeStyles = (w: number, h: number, insetsTop: number) => {
  const k = Math.min(1, Math.max(0.78, h / 800));
  const v = (n: number) => Math.round(n * k);

  return StyleSheet.create({
    stage: { position: "absolute", top: 0, left: 0, width: w, height: h },
    bgImage: { position: "absolute", top: 0, left: 0, width: w, height: h },

    plane: { position: "absolute", left: w * 0.01, top: h * 0.29 },
    planeImg: fit(planeAsset, w * SIZE.plane),

    header: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: h * CARD_TOP,
      paddingTop: Math.max(0, insetsTop - w * 0.055) + LOGO_OFFSET_Y, // logo PNG has empty margin on top
      alignItems: "center",
    },
    logo: fit(logoAsset, w * SIZE.logo),

    // The card View has no background of its own; CardShape draws it.
    card: {
      position: "absolute",
      top: h * CARD_TOP,
      right: w * 0.012,
      width: w * 0.663,
      minHeight: h * 0.6,
      paddingHorizontal: w * 0.05,
      paddingTop: v(56),
      paddingBottom: v(56),
    },
    cardSparkle: { position: "absolute", top: 14, right: 20 },
    title: {
      fontSize: 26,
      fontWeight: "800",
      color: BRAND.navy,
      textAlign: "center",
    },
    subtitle: {
      fontSize: 14,
      color: BRAND.muted,
      textAlign: "center",
      alignSelf: "center",
      maxWidth: w * 0.42, // forces the "Login to continue your / learning journey" wrap
      marginTop: 6,
    },
    underline: {
      alignSelf: "center",
      marginTop: 6,
      marginBottom: v(30),
    },

    inputWrapper: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: BRAND.inputBg,
      borderWidth: 1.5,
      borderColor: BRAND.inputBorder,
      borderRadius: 30,
      paddingHorizontal: 16,
      height: v(54),
      marginBottom: v(18),
      gap: 12,
    },
    input: { flex: 1, fontSize: 15, color: BRAND.navy },

    // darker bottom edge gives the button a slightly 3D look, like the reference
    loginButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      height: v(58),
      borderRadius: 30,
      backgroundColor: BRAND.blue,
      borderBottomWidth: 4,
      borderBottomColor: BRAND.blueDark,
      marginTop: v(32),
      elevation: 5,
      shadowColor: BRAND.blue,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    loginButtonText: { color: "#fff", fontSize: 18, fontWeight: "700" },

    footerRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      marginTop: v(36),
    },
    link: {
      fontSize: 12,
      color: BRAND.blue,
      textDecorationLine: "underline",
    },
    divider: { fontSize: 12, color: BRAND.muted },

    // Mascot: only a sliver of the eraser is cropped, hand touches the card edge
    mascotWrap: {
      position: "absolute",
      left: -w * 0.066,
      bottom: h * 0.105,
      ...fit(mascotAsset, w * SIZE.mascot),
    },
    mascot: fit(mascotAsset, w * SIZE.mascot),
  });
};

const sparkStyles = StyleSheet.create({
  bar: {
    width: 4,
    height: 16,
    borderRadius: 2,
    backgroundColor: BRAND.yellow,
  },
});
