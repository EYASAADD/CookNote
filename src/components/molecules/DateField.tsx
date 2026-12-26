import DateTimePicker from '@react-native-community/datetimepicker';
import { CalendarDays } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { spacing } from '@/theme/spacing';
import { formatDate } from '@/utils/formatDate';

interface DateFieldProps {
  label: string;
  /** Date ISO. */
  value: string;
  onChange: (value: string) => void;
}

/** Une date future est refusée : le plat est déjà réalisé. */
export function DateField({ label, value, onChange }: DateFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View style={styles.container}>
      <AppText variant="label">{label}</AppText>
      <Button
        label={formatDate(value)}
        icon={CalendarDays}
        variant="secondary"
        onPress={() => setIsOpen(true)}
      />
      {isOpen ? (
        <DateTimePicker
          value={new Date(value)}
          mode="date"
          maximumDate={new Date()}
          onValueChange={(_event, date) => {
            setIsOpen(false);
            onChange(date.toISOString());
          }}
          onDismiss={() => setIsOpen(false)}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: spacing.sm } });
