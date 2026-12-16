
import React, {useEffect, useState} from 'react';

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

import { Image } from 'react-native';
import backIcon from '../assets/back.png';

import DateTimePicker from '@react-native-community/datetimepicker';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation, useRoute} from '@react-navigation/native';

import {
  ArrowLeft,
  ChevronDown,
  CalendarDays,
} from 'lucide-react-native';

import {projectService} from '../services/projectService';
import {deliverableService} from '../services/deliverableService';
import type {Deliverable} from '../models/Deliverable';

const TEAL = '#008F83';
const WHITE = '#FFFFFF';
const BACKGROUND = '#F5F7F8';
const TEXT = '#263238';
const MUTED = '#7A858C';
const BORDER = '#C5CCD3';
const LABEL_BLUE = '#5B9BC4';

// Date Helpers
const formatDate = (value?: string): string => {
  if (!value) return '';

  if (/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
    return value;
  }

  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);

  if (match) {
    return `${match[3]}/${match[2]}/${match[1]}`;
  }

  return value;
};

const getToday = (): string => {
  const date = new Date();

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
};

const parseDisplayDate = (value: string): Date => {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  if (!match) {
    return new Date();
  }

  const day = Number(match[1]);
  const month = Number(match[2]) - 1;
  const year = Number(match[3]);

  const date = new Date(year, month, day);

  // Reject invalid dates such as 31/02/2026
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return new Date();
  }

  return date;
};

const formatDisplayDate = (date: Date): string => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
};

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

        <ChevronDown size={23} color={MUTED} strokeWidth={1.8} />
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
              keyExtractor={(item, index) => `${item}-${index}`}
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
  onChangeText?: (value: string) => void;
  onCalendarPress?: () => void;
  placeholder?: string;
  multiline?: boolean;
  required?: boolean;
  readOnly?: boolean;
  rightIcon?: 'calendar';
};

