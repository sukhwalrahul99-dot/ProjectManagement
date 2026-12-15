import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  ChevronLeft,
  RefreshCw,
  ClipboardCheck,
  RotateCw,
  CircleX,
  ClipboardList,
  Presentation,
  Factory,
  Building2,
  FileText,
  Hand,
  CalendarDays,
  Target,
  MonitorCog,
} from 'lucide-react-native';

import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

type TabName = 'summary' | 'change';

const STATIC_PROJECT = {
  name: 'Project Navisat',
  code: 'PL/S2/2023/1.71',
  sector: 'Sector2',
  department: 'Department4',
  status: 'On-going',
  requestedBy: 'System Account',
  requestedDate: '05/10/2023',
  reasons: [
    'New Requirement',
    'Resolution of Issues',
    'Legislative/Regulatory',
    'Change in organization policy/standards',
  ],
  oldScope:
    'A project description outlines the details of one project, including all its phases and processes involved, in a single document. It addresses the problem that initiated the project and the desired goals and objectives.',
  newScope:
    'A change request is a formal proposal to modify a system. It usually refers to the software development process, but it can also be used in other areas such as project management, business analysis, and general system administration. A change request is typically made when there is a problem with the current system that needs to be fixed, or when there is a new requirement that the system does not currently support. Change requests can also be made for changes that are not strictly necessary, but would improve the system in some way. Change requests must be reviewed and approved by the relevant stakeholders before they can be implemented. This ensures that all changes are made in a controlled and managed manner, and that any potential risks are identified and mitigated. In this article, we will discuss what a change request is, why they are important, and how to create one.',
  reasonOfChange:
    'A change request is a formal proposal to modify a system. It usually refers to the software development process, but it can also be used in other areas such as project management, business analysis, and general system administration.',
};

