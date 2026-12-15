
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Modal,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ChevronLeft, ChevronDown, Calendar} from 'lucide-react-native';

import {projectService} from '../services/projectService';
import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

import {
  pick,
  keepLocalCopy,
  isErrorWithCode,
  errorCodes,
} from '@react-native-documents/picker';
import {Paperclip, X, FileText} from 'lucide-react-native';

import {projectAttachmentService} from '../services/projectAttachmentService';
import {DateTimePickerAndroid} from '@react-native-community/datetimepicker';

const PROJECT_TYPE_OPTIONS = [
  {
    label: 'Project1',
    value: 'Project1',
  },
];


const PROJECT_STATUS_OPTIONS = [
  {
    label: 'On-going',
    value: 'On-going',
  },
  {
    label: 'In-progress',
    value: 'In-progress',
  },
];

const PROJECT_PHASE_OPTIONS = [
  {label: 'Initiation', value: 'Initiation'},
  {label: 'Planning', value: 'Planning'},
  {label: 'Execution', value: 'Execution'},
  {label: 'Closing', value: 'Closing'},
];

const parseDateValue = (value: string): Date | null => {
  if (!value.trim()) return null;
  const match = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) return null;
  date.setHours(0, 0, 0, 0);
  return date;
};

const NewProjectScreen = () => {
  const navigation = useNavigation<any>();

  const [form, setForm] = useState({
    projectName: '',
    projectCode: '',
    projectManager: '',
    projectType: '',
    sector: '',
    department: '',
    portfolio: '',
    program: '',
    entityType: '',
    entityName: '',
    startDate: '',
    finishDate: '',
    budget: '',
    projectState: '',
    strategicObjective: '',
    projectPhase: '',
    projectStatus: 'On-going',
    topPriority: '',
    projectScope: '',
    projectImpact: '',
    challenges: '',

   
importanceCategory: '',
initiativeDescription: '',
entity: '',
departmentManager: '',
projectSponsor: '',
pmoProjectManager: '',
portfolioManager: '',
aspirationalKPIs: '',
  });

const [expandedDropdown, setExpandedDropdown] =
  useState<string | null>(null);

const [selectedAttachments, setSelectedAttachments] = useState<any[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [popup, setPopup] = useState<{visible: boolean; title: string; message: string; type: 'error' | 'success'; onClose?: () => void}>({visible: false, title: '', message: '', type: 'error'});
  const [invalidFields, setInvalidFields] = useState<string[]>([]);

  const showPopup = (title: string, message: string, type: 'error' | 'success' = 'error', onClose?: () => void) => {
    setPopup({visible: true, title, message, type, onClose});
  };

  const closePopup = () => {
    const callback = popup.onClose;
    setPopup({visible: false, title: '', message: '', type: 'error'});
    callback?.();
  };


const removeAttachment = (uri: string) => {
  setSelectedAttachments(prev =>
    prev.filter(item => item.uri !== uri),
  );
};


  const updateField = (key: keyof typeof form, value: string) => {
    setForm(previous => ({
      ...previous,
      [key]: value,
    }));
    if (value.trim()) {
      setInvalidFields(previous => previous.filter(field => field !== key));
    }
  };

  const renderInput = (
    label: string,
    key: keyof typeof form,
    placeholder?: string,
    required = false,
    multiline = false,
    keyboardType: 'default' | 'numeric' = 'default',
  ) => (
    <View style={styles.field}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>

      <TextInput
        style={[
          styles.input,
          invalidFields.includes(key) && styles.invalidInput,
          multiline && styles.multilineInput,
        ]}
        value={form[key]}
        onChangeText={value => updateField(key, value)}
        placeholder={placeholder || `Enter ${label}`}
        placeholderTextColor={COLORS.textSecondary}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        keyboardType={keyboardType}
      />
    </View>
  );

 
const renderDropdown = (
  label: string,
  key: keyof typeof form,
  required = false,
) => {
  const isExpanded = expandedDropdown === key;

  const options =
  key === 'projectType'
    ? PROJECT_TYPE_OPTIONS
    : key === 'projectStatus'
    ? PROJECT_STATUS_OPTIONS
    : PROJECT_PHASE_OPTIONS;
  return (
    <View style={styles.field}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>

      <TouchableOpacity
        activeOpacity={0.8}
        style={[styles.dropdown, invalidFields.includes(key) && styles.invalidInput]}
        onPress={() =>
          setExpandedDropdown(isExpanded ? null : key)
        }>
        <Text
          style={[
            styles.dropdownText,
            !form[key] && styles.placeholder,
          ]}>
          {form[key] || `Select ${label}`}
        </Text>

        <ChevronDown size={22} color={COLORS.textSecondary} />
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.dropdownOptions}>
          {options.map(option => (
            <TouchableOpacity
              key={option.value}
              style={styles.dropdownOption}
              onPress={() => {
                updateField(key, option.value);
                setExpandedDropdown(null);
              }}>
              <Text style={styles.dropdownOptionText}>
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};



  
const renderDateInput = (
  label: string,
  key: keyof typeof form,
) => {
  const openCalendar = () => {
    const currentValue = form[key];

    let initialDate = new Date();

    if (currentValue) {
      const [day, month, year] = currentValue.split('/');
      const parsedDate = new Date(
        Number(year),
        Number(month) - 1,
        Number(day),
      );

      if (!isNaN(parsedDate.getTime())) {
        initialDate = parsedDate;
      }
    }

    DateTimePickerAndroid.open({
      value: initialDate,
      mode: 'date',
      display: 'calendar',
      onChange: (event, selectedDate) => {
        if (event.type === 'set' && selectedDate) {
          const day = String(selectedDate.getDate()).padStart(2, '0');
          const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
          const year = selectedDate.getFullYear();

          updateField(key, `${day}/${month}/${year}`);
        }
      },
    });
  };

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <TouchableOpacity
        style={styles.dateInput}
        activeOpacity={0.8}
        onPress={openCalendar}>

        <Text
          style={[
            styles.dateTextInput,
            !form[key] && {color: COLORS.textSecondary},
          ]}>
          {form[key] || 'DD/MM/YYYY'}
        </Text>

        <Calendar size={22} color={COLORS.primary} />
      </TouchableOpacity>
    </View>
  );
};


const handlePickAttachments = async () => {
  try {
   
const files = await pick({
  allowMultiSelection: true,
});

if (!files || files.length === 0) {
  return;
}

const filesToCopy = files.map(file => ({
  uri: file.uri,
  fileName: file.name ?? 'attachment',
})) as [{uri: string; fileName: string}, ...{uri: string; fileName: string}[]];

const localFiles = await keepLocalCopy({
  files: filesToCopy,
  destination: 'documentDirectory',
});


    const newFiles = files.map((file, index) => {
      const localFile = localFiles[index];

      if (!localFile || localFile.status !== 'success') {
        throw new Error(
          localFile?.copyError || 'Unable to copy attachment',
        );
      }

      return {
        name: file.name ?? 'attachment',
        uri: localFile.localUri,
        type: file.type ?? 'application/octet-stream',
        size: file.size ?? 0,
      };
    });

    setSelectedAttachments(previous => {
      const existingUris = new Set(previous.map(file => file.uri));

      return [
        ...previous,
        ...newFiles.filter(file => !existingUris.has(file.uri)),
      ];
    });
  } catch (error) {
    if (isErrorWithCode(error) && error.code === errorCodes.OPERATION_CANCELED) {
      return;
    }

    console.log('Attachment Picker Error:', error);
    showPopup('Attachment Upload Failed', 'We couldn’t upload the selected files. Please try again.');
  }
};


  const handleSave = () => {
    if (isSaving) return;

    // Check all mandatory fields together and highlight every empty field.
    const mandatoryFields = ['projectName', 'projectCode', 'projectPhase', 'projectStatus'];
    const emptyMandatoryFields = mandatoryFields.filter(
      field => !form[field as keyof typeof form].trim(),
    );

    if (emptyMandatoryFields.length > 0) {
      setInvalidFields(emptyMandatoryFields);
      showPopup('Mandatory Alert', 'Please fill all mandatory fields.');
      return;
    }

    setInvalidFields([]);

    // Format validations
    if (form.projectName.trim().length < 3) {
      showPopup('Invalid Project Name', 'Use at least 3 characters for the project name.');
      return;
    }
    if (!/^[A-Za-z0-9_-]{2,30}$/.test(form.projectCode.trim())) {
      showPopup('Invalid Project Code', 'Use 2–30 characters. Only letters, numbers, hyphens, and underscores are allowed.');
      return;
    }
    // Date validations (dates are optional, but must be valid when entered)
    const startDate = form.startDate.trim() ? parseDateValue(form.startDate) : null;
    const finishDate = form.finishDate.trim() ? parseDateValue(form.finishDate) : null;

    if (form.startDate.trim() && !startDate) {
      showPopup('Invalid Start Date', 'Choose a valid start date in DD/MM/YYYY format.');
      return;
    }
    if (form.finishDate.trim() && !finishDate) {
      showPopup('Invalid Finish Date', 'Choose a valid finish date in DD/MM/YYYY format.');
      return;
    }
    if (startDate && finishDate && finishDate < startDate) {
      showPopup('Date Range Not Valid', 'The finish date must be on or after the start date.');
      return;
    }

    // Budget validation
    const budgetText = form.budget.trim();
    if (budgetText && (!/^\d+(\.\d{1,2})?$/.test(budgetText) || Number(budgetText) < 0)) {
      showPopup('Invalid Budget Amount', 'Enter a valid budget amount using numbers only, with up to 2 decimal places.');
      return;
    }

    setIsSaving(true);
    try {
      const projectId = Date.now().toString();
      const newProject = {
        id: projectId,
        name: form.projectName.trim(),
        owner: form.projectManager.trim(),
        sector: form.sector.trim(),
        department: form.department.trim(),
        phase: form.projectPhase.trim(),
        status: form.projectStatus.trim(),
        planned: 0,
        completion: 0,
        projectCode: form.projectCode.trim(),
        importanceCategory: form.importanceCategory.trim(),
        initiativeDescription: form.initiativeDescription.trim(),
        entity: form.entity.trim(),
        departmentManager: form.departmentManager.trim(),
        projectSponsor: form.projectSponsor.trim(),
        pmoProjectManager: form.pmoProjectManager.trim(),
        portfolioManager: form.portfolioManager.trim(),
        aspirationalKPIs: form.aspirationalKPIs.trim(),
        projectType: form.projectType.trim(),
        portfolio: form.portfolio.trim(),
        program: form.program.trim(),
        entityType: form.entityType.trim(),
        entityName: form.entityName.trim(),
        startDate: form.startDate.trim(),
        finishDate: form.finishDate.trim(),
        budget: budgetText ? Number(budgetText) : 0,
        projectState: form.projectState.trim(),
        strategicObjective: form.strategicObjective.trim(),
        topPriority: form.topPriority.trim(),
        projectScope: form.projectScope.trim(),
        projectImpact: form.projectImpact.trim(),
        challenges: form.challenges.trim(),
      };

      projectService.addProject(newProject);

      selectedAttachments.forEach((file, index) => {
        projectAttachmentService.addAttachment({
          id: `${projectId}_${index}`,
          projectId,
          fileName: file.name,
          fileUri: file.uri,
          fileType: file.type,
          fileSize: file.size,
        });
      });

      showPopup('Project Created Successfully', 'Your project details and attachments have been saved.', 'success', () => navigation.goBack());
    } catch (error) {
      console.log('Save Project Error:', error);
      showPopup('Project Could Not Be Saved', 'Something went wrong while saving your project. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar
        
        barStyle="light-content"
      />

      <KeyboardAvoidingView
  style={styles.container}
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>

        {/* Header */}
        {/* Fixed Green Header Background */}
<View style={styles.headerBackground} />

{/* Fixed Header Content */}
<View style={styles.headerBar}>
  <TouchableOpacity
    style={styles.backButton}
    onPress={() => navigation.goBack()}>
    <ChevronLeft size={30} color={COLORS.white} />
  </TouchableOpacity>

  <Text style={styles.headerTitle}>New Project</Text>

  <View style={styles.headerRight} />
</View>

        {/* Form */}
       <ScrollView
  style={styles.scrollView}
  contentContainerStyle={styles.scrollContent}
  showsVerticalScrollIndicator={false}
  keyboardShouldPersistTaps="handled"
  automaticallyAdjustKeyboardInsets
>

          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>
              Project Information
            </Text>

            {renderInput(
              'Project Name',
              'projectName',
              'Enter project name',
              true,
            )}

            {renderInput(
              'Project Code',
              'projectCode',
              'Enter project code',
              true,
            )}

            {renderInput(
              'Project Manager',
              'projectManager',
              'Enter Project Manager',
            )}

            {renderDropdown('Project Type', 'projectType')}

            {renderInput('Sector', 'sector', 'Enter Sector')}

            {renderInput('Department', 'department', 'Enter Department')}

            {renderInput('Portfolio', 'portfolio', 'Enter Portfolio')}

            {renderInput('Program', 'program', 'Enter Program')}

            {renderInput('Entity Type', 'entityType', 'Enter Entity Type')}

            {renderInput('Entity Name', 'entityName', 'Enter Entity Name')}

            {renderInput('Importance Category', 'importanceCategory')}

{renderInput(
  'Initiative Description',
  'initiativeDescription',
  'Enter Initiative Description',
  false,
  true,
)}

{renderInput('Entity', 'entity')}

{renderInput('Department Manager', 'departmentManager')}

{renderInput('Project Sponsor', 'projectSponsor')}

{renderInput('PMO Project Manager', 'pmoProjectManager')}

{renderInput('Portfolio Manager', 'portfolioManager')}

{renderInput(
  'Aspirational KPIs',
  'aspirationalKPIs',
  'Enter Aspirational KPIs',
  false,
  true,
)}

            <View style={styles.sectionDivider} />

            <Text style={styles.sectionTitle}>
              Schedule & Budget
            </Text>

            {renderDateInput('Start Date', 'startDate')}

            {renderDateInput('Finish Date', 'finishDate')}

            {renderInput(
              'Total Approval Budget',
              'budget',
              'Enter budget',
              false,
              false,
              'numeric',
            )}

            <View style={styles.sectionDivider} />

            <Text style={styles.sectionTitle}>
              Project Planning
            </Text>

            {renderInput('Project State', 'projectState')}

            {renderInput(
              'Strategic Objective',
              'strategicObjective',
            )}

           {renderDropdown('Project Phase', 'projectPhase', true)}

            {renderDropdown('Project Status', 'projectStatus', true)}

            {renderInput('Top Priority Project', 'topPriority')}

            <View style={styles.sectionDivider} />

            <Text style={styles.sectionTitle}>
              Project Description
            </Text>

            {renderInput(
              'Project Scope',
              'projectScope',
              'Enter project scope',
              false,
              true,
            )}

            {renderInput(
              'Project Impact',
              'projectImpact',
              'Enter project impact',
              false,
              true,
            )}

            {renderInput(
              'Problems / Challenges',
              'challenges',
              'Enter problems or challenges',
              false,
              true,
            )}


<View style={styles.sectionDivider} />

<Text style={styles.sectionTitle}>
  Project Attachments
</Text>

<TouchableOpacity
  style={styles.attachmentButton}
  onPress={handlePickAttachments}>
  <Paperclip size={21} color={COLORS.primary} />

  <Text style={styles.attachmentButtonText}>
    Upload Attachments
  </Text>
</TouchableOpacity>

{selectedAttachments.map((file, index) => (
  <View key={`${file.uri}-${index}`} style={styles.attachmentItem}>
    <FileText size={23} color={COLORS.primary} />

    <View style={styles.attachmentInfo}>
      <Text numberOfLines={1} style={styles.attachmentName}>
        {file.name}
      </Text>

      <Text style={styles.attachmentSize}>
        {(file.size / 1024).toFixed(1)} KB
      </Text>
    </View>

    <TouchableOpacity onPress={() => removeAttachment(file.uri)}>
      <X size={21} color={COLORS.danger} />
    </TouchableOpacity>
  </View>
))}


            {/* Buttons */}
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => navigation.goBack()}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.saveButton, isSaving && {opacity: 0.6}]}
                onPress={handleSave}
                disabled={isSaving}>
                <Text style={styles.saveButtonText}>
                  {isSaving ? 'Saving...' : 'Save Project'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={popup.visible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={closePopup}>
        <View style={styles.popupOverlay}>
          <View style={styles.popupCard}>
            <View style={[styles.popupIcon, popup.type === 'success' ? styles.popupSuccessIcon : styles.popupErrorIcon]}>
              <Text style={styles.popupIconText}>{popup.type === 'success' ? '✓' : '!'}</Text>
            </View>
            <Text style={styles.popupTitle}>{popup.title}</Text>
            <Text style={styles.popupMessage}>{popup.message}</Text>
            <TouchableOpacity style={styles.popupButton} activeOpacity={0.85} onPress={closePopup}>
              <Text style={styles.popupButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default NewProjectScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

headerBackground: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  height: 145,
  backgroundColor: COLORS.primary,
  borderBottomLeftRadius: 60,
  zIndex: 0,
},

headerBar: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  height: 60,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 2,
  elevation: 3,
},

  backButton: {
    position: 'absolute',
    left: SPACING.lg,
    top: SPACING.md,
    width: 40,
    height: 45,
    justifyContent: 'center',
  },

  headerTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: TYPOGRAPHY.fontSize.heading,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: COLORS.white,
  },

  headerRight: {
    width: 40,
  },
scrollView: {
  flex: 1,
  zIndex: 1,
},

scrollContent: {
  paddingHorizontal: SPACING.lg,
  paddingTop: 0,
  paddingBottom: SPACING.xxxl,
},

formCard: {
  backgroundColor: COLORS.white,
  marginTop: 85,
  borderRadius: 22,
  padding: SPACING.lg,
  elevation: 4,
  shadowColor: '#000000',
  shadowOpacity: 0.08,
  shadowRadius: 8,
  shadowOffset: {
    width: 0,
    height: 3,
  },
},
  sectionTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.title,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.lg,
  },

  field: {
    marginBottom: SPACING.lg,
  },

  label: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: TYPOGRAPHY.fontSize.label,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: '#669BB8',
    marginBottom: SPACING.sm,
  },

  required: {
    color: COLORS.danger,
  },

  input: {
    minHeight: 54,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: '#F0F2F4',
    paddingHorizontal: SPACING.md,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: TYPOGRAPHY.fontSize.body,
    color: COLORS.textPrimary,
  },

  invalidInput: {
    borderColor: '#DC2626',
    borderWidth: 1.8,
    backgroundColor: '#FFF7F7',
  },

  multilineInput: {
    minHeight: 110,
    paddingTop: SPACING.md,
  },

  dropdown: {
    minHeight: 58,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dropdownText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: TYPOGRAPHY.fontSize.body,
    color: COLORS.textPrimary,
  },

  placeholder: {
    color: COLORS.textSecondary,
  },

  dateInput: {
    minHeight: 58,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
  },

  dateTextInput: {
    flex: 1,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: TYPOGRAPHY.fontSize.body,
    color: COLORS.textPrimary,
    paddingVertical: SPACING.sm,
  },

  sectionDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
    marginBottom: SPACING.xl,
  },

  buttonRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.md,
  },

  cancelButton: {
    flex: 1,
    height: 52,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelButtonText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: TYPOGRAPHY.fontSize.body,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: COLORS.primary,
  },

  saveButton: {
    flex: 1,
    height: 52,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  saveButtonText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: TYPOGRAPHY.fontSize.body,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: COLORS.white,
  },

  dropdownOptions: {
  marginTop: SPACING.sm,
  borderWidth: 1,
  borderColor: COLORS.border,
  borderRadius: 12,
  backgroundColor: COLORS.white,
  overflow: 'hidden',
},

