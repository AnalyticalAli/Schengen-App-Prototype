import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Modal,
  TextInput,
} from 'react-native';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Calendar } from 'lucide-react-native';
import { COLORS, FONTS } from '@/constants/visa';

function formatDateToDMY(d: Date): string {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function parseDMYToDate(s: string): Date | null {
  const parts = s.trim().split('/');
  if (parts.length !== 3) return null;
  const d = Number(parts[0]);
  const m = Number(parts[1]);
  const y = Number(parts[2]);
  if (!d || !m || !y) return null;
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}

function dateToIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function isoToDMY(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return '';
  return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
}

interface DatePickerFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minimumDate?: Date;
  maximumDate?: Date;
  error?: string;
  hint?: string;
  required?: boolean;
}

export function DatePickerField({
  label,
  value,
  onChange,
  placeholder = 'DD/MM/YYYY',
  minimumDate,
  maximumDate,
  error,
  hint,
  required,
}: DatePickerFieldProps) {
  const [focused, setFocused] = useState(false);
  const [iosOpen, setIosOpen] = useState(false);
  const [iosTemp, setIosTemp] = useState(() => parseDMYToDate(value) ?? new Date());

  const displayText = value || placeholder;
  const displayIsPlaceholder = !value;

  const openPicker = () => {
    const current = parseDMYToDate(value) ?? new Date();

    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: current,
        mode: 'date',
        minimumDate,
        maximumDate,
        onChange: (event, selected) => {
          if (event.type === 'set' && selected) onChange(formatDateToDMY(selected));
        },
      });
      return;
    }

    setIosTemp(current);
    setIosOpen(true);
  };

  const webInputProps = useMemo(
    () =>
      Platform.OS === 'web'
        ? ({
            type: 'date',
            min: minimumDate ? dateToIso(minimumDate) : undefined,
            max: maximumDate ? dateToIso(maximumDate) : undefined,
          } as const)
        : null,
    [minimumDate, maximumDate],
  );

  if (Platform.OS === 'web' && webInputProps) {
    const iso = value ? dateToIso(parseDMYToDate(value) ?? new Date()) : '';
    return (
      <View style={styles.container}>
        <Text style={styles.label}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
        <TextInput
          style={[
            styles.input,
            focused && styles.inputFocused,
            error ? styles.inputError : null,
            Platform.OS === 'web' && ({ outlineStyle: 'none' } as object),
          ]}
          value={iso}
          onChangeText={(t) => {
            if (!t) onChange('');
            else onChange(isoToDMY(t));
          }}
          placeholder={placeholder}
          placeholderTextColor={COLORS.neutral400}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...webInputProps}
        />
        {error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : hint ? (
          <Text style={styles.hintText}>{hint}</Text>
        ) : null}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={openPicker}
        style={[
          styles.row,
          focused && styles.inputFocused,
          error ? styles.inputError : null,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`${label}. ${displayIsPlaceholder ? placeholder : value}. Opens date picker.`}
      >
        <Text style={[styles.valueText, displayIsPlaceholder && styles.placeholderText]} numberOfLines={1}>
          {displayText}
        </Text>
        <Calendar size={20} color={COLORS.primary} strokeWidth={2} />
      </TouchableOpacity>
      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : hint ? (
        <Text style={styles.hintText}>{hint}</Text>
      ) : null}

      {Platform.OS !== 'android' && (
        <Modal visible={iosOpen} transparent animationType="slide" onRequestClose={() => setIosOpen(false)}>
          <TouchableOpacity style={styles.iosBackdrop} activeOpacity={1} onPress={() => setIosOpen(false)} />
          <View style={styles.iosSheet}>
            <View style={styles.iosToolbar}>
              <TouchableOpacity onPress={() => setIosOpen(false)} hitSlop={12}>
                <Text style={styles.iosToolbarBtn}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  onChange(formatDateToDMY(iosTemp));
                  setIosOpen(false);
                }}
                hitSlop={12}
              >
                <Text style={[styles.iosToolbarBtn, styles.iosToolbarDone]}>Done</Text>
              </TouchableOpacity>
            </View>
            <DateTimePicker
              value={iosTemp}
              mode="date"
              display="inline"
              onChange={(_, d) => {
                if (d) setIosTemp(d);
              }}
              minimumDate={minimumDate}
              maximumDate={maximumDate}
              themeVariant="light"
            />
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: {
    fontFamily: FONTS.medium,
    fontSize: 13,
    color: COLORS.neutral700,
    marginBottom: 6,
  },
  required: { color: COLORS.error },
  row: {
    height: 48,
    borderWidth: 1.5,
    borderColor: COLORS.neutral200,
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
  },
  inputFocused: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  inputError: {
    borderColor: COLORS.error,
    backgroundColor: COLORS.errorLight,
  },
  valueText: {
    flex: 1,
    fontFamily: FONTS.regular,
    fontSize: 15,
    color: COLORS.neutral900,
  },
  placeholderText: { color: COLORS.neutral400 },
  input: {
    height: 48,
    borderWidth: 1.5,
    borderColor: COLORS.neutral200,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontFamily: FONTS.regular,
    fontSize: 15,
    color: COLORS.neutral900,
    backgroundColor: COLORS.white,
  },
  errorText: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: COLORS.error,
    marginTop: 4,
  },
  hintText: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: COLORS.neutral500,
    marginTop: 4,
  },
  iosBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  iosSheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 24,
  },
  iosToolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.neutral100,
  },
  iosToolbarBtn: {
    fontFamily: FONTS.medium,
    fontSize: 16,
    color: COLORS.neutral600,
  },
  iosToolbarDone: { color: COLORS.primary, fontFamily: FONTS.semiBold },
});
