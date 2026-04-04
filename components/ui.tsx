// components/ui.tsx
// ═══════════════════════════════════════════════════════════════
// SHARED UI PRIMITIVES
// All screens import from here. One change = global update.
//
// Exports:
//   FieldLabel     — small uppercase label above inputs
//   FieldError     — red error row with icon (RHF errors)
//   GlassInput     — glass text input, border reacts to state
//   PasswordInput  — GlassInput + eye toggle
//   PrimaryButton  — orange-bordered glass CTA
//   GhostButton    — dim-bordered glass secondary action
//   Heading        — serif display title + subtitle
//   OrangeDot      — tiny brand accent dot
// ═══════════════════════════════════════════════════════════════

import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import { Fonts, Radii, Shadow, Spacing } from "../constants/theme";
import { useTheme } from "../hooks/useTheme";

function useColors() {
  const { colors } = useTheme();
  return colors;
}

// ── Field Label ──────────────────────────────────────────────────
export function FieldLabel({ label }: { label: string }) {
  const colors = useColors();
  return (
    <Text style={[s.label, { color: colors.textSecondary }]}>{label}</Text>
  );
}

// ── Field Error ──────────────────────────────────────────────────
// Only renders when message is a non-empty string.
// Plugs directly into: <FieldError message={errors.email?.message} />
export function FieldError({ message }: { message?: string }) {
  const colors = useColors();
  if (!message) return null;
  return (
    <View style={s.errorRow}>
      <Ionicons
        name="alert-circle-outline"
        size={12}
        color={colors.textError}
      />
      <Text style={[s.errorText, { color: colors.textError }]}>{message}</Text>
    </View>
  );
}

// ── Glass Input ──────────────────────────────────────────────────
// Transparent input with dynamic border:
//   default  → dim white border
//   focused  → orange border
//   error    → red border
interface GlassInputProps extends TextInputProps {
  error?: string;
  rightIcon?: React.ReactNode;
}

export function GlassInput({
  error,
  rightIcon,
  style,
  ...props
}: GlassInputProps) {
  const colors = useColors();
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? colors.borderError
    : focused
      ? colors.borderOrange
      : colors.border;

  return (
    <View
      style={[s.inputWrap, { borderColor, backgroundColor: colors.glassInput }]}
    >
      <TextInput
        style={[s.input, { color: colors.textPrimary }, style as TextStyle]}
        placeholderTextColor={colors.textSecondary}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      />
      {rightIcon && <View style={s.inputRight}>{rightIcon}</View>}
    </View>
  );
}

// ── Password Input ───────────────────────────────────────────────
interface PasswordInputProps extends Omit<TextInputProps, "secureTextEntry"> {
  error?: string;
}

export function PasswordInput(props: PasswordInputProps) {
  const colors = useColors();
  const [visible, setVisible] = useState(false);
  return (
    <GlassInput
      {...props}
      secureTextEntry={!visible}
      rightIcon={
        <TouchableOpacity
          onPress={() => setVisible((v) => !v)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={visible ? "eye-outline" : "eye-off-outline"}
            size={17}
            color={colors.textSecondary}
          />
        </TouchableOpacity>
      }
    />
  );
}

// ── Primary Button ───────────────────────────────────────────────
// Glass fill + orange border. Shows spinner while loading.
interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export function PrimaryButton({
  label,
  onPress,
  loading,
  disabled,
  style,
}: PrimaryButtonProps) {
  const colors = useColors();
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading || disabled}
      activeOpacity={0.85}
      style={[
        s.primaryBtn,
        { backgroundColor: colors.orange, borderColor: colors.orange },
        (loading || disabled) && s.btnOff,
        style,
        Shadow.orange,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.bg} size="small" />
      ) : (
        <Text style={[s.primaryText, { color: colors.bg }]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
}

// ── Ghost Button ─────────────────────────────────────────────────
// Glass fill + dim border. Used for secondary actions.
interface GhostButtonProps {
  label: string;
  onPress: () => void;
  style?: ViewStyle;
}

export function GhostButton({ label, onPress, style }: GhostButtonProps) {
  const colors = useColors();
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        s.ghostBtn,
        { backgroundColor: colors.glass, borderColor: colors.border },
        style,
      ]}
    >
      <Text style={[s.ghostText, { color: colors.textSecondary }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

// ── Heading ──────────────────────────────────────────────────────
export function Heading({ title, sub }: { title: string; sub?: string }) {
  const colors = useColors();
  return (
    <View style={s.heading}>
      <Text style={[s.headingTitle, { color: colors.textPrimary }]}>
        {title}
      </Text>
      {sub ? (
        <Text style={[s.headingSub, { color: colors.textSecondary }]}>
          {sub}
        </Text>
      ) : null}
    </View>
  );
}

// ── Orange Dot ───────────────────────────────────────────────────
export function OrangeDot() {
  const colors = useColors();
  return <View style={[s.dot, { backgroundColor: colors.orange }]} />;
}

// ── Styles ───────────────────────────────────────────────────────
const s = StyleSheet.create({
  label: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.1,
    textTransform: "uppercase",
    marginBottom: 7,
    fontFamily: Fonts.body,
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 6,
  },
  errorText: {
    fontSize: 12,
    fontFamily: Fonts.body,
    flex: 1,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    height: 54,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: Fonts.body,
  },
  inputRight: { marginLeft: Spacing.sm },

  primaryBtn: {
    height: 54,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  btnOff: { opacity: 0.4 },
  primaryText: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    fontFamily: Fonts.body,
  },

  ghostBtn: {
    height: 54,
    borderRadius: Radii.md,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  ghostText: {
    fontSize: 14,
    fontWeight: "500",
    fontFamily: Fonts.body,
  },

  heading: { marginBottom: Spacing.xl },
  headingTitle: {
    fontSize: 36,
    fontWeight: "700",
    fontFamily: Fonts.display,
    lineHeight: 42,
    letterSpacing: -0.5,
  },
  headingSub: {
    marginTop: 10,
    fontSize: 14,
    fontFamily: Fonts.body,
    lineHeight: 22,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginBottom: Spacing.lg,
  },
});
