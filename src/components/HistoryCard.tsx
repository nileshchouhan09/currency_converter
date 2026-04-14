import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Clock, ArrowRight } from 'lucide-react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../utils/theme';
import { ConversionHistory } from '../types';

interface HistoryCardProps {
  history: ConversionHistory[];
  onClear: () => void;
}

const HistoryCard: React.FC<HistoryCardProps> = ({ history, onClear }) => {
  if (history.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Clock size={16} color={COLORS.primary} />
          <Text style={styles.title}>Recent Conversions</Text>
        </View>
        <Text style={styles.clear} onPress={onClear}>Clear</Text>
      </View>
      
      {history.map((item) => (
        <View key={item.id} style={styles.item}>
          <View style={styles.conversionRow}>
            <Text style={styles.amountText}>{item.amount} {item.from}</Text>
            <ArrowRight size={14} color={COLORS.textLight} style={styles.icon} />
            <Text style={styles.resultText}>{item.result.toFixed(2)} {item.to}</Text>
          </View>
          <Text style={styles.timeText}>
            {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginTop: SPACING.md,
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  clear: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  conversionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amountText: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  icon: {
    marginHorizontal: SPACING.sm,
  },
  resultText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  timeText: {
    fontSize: 11,
    color: COLORS.textLight,
  },
});

export default HistoryCard;
