import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Animated,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { colors, spacing, radius, shadow } from '../theme';

// Breathing phases: [label, duration ms, scale target]
const PHASES = [
  { label: 'Breathe In',  duration: 4000, toValue: 2.2 },
  { label: 'Hold',        duration: 2000, toValue: 2.2 },
  { label: 'Breathe Out', duration: 4000, toValue: 1.0 },
  { label: 'Hold',        duration: 2000, toValue: 1.0 },
];

export default function Breathe() {
  const [countdown, setCountdown] = useState(3);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);

  const animation = useRef(new Animated.Value(1)).current;
  const animationRef = useRef(null);
  const pausedRef = useRef(false);

  // Countdown
  useEffect(() => {
    if (started) return;
    if (countdown === 0) {
      setStarted(true);
      return;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown, started]);

  // Run breathing phases
  useEffect(() => {
    if (!started || paused) return;
    runPhase(phaseIndex);
  }, [started, phaseIndex, paused]);

  const runPhase = (index) => {
    const phase = PHASES[index];
    animationRef.current = Animated.timing(animation, {
      toValue: phase.toValue,
      duration: phase.duration,
      useNativeDriver: false,
    });
    animationRef.current.start(({ finished }) => {
      if (!finished) return; // was stopped (pause/reset)
      const next = (index + 1) % PHASES.length;
      if (next === 0) setCycleCount((c) => c + 1);
      setPhaseIndex(next);
    });
  };

  const handlePause = () => {
    if (paused) {
      // Resume
      setPaused(false);
    } else {
      // Pause
      animationRef.current?.stop();
      setPaused(true);
    }
  };

  const handleReset = () => {
    animationRef.current?.stop();
    animation.setValue(1);
    setStarted(false);
    setPaused(false);
    setPhaseIndex(0);
    setCycleCount(0);
    setCountdown(3);
  };

  const currentPhase = PHASES[phaseIndex];

  const glowScale = animation.interpolate({
    inputRange: [1, 2.2],
    outputRange: [1.3, 2.8],
  });

  const glowOpacity = animation.interpolate({
    inputRange: [1, 2.2],
    outputRange: [0.15, 0.4],
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.heading}>Box Breathing</Text>
        <Text style={styles.subheading}>A simple technique to calm your mind</Text>

        {!started ? (
          <View style={styles.countdownArea}>
            <Text style={styles.getReady}>Get comfortable and take a moment...</Text>
            <View style={styles.countdownCircle}>
              <Text style={styles.countdown}>{countdown === 0 ? '🌿' : countdown}</Text>
            </View>
            <Text style={styles.tip}>
              Breathe in • Hold • Breathe out • Hold
            </Text>
          </View>
        ) : (
          <View style={styles.animationArea}>
            {/* Phase label */}
            <Text style={styles.phaseLabel}>
              {paused ? 'Paused' : currentPhase.label}
            </Text>

            {/* Glow ring */}
            <View style={styles.circleWrapper}>
              <Animated.View
                style={[
                  styles.glowRing,
                  {
                    transform: [{ scale: glowScale }],
                    opacity: glowOpacity,
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.circle,
                  { transform: [{ scale: animation }] },
                ]}
              />
            </View>

            {/* Cycle counter */}
            <Text style={styles.cycleText}>
              {cycleCount > 0 ? `${cycleCount} cycle${cycleCount !== 1 ? 's' : ''} completed` : 'Starting...'}
            </Text>

            {/* Controls */}
            <View style={styles.controls}>
              <TouchableOpacity
                style={[styles.controlBtn, styles.pauseBtn]}
                onPress={handlePause}
                activeOpacity={0.8}
              >
                <Text style={styles.controlBtnText}>
                  {paused ? '▶  Resume' : '⏸︎  Pause'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.controlBtn, styles.resetBtn]}
                onPress={handleReset}
                activeOpacity={0.8}
              >
                <Text style={[styles.controlBtnText, { color: colors.textMuted }]}>
                  ↺  Reset
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  heading: {
    fontSize: 28,
    fontFamily: 'Georgia',
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subheading: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: spacing.xxl,
    textAlign: 'center',
  },

  // Countdown
  countdownArea: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  getReady: {
    fontSize: 18,
    color: colors.textMuted,
    marginBottom: spacing.xl,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  countdownCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
    ...shadow.card,
  },
  countdown: {
    fontSize: 52,
    fontWeight: '700',
    color: colors.textOnDark,
  },
  tip: {
    fontSize: 14,
    color: colors.textLight,
    letterSpacing: 0.5,
    textAlign: 'center',
  },

  // Animation
  animationArea: {
    alignItems: 'center',
    flex: 1,
    paddingTop: spacing.md,
  },
  phaseLabel: {
    fontSize: 26,
    fontFamily: 'Georgia',
    fontWeight: '700',
    color: colors.primary,
    marginBottom: spacing.xl,
    letterSpacing: 0.5,
    minHeight: 36,
    textAlign: 'center',
  },
  circleWrapper: {
    width: 160,
    height: 160,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  glowRing: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.breatheGlow,
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.breatheCircle,
    ...shadow.card,
  },
  cycleText: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: spacing.xxl,
    letterSpacing: 0.3,
  },
  controls: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  controlBtn: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    ...shadow.button,
  },
  pauseBtn: {
    backgroundColor: colors.primary,
  },
  resetBtn: {
    backgroundColor: colors.backgroundDeep,
    borderWidth: 1,
    borderColor: colors.border,
  },
  controlBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textOnDark,
  },
});