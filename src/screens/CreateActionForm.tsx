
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

import {actionService} from '../services/actionService';
import type {Action} from '../models/Action';

const TEAL = '#008F83';
const WHITE = '#FFFFFF';
const TEXT = '#263238';
const MUTED = '#7A858C';
const BORDER = '#DDE3E6';

// --------------------------------------------------
// DROPDOWN FIELD
// --------------------------------------------------

type DropdownProps = {
  label: string;
  value: string;
  options: string[];
  placeholder?: string;
  required?: boolean;
  onSelect: (value: string) => void;
};

const DropdownField = ({
  label,
  value,
  options,
  placeholder = 'Select',
  required = false,
  onSelect,
}: DropdownProps) => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>
        {label}
        {required ? <Text style={styles.requiredMark}> *</Text> : null}
      </Text>

      <TouchableOpacity
        style={styles.dropdown}
        activeOpacity={0.7}
        onPress={() => setVisible(true)}>
        <Text style={value ? styles.inputText : styles.placeholder}>
          {value || placeholder}
        </Text>

        <ChevronDown size={19} color={MUTED} />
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

// --------------------------------------------------
// INPUT FIELD
// --------------------------------------------------

type InputProps = {
  label: string;
  value: string;
  onChangeText?: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  multiline?: boolean;
  maxLength?: number;
  rightIcon?: 'calendar' | 'clear';
  onClear?: () => void;
  showCounter?: boolean;
};

const InputField = ({
  label,
  value,
  onChangeText,
  placeholder,
  required,
  multiline,
  maxLength,
  rightIcon,
  onClear,
  showCounter,
}: InputProps) => {
  const Icon = rightIcon === 'calendar' ? CalendarDays : XCircle;

  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>
        {label}
        {required ? <Text style={styles.requiredMark}> *</Text> : null}
      </Text>

      <View
        style={[
          styles.inputShell,
          multiline && styles.multilineShell,
          !onChangeText && styles.readOnlyInput,
        ]}>
        <TextInput
          style={[styles.input, multiline && styles.multilineInput]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
          placeholderTextColor="#A5ADB2"
          editable={!!onChangeText}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          maxLength={maxLength}
        />

        {rightIcon === 'calendar' && (
          <View style={styles.trailingIcon}>
            <Icon size={23} color={TEXT} strokeWidth={1.8} />
          </View>
        )}

        {rightIcon === 'clear' && !!value && (
          <TouchableOpacity
            style={styles.trailingIcon}
            onPress={onClear}>
            <Icon size={23} color={TEAL} strokeWidth={1.8} />
          </TouchableOpacity>
        )}
      </View>

      {showCounter && (
        <Text style={styles.counter}>
          {value.length}/{maxLength ?? 0}
        </Text>
      )}
    </View>
  );
};

// --------------------------------------------------
// CREATE ACTION FORM
// --------------------------------------------------

