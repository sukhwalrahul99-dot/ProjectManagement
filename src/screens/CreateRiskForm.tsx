
import React, {useState} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Switch,
  Modal,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';

import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation, useRoute} from '@react-navigation/native';

import {
  ArrowLeft,
  ChevronDown,
  CalendarDays,
  XCircle,
} from 'lucide-react-native';

import {riskService} from '../services/riskService';
import type {Risk} from '../models/Risk';

import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

const TEAL = COLORS.primary;
const ICON_COLOR = '#55B8AA';
const WHITE = COLORS.white;

type DropdownProps = {
  label: string;
  value: string;
  options: string[];
  required?: boolean;
  onSelect: (value: string) => void;
};

const DropdownField = ({
  label,
  value,
  options,
  required = false,
  onSelect,
}: DropdownProps) => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.requiredMark}> *</Text>}
      </Text>

      <TouchableOpacity
        style={styles.dropdown}
        activeOpacity={0.7}
        onPress={() => setVisible(true)}>
        <Text style={value ? styles.inputText : styles.placeholder}>
          {value || 'Select'}
        </Text>

        <ChevronDown size={23} color="#777777" />
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setVisible(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{label}</Text>

            <FlatList
              data={options}
              keyExtractor={item => item}
              keyboardShouldPersistTaps="handled"
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => {
                    onSelect(item);
                    setVisible(false);
                  }}>
                  <Text style={styles.optionText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

type InputFieldProps = {
  label: string;
  value: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
  required?: boolean;
  readOnly?: boolean;
  rightIcon?: 'calendar' | 'clear';
  onClear?: () => void;
};

const InputField = ({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  required = false,
  readOnly = false,
  rightIcon,
  onClear,
}: InputFieldProps) => {
  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.requiredMark}> *</Text>}
      </Text>

      <View
        style={[
          styles.inputShell,
          multiline && styles.multilineShell,
          readOnly && styles.readOnlyInput,
        ]}>
        <TextInput
          style={[
            styles.input,
            multiline && styles.multilineInput,
          ]}
          value={value}
          onChangeText={onChangeText}
          editable={!readOnly && !!onChangeText}
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
          placeholderTextColor="#A5ADB2"
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
        />

        {rightIcon === 'calendar' && (
          <View style={styles.trailingIcon}>
            <CalendarDays
              size={24}
              color="#333333"
              strokeWidth={1.8}
            />
          </View>
        )}

        {rightIcon === 'clear' && !!value && (
          <TouchableOpacity
            style={styles.trailingIcon}
            onPress={onClear}
            activeOpacity={0.7}>
            <XCircle
              size={25}
              color={ICON_COLOR}
              strokeWidth={1.8}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const CreateRiskForm = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const projectId = route.params?.projectId;
  const projectName = route.params?.projectName || '';

  const today = new Date().toISOString().slice(0, 10);

  const [title, setTitle] = useState('');
  const [projectArea, setProjectArea] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Active');
  const [affectedDeliverables, setAffectedDeliverables] = useState('');
  const [dateRaised, setDateRaised] = useState(today);
  const [owner, setOwner] = useState('');
  const [impactDescription, setImpactDescription] = useState('');
  const [assignedTo, setAssignedTo] = useState('');

  const [likelihoodRating, setLikelihoodRating] = useState('');
  const [impactRating, setImpactRating] = useState('');

  const [closingDate, setClosingDate] = useState('');
  const [relevantIssue, setRelevantIssue] = useState('');

  const [topManagementAttention, setTopManagementAttention] =
    useState(false);

  const [mitigationPlan, setMitigationPlan] = useState('');
  const [remarks, setRemarks] = useState('');

  const projectAreas = [
    'Scope',
    'Time',
    'Cost',
    'Quality',
    'Resources',
    'Technology',
    'Communication',
    'Procurement',
  ];

  const likelihoodOptions = [
    'Very Unlikely',
    'Unlikely',
    'Possible',
    'Likely',
    'Very Likely',
  ];

  const impactOptions = [
    'Negligible',
    'Minor',
    'Moderate',
    'Major',
    'Severe',
  ];

  const getRiskRating = (): string => {
    const likelihoodValues: Record<string, number> = {
      'Very Unlikely': 1,
      Unlikely: 2,
      Possible: 3,
      Likely: 4,
      'Very Likely': 5,
    };

    const impactValues: Record<string, number> = {
      Negligible: 1,
      Minor: 2,
      Moderate: 3,
      Major: 4,
      Severe: 5,
    };

    const likelihood = likelihoodValues[likelihoodRating];
    const impact = impactValues[impactRating];

    if (!likelihood || !impact) {
      return '';
    }

    const score = likelihood * impact;

    if (score >= 20) {
      return 'Critical';
    }

    if (score >= 12) {
      return 'High';
    }

    if (score >= 6) {
      return 'Medium';
    }

    return 'Low';
  };

  const handleSave = () => {
    if (!projectId) {
      Alert.alert(
        'Project Missing',
        'Unable to identify the project. Please open this form from Project Details.',
      );
      return;
    }

    if (
      !title.trim() ||
      !projectArea ||
      !status ||
      !dateRaised.trim() ||
      !owner.trim() ||
      !assignedTo.trim() ||
      !likelihoodRating ||
      !impactRating
    ) {
      Alert.alert(
        'Required Fields',
        'Please fill all mandatory fields.',
      );
      return;
    }

    const risk: Risk = {
      projectId: String(projectId),
      projectName,
      title: title.trim(),
      projectArea,
      description: description.trim(),
      status,
      affectedDeliverables: affectedDeliverables.trim(),
      dateRaised: dateRaised.trim(),
      owner: owner.trim(),
      impactDescription: impactDescription.trim(),
      assignedTo: assignedTo.trim(),
      likelihoodRating,
      impactRating,
      riskRating: getRiskRating(),
      closingDate: closingDate.trim(),
      relevantIssue: relevantIssue.trim(),
      topManagementAttention,
      mitigationPlan: mitigationPlan.trim(),
      remarks: remarks.trim(),
    };

    try {
      riskService.addRisk(risk);

      Alert.alert(
        'Success',
        'Risk has been saved successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    } catch (error) {
      console.error('Save Risk Error:', error);

      Alert.alert(
        'Error',
        'Unable to save risk. Please try again.',
      );
    }
  };

  const riskRating = getRiskRating();

  const ratingColor =
    riskRating === 'Critical'
      ? '#C62828'
      : riskRating === 'High'
        ? '#E65100'
        : riskRating === 'Medium'
          ? '#D69E00'
          : riskRating === 'Low'
            ? '#008000'
            : '#A5ADB2';

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top']}>
      <StatusBar
        barStyle="light-content"
       
      />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

        {/* Header - same layout as Project Details */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.goBack()}>
            <ArrowLeft color={WHITE} size={23} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Risk Detail
          </Text>

          <View style={styles.headerButton} />
        </View>

        {/* Overlapping ScrollView */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">

          {/* Main White Card */}
          <View style={styles.mainCard}>

            <InputField
              label="Project Name"
              value={projectName}
              readOnly
            />

            <InputField
              label="Title"
              value={title}
              onChangeText={setTitle}
              required
            />

            <DropdownField
              label="Project Area"
              value={projectArea}
              options={projectAreas}
              required
              onSelect={setProjectArea}
            />

            <InputField
              label="Description"
              value={description}
              onChangeText={setDescription}
              multiline
            />

            <DropdownField
              label="Status"
              value={status}
              options={['Active', 'Mitigated', 'Closed']}
              required
              onSelect={setStatus}
            />

            <DropdownField
              label="Affected Deliverables"
              value={affectedDeliverables}
              options={[
                'All Deliverables',
                'pd 1',
                'pd 2',
                'pd 3',
              ]}
              onSelect={setAffectedDeliverables}
            />

            <InputField
              label="Date Raised"
              value={dateRaised}
              onChangeText={setDateRaised}
              placeholder="YYYY-MM-DD"
              required
              rightIcon="calendar"
            />

            <InputField
              label="Owner"
              value={owner}
              onChangeText={setOwner}
              required
              rightIcon="clear"
              onClear={() => setOwner('')}
            />

            <InputField
              label="Impact Description"
              value={impactDescription}
              onChangeText={setImpactDescription}
              multiline
            />

            <InputField
              label="Assigned To"
              value={assignedTo}
              onChangeText={setAssignedTo}
              required
              rightIcon="clear"
              onClear={() => setAssignedTo('')}
            />

            <DropdownField
              label="Likelihood Rating"
              value={likelihoodRating}
              options={likelihoodOptions}
              required
              onSelect={setLikelihoodRating}
            />

            <DropdownField
              label="Impact Rating"
              value={impactRating}
              options={impactOptions}
              required
              onSelect={setImpactRating}
            />

            <View style={styles.fieldContainer}>
              <Text style={styles.label}>
                Risk Rating
              </Text>

              <View
                style={[
                  styles.ratingBadge,
                  {backgroundColor: ratingColor},
                ]}>
                <Text style={styles.ratingText}>
                  {riskRating || 'Not calculated'}
                </Text>
              </View>
            </View>

            <InputField
              label="Closing Date"
              value={closingDate}
              onChangeText={setClosingDate}
              placeholder="YYYY-MM-DD"
              rightIcon="calendar"
            />

            <InputField
              label="Relevant Issue"
              value={relevantIssue}
              onChangeText={setRelevantIssue}
            />

            <View style={styles.switchRow}>
              <View style={styles.switchTextContainer}>
                <Text style={styles.label}>
                  Need Top Management Attention?
                </Text>

                <Text style={styles.helperText}>
                  Enable if management intervention is required.
                </Text>
              </View>

              <Switch
                value={topManagementAttention}
                onValueChange={setTopManagementAttention}
                trackColor={{
                  false: '#D0D0D0',
                  true: TEAL,
                }}
                thumbColor={WHITE}
              />
            </View>

            <InputField
              label="Mitigation Plan"
              value={mitigationPlan}
              onChangeText={setMitigationPlan}
              multiline
            />

            <InputField
              label="Remarks"
              value={remarks}
              onChangeText={setRemarks}
              multiline
            />

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => navigation.goBack()}>
                <Text style={styles.cancelButtonText}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}>
                <Text style={styles.saveButtonText}>
                  Save Risk
                </Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreateRiskForm;

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  keyboardContainer: {
    flex: 1,
  },

  // Header - reused from Project Details
  header: {
    height: 145,
    backgroundColor: TEAL,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 14,
    borderBottomLeftRadius: 55,
  },

  headerButton: {
    width: 45,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    color: WHITE,
    fontSize: TYPOGRAPHY.fontSize.heading,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    marginTop: SPACING.sm,
  },

  // Overlapping ScrollView - reused from Project Details
  scrollView: {
    flex: 1,
    marginTop: -60,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 25,
  },

  // Main Card - reused from Project Details
  mainCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 20,
    elevation: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  // Form fields
  fieldContainer: {
    marginBottom: 16,
  },

  label: {
    color: '#5B9BC4',
    fontSize: 16,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    marginBottom: 7,
  },

  requiredMark: {
    color: '#E15B52',
    fontWeight: '600',
  },

  inputShell: {
    minHeight: 48,
    borderWidth: 1.5,
    borderColor: '#C5CCD3',
    borderRadius: 9,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },

  readOnlyInput: {
    backgroundColor: '#E9ECEF',
  },

  input: {
    flex: 1,
    minHeight: 46,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#111111',
    fontSize: 17,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
  },

  multilineShell: {
    minHeight: 95,
    alignItems: 'stretch',
  },

  multilineInput: {
    minHeight: 90,
    paddingTop: 9,
    paddingBottom: 9,
  },

  trailingIcon: {
    width: 44,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },

  inputText: {
    color: '#111111',
    fontSize: 17,
  },

  placeholder: {
    color: '#A5ADB2',
    fontSize: 17,
  },

  // Dropdown
  dropdown: {
    minHeight: 48,
    borderWidth: 1.5,
    borderColor: '#C5CCD3',
    borderRadius: 9,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
  },

  // Dropdown modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 25,
  },

  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    maxHeight: '70%',
    padding: 16,
  },

  modalTitle: {
    color: TEAL,
    fontSize: 18,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    marginBottom: 12,
  },

  option: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF0F1',
  },

  optionText: {
    color: COLORS.textPrimary,
    fontSize: 16,
  },

  // Risk rating
  ratingBadge: {
    alignSelf: 'flex-start',
    minWidth: 115,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 7,
    alignItems: 'center',
  },

  ratingText: {
    color: WHITE,
    fontWeight: '700',
    fontSize: 14,
  },

  // Top management switch
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
    gap: 10,
  },

  switchTextContainer: {
    flex: 1,
  },

  helperText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.label,
    marginTop: 3,
  },

  // Action buttons
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },

  cancelButton: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: TEAL,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: WHITE,
  },

  cancelButtonText: {
    color: TEAL,
    fontSize: 15,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },

  saveButton: {
    flex: 1,
    height: 50,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: TEAL,
  },

  saveButtonText: {
    color: WHITE,
    fontSize: 15,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },
});
