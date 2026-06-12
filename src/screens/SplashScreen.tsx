import React, {useEffect, useMemo, useRef} from 'react';
import {
  Animated,
  Easing,
  ImageBackground,
  NativeModules,
  Platform,
  StatusBar,
  StyleSheet,
  TurboModuleRegistry,
  useWindowDimensions,
  View,
} from 'react-native';
import {images} from '../data/assets';
import {colors, spacing} from '../theme';

type Props = {
  onDone: () => void;
};

const html = `
<!doctype html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
<style>
html, body { margin: 0; padding: 0; overflow: hidden; background: transparent; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #f4f2ff; }
.wrap { position: relative; height: 100vh; box-sizing: border-box; border: 1px solid rgba(143,108,255,.45); border-radius: 18px; background: radial-gradient(circle at 22% 34%, rgba(148,64,255,.36), transparent 26%), radial-gradient(circle at 75% 50%, rgba(107,103,255,.32), transparent 28%), rgba(14,19,52,.74); box-shadow: 0 16px 40px rgba(0,0,0,.32); overflow: hidden; animation: panel 3.4s ease-in-out infinite; }
.route { position: absolute; left: 12%; right: 12%; top: 47%; height: 2px; background: linear-gradient(90deg, transparent, rgba(244,242,255,.8), rgba(148,64,255,.96), rgba(244,242,255,.8), transparent); background-size: 180% 100%; transform: rotate(-7deg); animation: route 2.2s linear infinite; }
.route::before, .route::after { content: ""; position: absolute; width: 18px; height: 18px; border-radius: 50%; top: -8px; background: radial-gradient(circle at 62% 58%, #070b22 0 18%, #8f6cff 19%); box-shadow: 0 0 22px #9440ff; }
.route::before { left: 5%; animation: ballForward 3.2s linear infinite; }
.route::after { right: 8%; animation: ballBack 3.5s linear infinite; }
.pin { position: absolute; width: 34px; height: 34px; border-radius: 50%; background: #9440ff; box-shadow: 0 0 30px rgba(148,64,255,.9); }
.pin::after { content: ""; position: absolute; width: 12px; height: 12px; border-radius: 50%; background: #070b22; top: 11px; left: 11px; }
.pin.one { left: 42%; top: 26%; animation: ballLoopOne 3.4s linear infinite; }
.pin.two { right: 18%; bottom: 20%; width: 26px; height: 26px; opacity: .76; animation: ballLoopTwo 3.1s linear infinite; }
.glow { position: absolute; inset: auto 10% 13% 10%; height: 5px; border-radius: 10px; background: linear-gradient(90deg,#6b67ff,#9440ff,#6b67ff); background-size: 180% 100%; animation: load 5s linear both, glow 1.8s ease-in-out infinite; transform-origin: left; }
@keyframes panel { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@keyframes route { from { background-position: 0 0; } to { background-position: 180% 0; } }
@keyframes ballForward { from { transform: translateX(0) rotate(0deg); } to { transform: translateX(62vw) rotate(1080deg); } }
@keyframes ballBack { from { transform: translateX(0) rotate(0deg); } to { transform: translateX(-58vw) rotate(-1080deg); } }
@keyframes ballLoopOne { 0% { transform: translate(-24vw, 38px) rotate(0deg); } 50% { transform: translate(22vw, 2px) rotate(720deg); } 100% { transform: translate(-24vw, 38px) rotate(1440deg); } }
@keyframes ballLoopTwo { 0% { transform: translate(18vw, -18px) rotate(0deg); } 50% { transform: translate(-18vw, -48px) rotate(-720deg); } 100% { transform: translate(18vw, -18px) rotate(-1440deg); } }
@keyframes glow { 0%, 100% { filter: brightness(1); background-position: 0 0; } 50% { filter: brightness(1.35); background-position: 100% 0; } }
@keyframes load { from { transform: scaleX(.04); } to { transform: scaleX(1); } }
</style>
</head>
<body>
  <div class="wrap">
    <div class="route"></div>
    <div class="pin one"></div>
    <div class="pin two"></div>
    <div class="glow"></div>
  </div>
</body>
</html>
`;

