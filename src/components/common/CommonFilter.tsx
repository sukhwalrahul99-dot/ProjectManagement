
import React, {useEffect, useState} from 'react';

import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Pressable,
} from 'react-native';

import {
  ChevronDown,
  ChevronUp,
  Check,
} from 'lucide-react-native';

import COLORS from '../../theme/colors';


import styles from './CommonFilter.styles';

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterField {
  key: string;
  label: string;
  options: FilterOption[];
  placeholder?: string;
}

interface CommonFilterProps {
  visible: boolean;
  title?: string;
  fields: FilterField[];
  values: Record<string, string>;
  onClear: () => void;
  onCancel: () => void;
  onApply: (values: Record<string, string>) => void;
}

const CommonFilter: React.FC<CommonFilterProps> = ({
  visible,
  title = 'Filter',
  fields,
  values,
  onClear,
  onCancel,
  onApply,
}) => {
  const [selectedValues, setSelectedValues] =
    useState<Record<string, string>>(values || {});

  const [expandedField, setExpandedField] =
    useState<string | null>(null);

  useEffect(() => {
    if (visible) {
      setSelectedValues(values || {});
      setExpandedField(null);
    }
  }, [visible, values]);

  const handleSelect = (key: string, value: string) => {
    setSelectedValues(previous => ({
      ...previous,
      [key]: value,
    }));

    setExpandedField(null);
  };

  const handleClear = () => {
    const emptyValues: Record<string, string> = {};

    fields.forEach(field => {
      emptyValues[field.key] = '';
    });

    setSelectedValues(emptyValues);
    setExpandedField(null);
    onClear();
  };

  const handleApply = () => {
    onApply(selectedValues);
    setExpandedField(null);
  };

  const handleCancel = () => {
    setExpandedField(null);
    onCancel();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={handleCancel}>

      <Pressable
        style={styles.overlay}
        onPress={handleCancel}>

        <Pressable
          style={styles.container}
          onPress={event => event.stopPropagation()}>

          <Text style={styles.title}>
            {title}
          </Text>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled">

            {fields.map(field => {
              const isExpanded =
                expandedField === field.key;

              const selectedValue =
                selectedValues[field.key] || '';

              const selectedOption =
                field.options.find(
                  option => option.value === selectedValue,
                );

              return (
                <View
                  key={field.key}
                  style={styles.fieldContainer}>

                  <Text style={styles.label}>
                    {field.label}
                  </Text>

                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.dropdown}
                    onPress={() =>
                      setExpandedField(
                        isExpanded ? null : field.key,
                      )
                    }>

                    <Text
                      style={[
                        styles.dropdownText,
                        !selectedOption && styles.placeholder,
                      ]}>
                      {selectedOption?.label ||
                        field.placeholder ||
                        `Select ${field.label}`}
                    </Text>

                    {isExpanded ? (
                      <ChevronUp
                        size={22}
                        color={COLORS.textSecondary}
                      />
                    ) : (
                      <ChevronDown
                        size={22}
                        color={COLORS.textSecondary}
                      />
                    )}
                  </TouchableOpacity>

                  {isExpanded && (
                    <View style={styles.optionList}>
                      <ScrollView
                        nestedScrollEnabled
                        keyboardShouldPersistTaps="handled">

                        {field.options.map(option => {
                          const isSelected =
                            selectedValue === option.value;

                          return (
                            <TouchableOpacity
                              key={option.value}
                              activeOpacity={0.7}
                              style={styles.option}
                              onPress={() =>
                                handleSelect(
                                  field.key,
                                  option.value,
                                )
                              }>

                              <View
                                style={styles.optionRow}>

                                <Text style={styles.optionText}>
                                  {option.label}
                                </Text>

                                {isSelected && (
                                  <Check
                                    size={18}
                                    color={COLORS.primary}
                                  />
                                )}
                              </View>
                            </TouchableOpacity>
                          );
                        })}

                        {field.options.length === 0 && (
                          <View style={styles.option}>
                            <Text style={styles.placeholder}>
                              No options available
                            </Text>
                          </View>
                        )}
                      </ScrollView>
                    </View>
                  )}
                </View>
              );
            })}
          </ScrollView>

          <View style={styles.buttonRow}>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleClear}>
              <Text style={styles.actionText}>
                Clear
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleCancel}>
              <Text style={styles.actionText}>
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleApply}>
              <Text style={styles.actionText}>
                Apply
              </Text>
            </TouchableOpacity>

          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default CommonFilter;