dropdownOption: {
  paddingVertical: SPACING.md,
  paddingHorizontal: SPACING.md,
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: COLORS.border,
},

dropdownOptionText: {
  fontFamily: TYPOGRAPHY.fontFamily.regular,
  fontSize: TYPOGRAPHY.fontSize.body,
  color: COLORS.textPrimary,
},
attachmentButton: {
  minHeight: 55,
  borderWidth: 1.5,
  borderColor: COLORS.primary,
  borderStyle: 'dashed',
  borderRadius: 12,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: SPACING.sm,
  marginBottom: SPACING.md,
},

attachmentButtonText: {
  color: COLORS.primary,
  fontFamily: TYPOGRAPHY.fontFamily.medium,
  fontSize: TYPOGRAPHY.fontSize.body,
},

attachmentItem: {
  flexDirection: 'row',
  alignItems: 'center',
  padding: SPACING.md,
  borderRadius: 10,
  backgroundColor: '#F0F2F4',
  marginBottom: SPACING.sm,
  gap: SPACING.md,
},

attachmentInfo: {
  flex: 1,
},

attachmentName: {
  color: COLORS.textPrimary,
  fontSize: TYPOGRAPHY.fontSize.body,
},

attachmentSize: {
  color: COLORS.textSecondary,
  fontSize: TYPOGRAPHY.fontSize.label,
  marginTop: 3,
},



  popupOverlay: {
    flex: 1,
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.48)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  popupCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: COLORS.white,
    borderRadius: 22,
    paddingHorizontal: 24,
    paddingTop: 26,
    paddingBottom: 22,
    alignItems: 'center',
    elevation: 12,
  },
  popupIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  popupSuccessIcon: {backgroundColor: '#E4F7EF'},
  popupErrorIcon: {backgroundColor: '#FDECEC'},
  popupIconText: {fontSize: 32, fontWeight: '700', color: COLORS.primary},
  popupTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.title,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 9,
  },
  popupMessage: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: TYPOGRAPHY.fontSize.body,
    color: COLORS.textSecondary,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 22,
  },
  popupButton: {
    width: '100%',
    minHeight: 48,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  popupButtonText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: TYPOGRAPHY.fontSize.body,
    color: COLORS.white,
  },

});
