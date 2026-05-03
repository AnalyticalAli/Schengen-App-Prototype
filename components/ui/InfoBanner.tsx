import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Info, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';

type BannerVariant = 'info' | 'warning' | 'success';

interface InfoBannerProps {
  message: string;
  variant?: BannerVariant;
}

export function InfoBanner({ message, variant = 'info' }: InfoBannerProps) {
  const config = {
    info: { bg: COLORS.primaryLight, border: COLORS.primary, icon: COLORS.primary, Icon: Info },
    warning: { bg: COLORS.warningLight, border: COLORS.warning, icon: COLORS.warning, Icon: AlertTriangle },
    success: { bg: COLORS.successLight, border: COLORS.success, icon: COLORS.success, Icon: CheckCircle },
  }[variant];

  const { Icon } = config;

  return (
    <View style={[styles.container, { backgroundColor: config.bg, borderLeftColor: config.border }]}>
      <Icon size={16} color={config.icon} strokeWidth={2} style={styles.icon} />
      <Text style={[styles.message, { color: config.border }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderLeftWidth: 3,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  icon: {
    marginRight: 8,
    marginTop: 1,
  },
  message: {
    flex: 1,
    fontFamily: FONTS.regular,
    fontSize: 13,
    lineHeight: 19,
  },
});