const CreateActionForm = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const projectId = route.params?.projectId;
  const projectName = route.params?.projectName || '';

  const today = new Date().toISOString().slice(0, 10);

  // Form states
  const [title, setTitle] = useState('');
  const [projectArea, setProjectArea] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Open');
  const [relevantDecision, setRelevantDecision] = useState('');
  const [dateRaised, setDateRaised] = useState(today);
  const [raisedBy, setRaisedBy] = useState('System Account');
  const [owner, setOwner] = useState('');
  const [expectedCompletionDate, setExpectedCompletionDate] =
    useState('');
  const [comments, setComments] = useState('');
  const [newRequestId, setNewRequestId] = useState('');

  // Dropdown options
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
    'Completed',
    'Closed',
  ];

  // Temporary local options until the complete lookup lists are confirmed.
  const decisionOptions = [
    'Not Applicable',
    'Pending Decision',
    'Approved',
    'Rejected',
  ];

  const deliverableOptions = [
    'Design',
    'Development',
    'Testing',
    'Documentation',
    'Deployment',
  ];

  // Affected Deliverables multi-select
  const [deliverablesVisible, setDeliverablesVisible] = useState(false);
  const [selectedDeliverables, setSelectedDeliverables] = useState<
    string[]
  >([]);

  const toggleDeliverable = (item: string) => {
    setSelectedDeliverables(previous =>
      previous.includes(item)
        ? previous.filter(value => value !== item)
        : [...previous, item],
    );
  };

  // --------------------------------------------------
  // SAVE ACTION
  // --------------------------------------------------

  const handleSave = () => {
    if (!projectId) {
      Alert.alert(
        'Project Missing',
        'Please open this form from Project Details.',
      );
      return;
    }

    if (!title.trim() || !projectArea || !status) {
      Alert.alert(
        'Required Fields',
        'Please enter Title, Project Area and Status.',
      );
      return;
    }

    const action: Action = {
      projectId: String(projectId),
      projectName,
      title: title.trim(),
      projectArea,
      description: description.trim(),
      affectedDeliverables: selectedDeliverables.join(', '),
      status,
      relevantDecision,
      dateRaised,
      raisedBy,
      owner: owner.trim(),
      expectedCompletionDate,
      comments: comments.trim(),
      newRequestId: newRequestId.trim(),
    };

    try {
      actionService.addAction(action);

      Alert.alert(
        'Success',
        'Action has been saved successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    } catch (error) {
      console.error('Save Action Error:', error);

      Alert.alert(
        'Error',
        'Unable to save Action. Please try again.',
      );
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
    <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <ArrowLeft size={23} color={WHITE} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Action Detail</Text>

          <View style={styles.backButton} />
        </View>

        {/* FORM */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">

          <View style={styles.card}>

            {/* PROJECT NAME */}
            <InputField
              label="Project Name"
              value={projectName}
            />

            {/* TITLE */}
            <InputField
              label="Title"
              value={title}
              onChangeText={setTitle}
              required
            />

            {/* PROJECT AREA */}
            <DropdownField
              label="Project Area"
              value={projectArea}
              options={projectAreas}
              required
              onSelect={setProjectArea}
            />

            {/* DESCRIPTION */}
            <InputField
              label="Description"
              value={description}
              onChangeText={setDescription}
              multiline
              maxLength={1500}
              showCounter
            />

            {/* AFFECTED DELIVERABLES */}
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Affected Deliverables</Text>

              <TouchableOpacity
                style={styles.dropdown}
                activeOpacity={0.7}
                onPress={() => setDeliverablesVisible(true)}>
                <Text
                  style={
                    selectedDeliverables.length
                      ? styles.inputText
                      : styles.placeholder
                  }
                  numberOfLines={1}>
                  {selectedDeliverables.length
                    ? selectedDeliverables.join(', ')
                    : 'Select affected deliverables'}
                </Text>

                <ChevronDown size={19} color={MUTED} />
              </TouchableOpacity>
            </View>

            {/* STATUS */}
            <DropdownField
              label="Status"
              value={status}
              options={statusOptions}
              required
              onSelect={setStatus}
            />

            {/* RELEVANT DECISION */}
            <DropdownField
              label="Relevant Decision"
              value={relevantDecision}
              options={decisionOptions}
              onSelect={setRelevantDecision}
            />

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>
              Additional Information
            </Text>

            {/* DATE RAISED */}
            <InputField
              label="Date Raised"
              value={dateRaised}
              onChangeText={setDateRaised}
              rightIcon="calendar"
            />

            {/* RAISED BY */}
            <InputField
              label="Raised By"
              value={raisedBy}
              onChangeText={setRaisedBy}
            />

            {/* OWNER */}
            <InputField
              label="Owner"
              value={owner}
              onChangeText={setOwner}
              rightIcon="clear"
              onClear={() => setOwner('')}
            />

            {/* EXPECTED COMPLETION DATE */}
            <InputField
              label="Expected Completion Date"
              value={expectedCompletionDate}
              onChangeText={setExpectedCompletionDate}
              rightIcon="calendar"
            />

            {/* COMMENTS */}
            <InputField
              label="Comments"
              value={comments}
              onChangeText={setComments}
              multiline
            />

            {/* NEW REQUEST */}
            <InputField
              label="New Request"
              value={newRequestId}
              onChangeText={setNewRequestId}
            />
          </View>

          {/* BUTTONS */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => navigation.goBack()}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save Action</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* AFFECTED DELIVERABLES MODAL */}
        <Modal
          visible={deliverablesVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setDeliverablesVisible(false)}>

          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>
                Affected Deliverables
              </Text>

              <FlatList
                data={deliverableOptions}
                keyExtractor={item => item}
                renderItem={({item}) => {
                  const selected = selectedDeliverables.includes(item);

                  return (
                    <TouchableOpacity
                      style={styles.option}
                      onPress={() => toggleDeliverable(item)}>
                      <Text style={styles.optionText}>
                        {selected ? '☑' : '□'} {item}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />

              <TouchableOpacity
                style={styles.modalDoneButton}
                onPress={() => setDeliverablesVisible(false)}>
                <Text style={styles.saveButtonText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreateActionForm;

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFA',
  },

  // Header
 header: {
  height: 190,
  backgroundColor: '#009F91',
  flexDirection: 'row',
  alignItems: 'flex-start',
  paddingHorizontal: 22,
  paddingTop: 20,
  borderBottomLeftRadius: 75,
},

  backButton: {
    width: 44,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

 headerTitle: {
  flex: 1,
  color: '#FFFFFF',
  fontSize: 23,
  fontWeight: '600',
  textAlign: 'center',
  marginTop: 8,
},

  // Scroll view overlaps header
 scrollView: {
  flex: 1,
  marginTop: -105,
},

 scrollContent: {
  paddingHorizontal: 14,
  paddingBottom: 30,
},

  // White form card
card: {
  backgroundColor: '#FFFFFF',
  borderRadius: 24,
  paddingHorizontal: 16,
  paddingTop: 22,
  paddingBottom: 24,
  elevation: 5,
  shadowColor: '#000000',
  shadowOpacity: 0.12,
  shadowRadius: 8,
  shadowOffset: {width: 0, height: 3},

  },

  sectionTitle: {
    color: TEAL,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 17,
    marginTop: 5,
  },

  // Fields
  fieldContainer: {
    marginBottom: 15,
  },

 label: {
  color: '#649DBD',
  fontSize: 17,
  fontWeight: '400',
  marginBottom: 8,
},

  requiredMark: {
    color: '#E15B52',
    fontWeight: '600',
  },

 inputShell: {
  minHeight: 54,
  borderWidth: 1.5,
  borderColor: '#C8CDD2',
  borderRadius: 9,
  backgroundColor: '#FFFFFF',
  flexDirection: 'row',
  alignItems: 'center',
},

 input: {
  flex: 1,
  minHeight: 52,
  paddingHorizontal: 12,
  paddingVertical: 9,
  color: '#111111',
  fontSize: 18,
},

  readOnlyInput: {
    backgroundColor: '#E9ECEF',
  },

  multilineShell: {
    minHeight: 66,
    alignItems: 'stretch',
  },

  multilineInput: {
    minHeight: 64,
    paddingTop: 7,
    paddingBottom: 7,
  },

  trailingIcon: {
    width: 42,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  inputText: {
    color: '#111111',
    fontSize: 16,
  },

  placeholder: {
    color: '#A5ADB2',
    fontSize: 16,
  },

  counter: {
    textAlign: 'right',
    color: MUTED,
    fontSize: 12,
    marginTop: 4,
  },

  // Dropdown
dropdown: {
  minHeight: 54,
  borderWidth: 1.5,
  borderColor: '#C8CDD2',
  borderRadius: 9,
  paddingHorizontal: 14,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  backgroundColor: '#FFFFFF',
},

  // Modal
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
    fontSize: 17,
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

  modalDoneButton: {
    backgroundColor: TEAL,
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },

  divider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 20,
  },

  // Action buttons
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 18,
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
    marginBottom: 20,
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