type WebViewProps = {
  originWhitelist: string[];
  source: {html: string};
  scrollEnabled: boolean;
  showsVerticalScrollIndicator: boolean;
  bounces: boolean;
  style: object;
};

type WebViewComponent = React.ComponentType<WebViewProps>;

let cachedWebView: WebViewComponent | null | undefined;

function getWebView() {
  if (cachedWebView !== undefined) {
    return cachedWebView;
  }

  const webViewNativeModule =
    NativeModules.RNCWebViewModule ??
    TurboModuleRegistry.get('RNCWebViewModule');

  if (!webViewNativeModule) {
    cachedWebView = null;
    return cachedWebView;
  }

  try {
    cachedWebView = require('react-native-webview').WebView as WebViewComponent;
  } catch {
    cachedWebView = null;
  }

  return cachedWebView;
}

function SplashInfoPanel({
  markerOneStyle,
  markerTwoStyle,
  radiusStyle,
  rollForwardStyle,
  rollReverseStyle,
}: {
  markerOneStyle: object;
  markerTwoStyle: object;
  radiusStyle: {borderRadius: number};
  rollForwardStyle: object;
  rollReverseStyle: object;
}) {
  return (
    <View style={[styles.fallback, radiusStyle]}>
      <View style={styles.routeLine} />
      <Animated.View
        style={[styles.routeDot, styles.routeDotLeft, rollForwardStyle]}>
        <View style={styles.ballMark} />
      </Animated.View>
      <Animated.View
        style={[styles.routeDot, styles.routeDotRight, rollReverseStyle]}>
        <View style={styles.ballMark} />
      </Animated.View>
      <Animated.View style={[styles.pinOne, markerOneStyle]}>
        <View style={styles.pinHole} />
      </Animated.View>
      <Animated.View style={[styles.pinTwo, markerTwoStyle]}>
        <View style={styles.pinHoleSmall} />
      </Animated.View>
      <View style={styles.progressTrack}>
        <View style={styles.progressFill} />
      </View>
    </View>
  );
}

