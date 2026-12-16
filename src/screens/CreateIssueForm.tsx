
import React, {useState} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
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

import {issueService} from '../services/issueService';
import type {Issue} from '../models/Issue';

const TEAL = '#008F83';
const WHITE = '#FFFFFF';
const BACKGROUND = '#F5F7F8';
const TEXT = '#263238';
const MUTED = '#7A858C';
const BORDER = '#C5CCD3';
const LABEL_BLUE = '#5B9BC4';
const ICON_COLOR = '#55B8AA';

// Dropdown Props
type DropdownProps = {
  label: string;
  value: string;
  options: string[];
  required?: boolean;
  onSelect: (value: string) => void;
};

// Dropdown Component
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

        <ChevronDown
          size={23}
          color={MUTED}
          strokeWidth={1.8}
        />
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

// Input Props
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

// Input Component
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
          placeholder={
            placeholder || `Enter ${label.toLowerCase()}`
          }
          placeholderTextColor="#A5ADB2"
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
        />

        {rightIcon === 'calendar' && (
          <View style={styles.trailingIcon}>
            <CalendarDays
              size={24}
              color={TEXT}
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

// Main Screen
const CreateIssueForm = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const projectId = route.params?.projectId;
  const projectName = route.params?.projectName || '';

  const today = new Date().toISOString().slice(0, 10);

  // Form States
  const [title, setTitle] = useState('');
  const [projectArea, setProjectArea] = useState('');
  const [description, setDescription] = useState('');
  const [affectedDeliverables, setAffectedDeliverables] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [owner, setOwner] = useState('');
  const [status, setStatus] = useState('Open');
  const [priority, setPriority] = useState('Medium');
  const [dateRaised, setDateRaised] = useState(today);
  const [dueDate, setDueDate] = useState('');
  const [impactDescription, setImpactDescription] = useState('');
  const [resolutionActionPlan, setResolutionActionPlan] = useState('');
  const [relatedRisk, setRelatedRisk] = useState('');
  const [closingDate, setClosingDate] = useState('');
  const [remarks, setRemarks] = useState('');

  // Dropdown Options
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

  const statusOptions = [
    'Open',
    'In Progress',
    'Resolved',
    'Closed',
  ];

  const priorityOptions = [
    'Low',
    'Medium',
    'High',
    'Critical',
  ];

  // Save Issue
  const handleSave = () => {
    if (!projectId) {
      Alert.alert(
        'Project Missing',
        'Please open this form from Project Details.',
      );
      return;
    }

    if (
      !title.trim() ||
      !projectArea ||
      !description.trim() ||
      !assignedTo.trim() ||
      !owner.trim() ||
      !status
    ) {
      Alert.alert(
        'Required Fields',
        'Please fill all mandatory fields.',
      );
      return;
    }

    const issue: Issue = {
      projectId: String(projectId),
      projectName,
      title: title.trim(),
      projectArea,
      description: description.trim(),
      affectedDeliverables: affectedDeliverables.trim(),
      assignedTo: assignedTo.trim(),
      owner: owner.trim(),
      status,
      priority,
      dateRaised: dateRaised.trim(),
      dueDate: dueDate.trim(),
      impactDescription: impactDescription.trim(),
      resolutionActionPlan: resolutionActionPlan.trim(),
      relatedRisk: relatedRisk.trim(),
      closingDate: closingDate.trim(),
      remarks: remarks.trim(),
    };

    try {
      issueService.addIssue(issue);

      Alert.alert(
        'Success',
        'Issue has been saved successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    } catch (error) {
      console.error('Save Issue Error:', error);

      Alert.alert(
        'Error',
        'Unable to save issue. Please try again.',
      );
    }
  };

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

        {/* Header - Same as Project Details */}
        <View style={styles.header}>

          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.goBack()}>

            <ArrowLeft
              size={23}
              color={WHITE}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Issue Detail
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

            {/* Issue Details */}
            {/* <Text style={styles.sectionTitle}>
              Issue Details
            </Text> */}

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
              required
            />

            <InputField
              label="Affected Deliverables"
              value={affectedDeliverables}
              onChangeText={setAffectedDeliverables}
            />

            <InputField
              label="Assigned To"
              value={assignedTo}
              onChangeText={setAssignedTo}
              required
              rightIcon="clear"
              onClear={() => setAssignedTo('')}
            />

            <InputField
              label="Owner"
              value={owner}
              onChangeText={setOwner}
              required
              rightIcon="clear"
              onClear={() => setOwner('')}
            />

            <DropdownField
              label="Status"
              value={status}
              options={statusOptions}
              required
              onSelect={setStatus}
            />

            <DropdownField
              label="Priority"
              value={priority}
              options={priorityOptions}
              onSelect={setPriority}
            />

            {/* Dates and Impact */}
            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>
              Dates and Impact
            </Text>

            <InputField
              label="Date Raised"
              value={dateRaised}
              onChangeText={setDateRaised}
              placeholder="YYYY-MM-DD"
              rightIcon="calendar"
            />

            <InputField
              label="Due Date"
              value={dueDate}
              onChangeText={setDueDate}
              placeholder="YYYY-MM-DD"
              rightIcon="calendar"
            />

            <InputField
              label="Impact Description"
              value={impactDescription}
              onChangeText={setImpactDescription}
              multiline
            />

            {/* Resolution Information */}
            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>
              Resolution Information
            </Text>

            <InputField
              label="Resolution / Action Plan"
              value={resolutionActionPlan}
              onChangeText={setResolutionActionPlan}
              multiline
            />

            <InputField
              label="Related Risk"
              value={relatedRisk}
              onChangeText={setRelatedRisk}
            />

            <InputField
              label="Closing Date"
              value={closingDate}
              onChangeText={setClosingDate}
              placeholder="YYYY-MM-DD"
              rightIcon="calendar"
            />

            <InputField
              label="Remarks"
              value={remarks}
              onChangeText={setRemarks}
              multiline
            />

            {/* Action Buttons */}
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
                  Save Issue
                </Text>
              </TouchableOpacity>

            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreateIssueForm;

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },

  keyboardContainer: {
    flex: 1,
  },

  // Header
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
    color: WHITE,
    fontSize: 23,
    fontWeight: '600',
    marginTop: 8,
  },

  // ScrollView - Overlapping Header
  scrollView: {
    flex: 1,
    marginTop: -60,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 25,
  },

  // Main Card
  mainCard: {
    width: '100%',
    backgroundColor: WHITE,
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

  // Section Titles
  sectionTitle: {
    color: TEAL,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 17,
    marginTop: 5,
  },

  divider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 20,
  },

  // Form Fields
  fieldContainer: {
    marginBottom: 16,
  },

  label: {
    color: LABEL_BLUE,
    fontSize: 16,
    fontWeight: '400',
    marginBottom: 7,
  },

  requiredMark: {
    color: '#E15B52',
    fontWeight: '600',
  },

  inputShell: {
    minHeight: 48,
    borderWidth: 1.5,
    borderColor: BORDER,
    borderRadius: 9,
    backgroundColor: WHITE,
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
    fontWeight: '400',
    backgroundColor: 'transparent',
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
    borderColor: BORDER,
    borderRadius: 9,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: WHITE,
  },

  // Dropdown Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 25,
  },

  modalContent: {
    backgroundColor: WHITE,
    borderRadius: 14,
    maxHeight: '70%',
    padding: 16,
  },

  modalTitle: {
    color: TEAL,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },

  option: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF0F1',
  },

  optionText: {
    color: TEXT,
    fontSize: 16,
  },

  // Action Buttons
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
    fontWeight: '600',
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
    fontWeight: '700',
  },
});
