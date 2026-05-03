import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, FONTS } from '@/constants/visa';

interface BottomCTAProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  secondaryLabel?: string;
  onSecondaryPress?: () => void;
  hint?: string;
  variant?: 'primary' | 'success';
}

export function BottomCTA({
  label,
  onPress,
  disabled = false,
  loading = false,
  secondaryLabel,
  onSecondaryPress,
  hint,
  variant = 'primary',
}: BottomCTAProps) {
  const bgColor = variant === 'success' ? COLORS.secondary : COLORS.primary;
  const activeBg = disabled ? COLORS.neutral300 : bgColor;

  return (
    <View style={styles.container}>
      {hint && <Text style={styles.hint}>{hint}</Text>}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: activeBg }]}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.85}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.white} size="small" />
        ) : (
          <Text style={styles.buttonText}>{label}</Text>
        )}
      </TouchableOpacity>
      {secondaryLabel && onSecondaryPress && (
        <TouchableOpacity onPress={onSecondaryPress} style={styles.secondary} activeOpacity={0.7}>
          <Text style={styles.secondaryText}>{secondaryLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: COLORS.neutral100,
  },
  hint: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: COLORS.neutral500,
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 18,
  },
  button: {
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontFamily: FONTS.semiBold,
    fontSize: 16,
    color: COLORS.white,
  },
  secondary: {
    marginTop: 12,
    alignItems: 'center',
  },
  secondaryText: {
    fontFamily: FONTS.medium,
    fontSize: 14,
    color: COLORS.primary,
  },
});