const ChangeRequestScreen = ({navigation}: any) => {
  const [activeTab, setActiveTab] = useState<TabName>('summary');
  const [selectedReasons, setSelectedReasons] = useState<string[]>([
    'New Requirement',
    'Resolution of Issues',
    'Legislative/Regulatory',
    'Change in organization policy/standards',
  ]);

  const toggleReason = (reason: string) => {
    setSelectedReasons(previous =>
      previous.includes(reason)
        ? previous.filter(item => item !== reason)
        : [...previous, reason],
    );
  };

  const renderInfoItem = (
    Icon: React.ComponentType<any>,
    label: string,
    value: string,
    fullWidth = false,
  ) => (
    <View style={[styles.infoItem, fullWidth && styles.fullWidthInfo]}>
      <Icon size={43} color={COLORS.primary} strokeWidth={1.6} />
      <View style={styles.infoTextContainer}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  const renderDescription = (
    Icon: React.ComponentType<any>,
    label: string,
    value: string,
  ) => (
    <View style={styles.descriptionItem}>
      <View style={styles.descriptionIcon}>
        <Icon size={43} color={COLORS.primary} strokeWidth={1.6} />
      </View>
      <View style={styles.descriptionContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.descriptionText}>{value}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar  barStyle="light-content" />

      <View style={styles.screen}>
        <View style={styles.headerBackground} />
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            activeOpacity={0.8}
            onPress={() => navigation?.goBack?.()}>
            <ChevronLeft size={34} color={COLORS.white} strokeWidth={1.7} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Change Request</Text>
          <TouchableOpacity
            style={styles.headerButton}
            activeOpacity={0.8}
            onPress={() => setActiveTab('summary')}>
            <RefreshCw size={34} color={COLORS.white} strokeWidth={2.2} />
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <View style={styles.projectHeader}>
            <View style={styles.projectIconBox}>
              <ClipboardList size={43} color={COLORS.primary} strokeWidth={1.5} />
            </View>
            <View style={styles.projectNameBlock}>
              <Text style={styles.projectNameLabel}>Project Name</Text>
              <Text style={styles.projectName}>{STATIC_PROJECT.name}</Text>
            </View>
            <View style={styles.actionButtons}>
              <TouchableOpacity style={[styles.actionCircle, styles.blueAction]} activeOpacity={0.8}>
                <ClipboardCheck size={31} color={COLORS.white} strokeWidth={1.7} />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionCircle, styles.goldAction]} activeOpacity={0.8}>
                <RotateCw size={31} color={COLORS.white} strokeWidth={1.7} />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionCircle, styles.redAction]} activeOpacity={0.8}>
                <CircleX size={33} color={COLORS.white} strokeWidth={1.7} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.cardDivider} />

          <View style={styles.tabs}>
            <TouchableOpacity
              style={styles.tabButton}
              activeOpacity={0.8}
              onPress={() => setActiveTab('summary')}>
              <Text style={styles.tabText}>Project Summary</Text>
              {activeTab === 'summary' && <View style={styles.activeTabLine} />}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.tabButton}
              activeOpacity={0.8}
              onPress={() => setActiveTab('change')}>
              <Text style={styles.tabText}>Change Request</Text>
              {activeTab === 'change' && <View style={styles.activeTabLine} />}
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.contentScroll}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}>
            {activeTab === 'summary' ? (
              <>
                <View style={styles.infoGrid}>
                  {renderInfoItem(ClipboardList, 'Project Name', STATIC_PROJECT.name)}
                  {renderInfoItem(Presentation, 'Project Code', STATIC_PROJECT.code)}
                  {renderInfoItem(Factory, 'Sector', STATIC_PROJECT.sector)}
                  {renderInfoItem(Building2, 'Department', STATIC_PROJECT.department)}
                  {renderInfoItem(FileText, 'Current Project Status', STATIC_PROJECT.status)}
                  {renderInfoItem(Hand, 'Requested By', STATIC_PROJECT.requestedBy)}
                  {renderInfoItem(CalendarDays, 'Requested Date', STATIC_PROJECT.requestedDate)}
                </View>

                <View style={styles.reasonSection}>
                  <View style={styles.reasonIconColumn}>
                    <FileText size={43} color={COLORS.primary} strokeWidth={1.5} />
                  </View>
                  <View style={styles.reasonContent}>
                    <Text style={styles.infoLabel}>Reason</Text>
                    {STATIC_PROJECT.reasons.map(reason => {
                      const checked = selectedReasons.includes(reason);
                      return (
                        <TouchableOpacity
                          key={reason}
                          style={styles.reasonRow}
                          activeOpacity={0.8}
                          onPress={() => toggleReason(reason)}>
                          <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
                            {checked && <Text style={styles.checkmark}>✓</Text>}
                          </View>
                          <Text style={styles.reasonText}>{reason}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>

                <View style={styles.otherSection}>
                  <FileText size={43} color={COLORS.primary} strokeWidth={1.5} />
                  <View style={styles.otherTextBlock}>
                    <Text style={styles.infoLabel}>If other, please specify</Text>
                  </View>
                </View>
              </>
            ) : (
              <>
                <Text style={styles.scopeHeading}>Scope</Text>
                {renderDescription(Target, 'Old Scope', STATIC_PROJECT.oldScope)}
                {renderDescription(MonitorCog, 'New Scope', STATIC_PROJECT.newScope)}
                {renderDescription(FileText, 'Reason of Change', STATIC_PROJECT.reasonOfChange)}
              </>
            )}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ChangeRequestScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  screen: {
    flex: 1,
    backgroundColor: '#FBFCF8',
    overflow: 'hidden',
  },
  headerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 250,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 125,
    borderBottomRightRadius: 125,
  },
  header: {
    height: 112,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 1,
  },
  headerButton: {
    width: 44,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.white,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 25,
    fontWeight: '600',
  },
  card: {
    flex: 1,
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 72,
    paddingTop: 22,
    paddingHorizontal: 20,
    backgroundColor: COLORS.white,
    borderRadius: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 7,
    shadowOffset: {width: 0, height: 3},
    overflow: 'hidden',
  },
  projectHeader: {
    minHeight: 178,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  projectIconBox: {
    width: 58,
    paddingTop: 4,
  },
  projectNameBlock: {
    flex: 1,
    paddingTop: 9,
    paddingRight: 8,
  },
  projectNameLabel: {
    color: '#B9BEC1',
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 21,
    marginBottom: 15,
  },
  projectName: {
    color: '#080808',
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 26,
    lineHeight: 36,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 47,
  },
  actionCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  blueAction: {backgroundColor: '#078FC6'},
  goldAction: {backgroundColor: '#B9A94F'},
  redAction: {backgroundColor: '#E5393D'},
  cardDivider: {
    height: 1.5,
    backgroundColor: '#C9CECE',
    marginBottom: 12,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: -20,
    minHeight: 75,
  },
  tabButton: {
    flex: 1,
    minHeight: 75,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabText: {
    color: '#111',
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 18,
    textAlign: 'center',
  },
  activeTabLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 6,
    backgroundColor: COLORS.primary,
  },
  contentScroll: {
    flex: 1,
    marginHorizontal: -20,
  },
  contentContainer: {
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 36,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  infoItem: {
    width: '50%',
    minHeight: 91,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingRight: 8,
    marginBottom: 9,
  },
  fullWidthInfo: {
    width: '100%',
  },
  infoTextContainer: {
    flex: 1,
    marginLeft: 14,
    paddingTop: 2,
  },
  infoLabel: {
    color: '#AEB2B4',
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 16,
    marginBottom: 7,
  },
  infoValue: {
    color: '#111',
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 17,
    lineHeight: 25,
  },
  reasonSection: {
    flexDirection: 'row',
    marginTop: 4,
  },
  reasonIconColumn: {
    width: 58,
    paddingTop: 3,
  },
  reasonContent: {
    flex: 1,
  },
  reasonRow: {
    minHeight: 67,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 37,
    height: 37,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  checkmark: {
    color: COLORS.white,
    fontSize: 31,
    lineHeight: 34,
    fontWeight: '700',
  },
  reasonText: {
    flex: 1,
    color: '#111',
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 16,
    lineHeight: 23,
  },
  otherSection: {
    flexDirection: 'row',
    marginTop: 20,
    minHeight: 75,
  },
  otherTextBlock: {
    marginLeft: 14,
    paddingTop: 4,
  },
  scopeHeading: {
    color: '#090909',
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 35,
  },
  descriptionItem: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  descriptionIcon: {
    width: 58,
    paddingTop: 2,
  },
  descriptionContent: {
    flex: 1,
    paddingLeft: 14,
  },
  descriptionText: {
    color: '#111',
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 4,
  },
});