export function SplashScreen({onDone}: Props) {
  const WebView = getWebView();
  const {height, width} = useWindowDimensions();
  const floatValue = useRef(new Animated.Value(0)).current;
  const rollValue = useRef(new Animated.Value(0)).current;
  const layout = useMemo(() => {
    const compact = height < 700 || width < 370;
    const horizontalPadding = width < 360 ? 14 : width > 520 ? 28 : 20;
    const minHeight = height < 620 ? 92 : compact ? 108 : 122;
    const webHeight = Math.round(
      Math.min(166, Math.max(minHeight, height * 0.155)),
    );
    const radius = width < 360 ? 14 : 18;
    const webWidth = Math.min(520, width - horizontalPadding * 2);

    return {
      root: {paddingHorizontal: horizontalPadding},
      webWrap: {
        height: webHeight,
        borderRadius: radius,
        marginBottom: spacing.navBottom + (height < 700 ? 0 : 4),
        maxWidth: webWidth,
        width: '100%' as const,
        alignSelf: 'center' as const,
      },
      innerRadius: {borderRadius: radius},
      webHeight,
      webWidth,
    };
  }, [height, width]);
  const floatStyle = {
    transform: [
      {
        translateY: floatValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -7],
        }),
      },
    ],
  };
  const rollForwardStyle = {
    transform: [
      {
        translateX: rollValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, layout.webWidth * 0.58],
        }),
      },
      {
        translateY: rollValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -layout.webHeight * 0.09],
        }),
      },
      {
        rotate: rollValue.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '1080deg'],
        }),
      },
    ],
  };
  const rollReverseStyle = {
    transform: [
      {
        translateX: rollValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -layout.webWidth * 0.56],
        }),
      },
      {
        translateY: rollValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, layout.webHeight * 0.08],
        }),
      },
      {
        rotate: rollValue.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '-1080deg'],
        }),
      },
    ],
  };
  const markerOneStyle = {
    transform: [
      {
        translateX: rollValue.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [
            -layout.webWidth * 0.18,
            layout.webWidth * 0.2,
            -layout.webWidth * 0.18,
          ],
        }),
      },
      {
        translateY: rollValue.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [
            layout.webHeight * 0.24,
            layout.webHeight * 0.04,
            layout.webHeight * 0.24,
          ],
        }),
      },
      {
        rotate: rollValue.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '1440deg'],
        }),
      },
    ],
  };
  const markerTwoStyle = {
    transform: [
      {
        translateX: rollValue.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [
            layout.webWidth * 0.15,
            -layout.webWidth * 0.18,
            layout.webWidth * 0.15,
          ],
        }),
      },
      {
        translateY: rollValue.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [
            -layout.webHeight * 0.1,
            -layout.webHeight * 0.28,
            -layout.webHeight * 0.1,
          ],
        }),
      },
      {
        rotate: rollValue.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '-1440deg'],
        }),
      },
    ],
  };

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(floatValue, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(floatValue, {
          toValue: 0,
          duration: 1500,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [floatValue]);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(rollValue, {
        toValue: 1,
        duration: 3400,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    animation.start();

    return () => animation.stop();
  }, [rollValue]);

  useEffect(() => {
    const timer = setTimeout(onDone, 5000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <ImageBackground
      source={images.splash}
      resizeMode="stretch"
      style={[styles.root, layout.root]}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <View style={styles.overlay} />
      <Animated.View style={[styles.webWrap, layout.webWrap, floatStyle]}>
        {WebView ? (
          <WebView
            originWhitelist={['*']}
            source={{html}}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
            bounces={false}
            style={styles.web}
          />
        ) : (
          <SplashInfoPanel
            markerOneStyle={markerOneStyle}
            markerTwoStyle={markerTwoStyle}
            radiusStyle={layout.innerRadius}
            rollForwardStyle={rollForwardStyle}
            rollReverseStyle={rollReverseStyle}
          />
        )}
      </Animated.View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 30 : 24,
    paddingBottom: Platform.OS === 'android' ? 30 : 20,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2, 5, 18, 0.2)',
  },
  webWrap: {
    height: 138,
    marginBottom: spacing.navBottom,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  web: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  fallback: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(143,108,255,0.45)',
    backgroundColor: 'rgba(14,19,52,0.74)',
    overflow: 'hidden',
  },
  progressTrack: {
    position: 'absolute',
    left: '10%',
    right: '10%',
    bottom: '13%',
    height: 5,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: 'rgba(155,164,207,0.24)',
  },
  progressFill: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    backgroundColor: colors.primary,
  },
  routeLine: {
    position: 'absolute',
    left: '12%',
    right: '12%',
    top: '47%',
    height: 2,
    backgroundColor: 'rgba(244,242,255,0.74)',
    transform: [{rotate: '-7deg'}],
  },
  routeDot: {
    position: 'absolute',
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.borderActive,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ballMark: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.background,
    marginLeft: 4,
    marginTop: 2,
  },
  routeDotLeft: {
    left: '16%',
    top: '42%',
  },
  routeDotRight: {
    right: '18%',
    top: '50%',
  },
  pinOne: {
    position: 'absolute',
    left: '42%',
    top: '26%',
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.primaryStrong,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{rotate: '-45deg'}],
  },
  pinTwo: {
    position: 'absolute',
    right: '18%',
    bottom: '20%',
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primaryStrong,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.76,
    transform: [{rotate: '-45deg'}],
  },
  pinHole: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.background,
  },
  pinHoleSmall: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.background,
  },
});