// Input Component
const InputField = ({
  label,
  value,
  onChangeText,
  onCalendarPress,
  placeholder,
  multiline = false,
  required = false,
  readOnly = false,
  rightIcon,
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
          <TouchableOpacity
            style={styles.trailingIcon}
            onPress={onCalendarPress}
            activeOpacity={0.7}>

            <CalendarDays size={24} color={TEXT} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

// Main Screen
const DeliverableDetailScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const projectId = route.params?.projectId;
  const deliverableId = route.params?.deliverableId;
  const routeProjectName = route.params?.projectName || '';

  const today = getToday();

  // Form States
  const [projectName, setProjectName] = useState(routeProjectName);
  const [title, setTitle] = useState('');
  const [startDate, setStartDate] = useState(today);
  const [description, setDescription] = useState('');
  const [finishDate, setFinishDate] = useState('');
  const [plannedSignOff, setPlannedSignOff] = useState('');
  const [actualSignOff, setActualSignOff] = useState('');
  const [owner, setOwner] = useState('');
  const [projectPhase, setProjectPhase] = useState('');
  const [status, setStatus] = useState('Submitted');

  const [loading, setLoading] = useState(false);

  // Date Picker States
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [activeDateField, setActiveDateField] = useState('');
  const [pickerDate, setPickerDate] = useState(new Date());

  const statusOptions = [
    'Sign-off',
    'Submitted',
    'Under Review',
    'Delayed',
    'Critical Delayed',
  ];

  // Open Calendar
  const openDatePicker = (field: string, value: string) => {
    setActiveDateField(field);
    setPickerDate(value ? parseDisplayDate(value) : new Date());
    setShowDatePicker(true);
  };

  // Handle Selected Date
  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);

    if (event.type === 'dismissed' || !selectedDate) {
      return;
    }

    const formattedDate = formatDisplayDate(selectedDate);

    switch (activeDateField) {
      case 'startDate':
        setStartDate(formattedDate);
        break;

      case 'finishDate':
        setFinishDate(formattedDate);
        break;

      case 'plannedSignOff':
        setPlannedSignOff(formattedDate);
        break;

      case 'actualSignOff':
        setActualSignOff(formattedDate);
        break;

      default:
        break;
    }
  };

  // Load Project and Existing Deliverable
  useEffect(() => {
    if (!projectId) {
      return;
    }

    try {
      const project = projectService.getProjectById(String(projectId));

      if (project) {
        setProjectName(project.name || routeProjectName);
        setOwner(project.owner || '');
        setProjectPhase(project.phase || '');
      }

      if (deliverableId) {
        const existing = deliverableService.getById(
          String(deliverableId),
        );

        if (existing) {
          setProjectName(existing.projectName || routeProjectName);
          setTitle(existing.title || '');
          setStartDate(formatDate(existing.startDate) || today);
          setDescription(existing.description || '');
          setFinishDate(formatDate(existing.finishDate));
          setPlannedSignOff(formatDate(existing.plannedSignOff));
          setActualSignOff(formatDate(existing.actualSignOff));
          setOwner(existing.owner || '');
          setProjectPhase(existing.projectPhase || '');
          setStatus(existing.status || 'Submitted');
        }
      }
    } catch (error) {
      console.error('Load Deliverable Error:', error);
      Alert.alert('Error', 'Unable to load project details.');
    }
  }, [projectId, deliverableId]);

  // Validate Date Format
  const isValidDateFormat = (value: string): boolean => {
    if (!value.trim()) return true;

    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
      return false;
    }

    const parsed = parseDisplayDate(value);

    return formatDisplayDate(parsed) === value;
  };

  // Save Deliverable
  const handleSave = () => {
    if (!projectId) {
      Alert.alert(
        'Project Missing',
        'Please open this screen from Project Details.',
      );
      return;
    }

    if (!title.trim() || !description.trim() || !owner.trim()) {
      Alert.alert(
        'Required Fields',
        'Please fill Title, Description and Owner.',
      );
      return;
    }

    const dates = [
      {label: 'Start Date', value: startDate},
      {label: 'Finish Date', value: finishDate},
      {label: 'Planned Sign-off', value: plannedSignOff},
      {label: 'Actual Sign-off', value: actualSignOff},
    ];

    for (const date of dates) {
      if (!isValidDateFormat(date.value)) {
        Alert.alert(
          'Invalid Date',
          `${date.label} must be in DD/MM/YYYY format.`,
        );
        return;
      }
    }

    const deliverable: Deliverable = {
      id: deliverableId
        ? String(deliverableId)
        : `DEL-${Date.now()}`,
      projectId: String(projectId),
      projectName,
      title: title.trim(),
      startDate: startDate.trim(),
      description: description.trim(),
      finishDate: finishDate.trim(),
      plannedSignOff: plannedSignOff.trim(),
      actualSignOff: actualSignOff.trim(),
      owner: owner.trim(),
      projectPhase: projectPhase.trim(),
      status,
    };

    try {
      setLoading(true);

      if (deliverableId) {
        deliverableService.updateDeliverable(deliverable);
      } else {
        deliverableService.addDeliverable(deliverable);
      }

      Alert.alert(
        'Success',
        deliverableId
          ? 'Deliverable updated successfully.'
          : 'Deliverable saved successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    } catch (error) {
      console.error('Save Deliverable Error:', error);

      Alert.alert(
        'Error',
        'Unable to save deliverable. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

        {/* Header */}
        <View style={styles.header}>
         <TouchableOpacity
  style={styles.headerButton}
  onPress={() => navigation.goBack()}
>
  <Image
    source={backIcon}
    style={styles.backIcon}
    resizeMode="contain"
  />
</TouchableOpacity>

          <Text style={styles.headerTitle}>
            Deliverable Detail
          </Text>

          <View style={styles.headerButton} />
        </View>

        {/* Form Scroll */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">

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

            <InputField
              label="Start Date"
              value={startDate}
              onChangeText={setStartDate}
              placeholder="DD/MM/YYYY"
              rightIcon="calendar"
              onCalendarPress={() =>
                openDatePicker('startDate', startDate)
              }
            />

            <InputField
              label="Description"
              value={description}
              onChangeText={setDescription}
              multiline
              required
            />

            <InputField
              label="Finish Date"
              value={finishDate}
              onChangeText={setFinishDate}
              placeholder="DD/MM/YYYY"
              rightIcon="calendar"
              onCalendarPress={() =>
                openDatePicker('finishDate', finishDate)
              }
            />

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>
              Sign-off Details
            </Text>

            <InputField
              label="Planned Sign-off"
              value={plannedSignOff}
              onChangeText={setPlannedSignOff}
              placeholder="DD/MM/YYYY"
              rightIcon="calendar"
              onCalendarPress={() =>
                openDatePicker('plannedSignOff', plannedSignOff)
              }
            />

            <InputField
              label="Actual Sign-off"
              value={actualSignOff}
              onChangeText={setActualSignOff}
              placeholder="DD/MM/YYYY"
              rightIcon="calendar"
              onCalendarPress={() =>
                openDatePicker('actualSignOff', actualSignOff)
              }
            />

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>
              Ownership and Status
            </Text>

            <InputField
              label="Owner"
              value={owner}
              onChangeText={setOwner}
              required
            />

            <InputField
              label="Project Phase"
              value={projectPhase}
              onChangeText={setProjectPhase}
            />

            <DropdownField
              label="Status"
              value={status}
              options={statusOptions}
              required
              onSelect={setStatus}
            />

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => navigation.goBack()}
                disabled={loading}>

                <Text style={styles.cancelButtonText}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.saveButton,
                  loading && styles.disabledButton,
                ]}
                onPress={handleSave}
                disabled={loading}>

                <Text style={styles.saveButtonText}>
                  {loading
                    ? 'Saving...'
                    : deliverableId
                    ? 'Update Deliverable'
                    : 'Save Deliverable'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Native Calendar Picker */}
        {showDatePicker && (
          <DateTimePicker
            value={pickerDate}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'calendar'}
            onChange={handleDateChange}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default DeliverableDetailScreen;

// Styles - Same as CreateIssueForm UI
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },

  keyboardContainer: {
    flex: 1,
  },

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
    width: 40,
    height: 45,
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

  scrollView: {
    flex: 1,
    marginTop: -60,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 25,
  },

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

  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },

  cancelButton: {
    flex: 1,
    minHeight: 50,
    borderWidth: 1,
    borderColor: TEAL,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: WHITE,
    paddingHorizontal: 6,
  },

  cancelButtonText: {
    color: TEAL,
    fontSize: 15,
    fontWeight: '600',
  },

  saveButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: TEAL,
    paddingHorizontal: 6,
  },

  saveButtonText: {
    color: WHITE,
    fontSize: 15,
    fontWeight: '700',
  },

  disabledButton: {
    opacity: 0.6,
  },
backIcon: {
  width: 24,
  height: 24,
},

});
