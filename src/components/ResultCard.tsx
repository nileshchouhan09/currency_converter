import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share, Animated } from 'react-native';
import { Copy, Share2 } from 'lucide-react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../utils/theme';
import { SUPPORTED_CURRENCIES } from '../utils/currencies';
import { Currency } from '../types';

interface ResultCardProps {
  amount: string;
  from: Currency;
  to: Currency;
  result: number;
}

const ResultCard: React.FC<ResultCardProps> = ({ amount, from, to, result }) => {
  const fromData = SUPPORTED_CURRENCIES.find(c => c.code === from);
  const toData = SUPPORTED_CURRENCIES.find(c => c.code === to);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [result]);

  const onShare = async () => {
    try {
      await Share.share({
        message: `${amount} ${from} is equal to ${result.toFixed(2)} ${to}. Converted via Currency Converter app.`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Text style={styles.label}>Converted Amount</Text>
      <View style={styles.content}>
        <View style={styles.amountRow}>
          <Text style={styles.fromText}>
            {amount} {fromData?.symbol} ({from})
          </Text>
          <Text style={styles.equals}>=</Text>
        </View>
        <Text style={styles.resultText}>
          {result.toFixed(2)} {toData?.symbol}
        </Text>
        <Text style={styles.targetCode}>{toData?.name}</Text>
      </View>
      
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton} onPress={onShare}>
          <Share2 color={COLORS.primary} size={20} />
          <Text style={styles.actionLabel}>Share Result</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginVertical: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.md,
  },
  content: {
    alignItems: 'center',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  fromText: {
    fontSize: 16,
    color: COLORS.textLight,
  },
  equals: {
    fontSize: 16,
    color: COLORS.textLight,
    marginLeft: SPACING.sm,
  },
  resultText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  targetCode: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  actionLabel: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});

export default ResultCard;
