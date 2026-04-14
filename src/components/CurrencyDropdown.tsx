import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, StyleSheet, SafeAreaView, TextInput } from 'react-native';
import { ChevronDown, Search, X } from 'lucide-react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../utils/theme';
import { SUPPORTED_CURRENCIES } from '../utils/currencies';
import { Currency } from '../types';

interface CurrencyDropdownProps {
  label: string;
  selectedCurrency: Currency;
  onSelect: (currency: Currency) => void;
}

const CurrencyDropdown: React.FC<CurrencyDropdownProps> = ({ label, selectedCurrency, onSelect }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState('');

  const selectedData = SUPPORTED_CURRENCIES.find(c => c.code === selectedCurrency);

  const filteredCurrencies = SUPPORTED_CURRENCIES.filter(
    c => c.code.toLowerCase().includes(search.toLowerCase()) || 
         c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (code: Currency) => {
    onSelect(code);
    setModalVisible(false);
    setSearch('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity 
        style={styles.dropdown} 
        onPress={() => setModalVisible(true)}
        activeOpacity={0.7}
      >
        <View style={styles.selectedContent}>
          <Text style={styles.flag}>{selectedData?.flag}</Text>
          <View>
            <Text style={styles.code}>{selectedData?.code}</Text>
            <Text style={styles.name} numberOfLines={1}>{selectedData?.name}</Text>
          </View>
        </View>
        <ChevronDown color={COLORS.textLight} size={20} />
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent={false}>
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Currency</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)} p-2>
              <X color={COLORS.text} size={24} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.searchContainer}>
            <Search color={COLORS.textLight} size={20} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search currency..."
              value={search}
              onChangeText={setSearch}
              autoFocus
            />
          </View>

          <FlatList
            data={filteredCurrencies}
            keyExtractor={item => item.code}
            renderItem={({ item }) => (
              <TouchableOpacity 
                style={[
                  styles.currencyItem,
                  selectedCurrency === item.code && styles.selectedItem
                ]} 
                onPress={() => handleSelect(item.code as Currency)}
              >
                <Text style={styles.itemFlag}>{item.flag}</Text>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemCode}>{item.code}</Text>
                  <Text style={styles.itemName}>{item.name}</Text>
                </View>
                {selectedCurrency === item.code && (
                  <View style={styles.selectedDot} />
                )}
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.listContent}
          />
        </SafeAreaView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textLight,
    marginBottom: SPACING.sm,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 64,
  },
  selectedContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  flag: {
    fontSize: 24,
    marginRight: SPACING.md,
  },
  code: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  name: {
    fontSize: 12,
    color: COLORS.textLight,
    maxWidth: 120,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: '#F5F5F5',
    margin: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  searchInput: {
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: 16,
    color: COLORS.text,
  },
  listContent: {
    paddingHorizontal: SPACING.md,
  },
  currencyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.xs,
  },
  selectedItem: {
    backgroundColor: '#F0E6FF',
  },
  itemFlag: {
    fontSize: 28,
    marginRight: SPACING.lg,
  },
  itemInfo: {
    flex: 1,
  },
  itemCode: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  itemName: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  selectedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
});

export default CurrencyDropdown;
