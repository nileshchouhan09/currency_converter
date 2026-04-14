import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView, 
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeftRight, TrendingUp } from 'lucide-react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../utils/theme';
import { useCurrencyConverter } from '../hooks/useCurrencyConverter';
import CurrencyInput from '../components/CurrencyInput';
import CurrencyDropdown from '../components/CurrencyDropdown';
import ResultCard from '../components/ResultCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorState from '../components/ErrorState';
import HistoryCard from '../components/HistoryCard';
import { SUPPORTED_CURRENCIES } from '../utils/currencies';

const HomeScreen = () => {
  const {
    amount,
    setAmount,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    loading,
    error,
    result,
    history,
    convert,
    swap,
    clearHistory,
    retry
  } = useCurrencyConverter();

  const fromData = SUPPORTED_CURRENCIES.find(c => c.code === fromCurrency);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#0F0C29', '#302B63', '#24243E']}
        style={styles.headerBackground}
      >
        <SafeAreaView>
          <View style={styles.header}>
            <View>
              <Text style={styles.headerTitle}>Currency Converter</Text>
              <Text style={styles.headerSubtitle}>Live exchange rates</Text>
            </View>
            <TrendingUp color={COLORS.white} size={28} />
          </View>
        </SafeAreaView>
      </LinearGradient>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView 
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl refreshing={false} onRefresh={retry} tintColor={COLORS.primary} />
          }
        >
          <View style={styles.card}>
            <CurrencyInput
              label="Amount to Convert"
              value={amount}
              onChangeText={setAmount}
              symbol={fromData?.symbol || ''}
            />

            <View style={styles.dropdownRow}>
              <CurrencyDropdown
                label="From"
                selectedCurrency={fromCurrency}
                onSelect={setFromCurrency}
              />
              
              <TouchableOpacity style={styles.swapButton} onPress={swap} activeOpacity={0.7}>
                <ArrowLeftRight color={COLORS.primary} size={20} />
              </TouchableOpacity>

              <CurrencyDropdown
                label="To"
                selectedCurrency={toCurrency}
                onSelect={setToCurrency}
              />
            </View>

            <TouchableOpacity 
              style={[styles.convertButton, loading && styles.disabledButton]} 
              onPress={convert}
              disabled={loading}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={COLORS.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradientButton}
              >
                <Text style={styles.convertButtonText}>
                  {loading ? 'Converting...' : 'Convert Now'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {loading && <LoadingSpinner />}
          {error && <ErrorState message={error} onRetry={retry} />}
          
          {result && !loading && !error && (
            <ResultCard
              amount={amount}
              from={fromCurrency}
              to={toCurrency}
              result={result}
            />
          )}

          <HistoryCard history={history} onClear={clearHistory} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  headerBackground: {
    paddingBottom: SPACING.xl,
    borderBottomLeftRadius: BORDER_RADIUS.xl,
    borderBottomRightRadius: BORDER_RADIUS.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 2,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    marginTop: -SPACING.xl,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  swapButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0E6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.md, // align with dropdown inputs
  },
  convertButton: {
    marginTop: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
  },
  disabledButton: {
    opacity: 0.7,
  },
  gradientButton: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  convertButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
