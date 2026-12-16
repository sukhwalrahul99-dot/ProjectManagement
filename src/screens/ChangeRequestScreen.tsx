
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

type TabName = 'summary' | 'change';

// --------------------------------------------------
// STATIC PROJECT DATA
// --------------------------------------------------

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

// --------------------------------------------------
// CHANGE REQUEST SCREEN
// --------------------------------------------------

const ChangeRequestScreen = ({navigation}: any) => {
  const [activeTab, setActiveTab] = useState<TabName>('summary');

  const [selectedReasons, setSelectedReasons] = useState<string[]>([
    'New Requirement',
    'Resolution of Issues',
    'Legislative/Regulatory',
    'Change in organization policy/standards',
  ]);

  // ------------------------------------------------
  // TOGGLE REASON
  // ------------------------------------------------

  const toggleReason = (reason: string) => {
    setSelectedReasons(previous =>
      previous.includes(reason)
        ? previous.filter(item => item !== reason)
        : [...previous, reason],
    );
  };

  // ------------------------------------------------
  // PROJECT INFORMATION ITEM
  // ------------------------------------------------

  const renderInfoItem = (
    Icon: React.ComponentType<any>,
    label: string,
    value: string,
  ) => {
    return (
      <View style={styles.infoItem}>
        <View style={styles.infoIcon}>
          <Icon
            size={28}
            color={COLORS.primary}
            strokeWidth={1.6}
          />
        </View>

        <View style={styles.infoTextContainer}>
          <Text style={styles.infoLabel}>{label}</Text>

          <Text style={styles.infoValue}>{value}</Text>
        </View>
      </View>
    );
  };

  // ------------------------------------------------
  // DESCRIPTION ITEM
  // ------------------------------------------------

  const renderDescription = (
    Icon: React.ComponentType<any>,
    label: string,
    value: string,
  ) => {
    return (
      <View style={styles.descriptionItem}>
        <View style={styles.descriptionIcon}>
          <Icon
            size={28}
            color={COLORS.primary}
            strokeWidth={1.6}
          />
        </View>

        <View style={styles.descriptionContent}>
          <Text style={styles.infoLabel}>{label}</Text>

          <Text style={styles.descriptionText}>{value}</Text>
        </View>
      </View>
    );
  };

  // ------------------------------------------------
  // RESET SCREEN
  // ------------------------------------------------

  const handleRefresh = () => {
    setActiveTab('summary');

    setSelectedReasons([...STATIC_PROJECT.reasons]);
  };

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}>

     <StatusBar barStyle="light-content" />

      <View style={styles.screen}>

        {/* HEADER BACKGROUND */}

        <View style={styles.headerBackground} />

        {/* HEADER */}

        <View style={styles.header}>

          <TouchableOpacity
            style={styles.headerButton}
            activeOpacity={0.8}
            onPress={() => navigation?.goBack?.()}>

            <ChevronLeft
              size={34}
              color={COLORS.white}
              strokeWidth={1.7}
            />

          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Change Request
          </Text>

          <TouchableOpacity
            style={styles.headerButton}
            activeOpacity={0.8}
            onPress={handleRefresh}>

            <RefreshCw
              size={32}
              color={COLORS.white}
              strokeWidth={2.2}
            />

          </TouchableOpacity>

        </View>

        {/* MAIN CARD */}

        <View style={styles.card}>

          {/* PROJECT HEADER */}

          <View style={styles.projectHeader}>

            <View style={styles.projectIconBox}>

              <ClipboardList
                size={28}
                color={COLORS.primary}
                strokeWidth={1.5}
              />

            </View>

            <View style={styles.projectNameBlock}>

              <Text style={styles.projectNameLabel}>
                Project Name
              </Text>

              <Text style={styles.projectName}>
                {STATIC_PROJECT.name}
              </Text>

            </View>

            {/* ACTION BUTTONS */}

            <View style={styles.actionButtons}>

              <TouchableOpacity
                style={[styles.actionCircle, styles.blueAction]}
                activeOpacity={0.8}>

                <ClipboardCheck
                  size={25}
                  color={COLORS.white}
                  strokeWidth={1.7}
                />

              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionCircle, styles.goldAction]}
                activeOpacity={0.8}>

                <RotateCw
                  size={25}
                  color={COLORS.white}
                  strokeWidth={1.7}
                />

              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionCircle, styles.redAction]}
                activeOpacity={0.8}>

                <CircleX
                  size={27}
                  color={COLORS.white}
                  strokeWidth={1.7}
                />

              </TouchableOpacity>

            </View>

          </View>

          {/* DIVIDER */}

          <View style={styles.cardDivider} />

          {/* TABS */}

          <View style={styles.tabs}>

            <TouchableOpacity
              style={styles.tabButton}
              activeOpacity={0.8}
              onPress={() => setActiveTab('summary')}>

              <Text
                style={[
                  styles.tabText,
                  activeTab === 'summary' && styles.activeTabText,
                ]}>
                Project Summary
              </Text>

              {activeTab === 'summary' && (
                <View style={styles.activeTabLine} />
              )}

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tabButton}
              activeOpacity={0.8}
              onPress={() => setActiveTab('change')}>

              <Text
                style={[
                  styles.tabText,
                  activeTab === 'change' && styles.activeTabText,
                ]}>
                Change Request
              </Text>

              {activeTab === 'change' && (
                <View style={styles.activeTabLine} />
              )}

            </TouchableOpacity>

          </View>

          {/* TAB CONTENT */}

          <ScrollView
            key={activeTab}
            style={styles.contentScroll}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}>

            {activeTab === 'summary' ? (

              // ======================================
              // PROJECT SUMMARY TAB
              // ======================================

              <>

                {/* PROJECT INFORMATION */}

                <View style={styles.infoGrid}>

                  {renderInfoItem(
                    ClipboardList,
                    'Project Name',
                    STATIC_PROJECT.name,
                  )}

                  {renderInfoItem(
                    Presentation,
                    'Project Code',
                    STATIC_PROJECT.code,
                  )}

                  {renderInfoItem(
                    Factory,
                    'Sector',
                    STATIC_PROJECT.sector,
                  )}

                  {renderInfoItem(
                    Building2,
                    'Department',
                    STATIC_PROJECT.department,
                  )}

                  {renderInfoItem(
                    FileText,
                    'Current Project Status',
                    STATIC_PROJECT.status,
                  )}

                  {renderInfoItem(
                    Hand,
                    'Requested By',
                    STATIC_PROJECT.requestedBy,
                  )}

                  {renderInfoItem(
                    CalendarDays,
                    'Requested Date',
                    STATIC_PROJECT.requestedDate,
                  )}

                </View>

                {/* REASON SECTION */}

                <View style={styles.reasonSection}>

                  <View style={styles.reasonIconColumn}>

                    <FileText
                      size={28}
                      color={COLORS.primary}
                      strokeWidth={1.5}
                    />

                  </View>

                  <View style={styles.reasonContent}>

                    <Text style={styles.infoLabel}>
                      Reason
                    </Text>

                    {STATIC_PROJECT.reasons.map(reason => {

                      const checked = selectedReasons.includes(reason);

                      return (

                        <TouchableOpacity
                          key={reason}
                          style={styles.reasonRow}
                          activeOpacity={0.8}
                          onPress={() => toggleReason(reason)}>

                          <View
                            style={[
                              styles.checkbox,
                              checked && styles.checkboxChecked,
                            ]}>

                            {checked && (
                              <Text style={styles.checkmark}>
                                ✓
                              </Text>
                            )}

                          </View>

                          <Text style={styles.reasonText}>
                            {reason}
                          </Text>

                        </TouchableOpacity>

                      );

                    })}

                  </View>

                </View>

                {/* OTHER REASON */}

                <View style={styles.otherSection}>

                  <View style={styles.otherIcon}>

                    <FileText
                      size={28}
                      color={COLORS.primary}
                      strokeWidth={1.5}
                    />

                  </View>

                  <View style={styles.otherTextBlock}>

                    <Text style={styles.infoLabel}>
                      If other, please specify
                    </Text>

                  </View>

                </View>

              </>

            ) : (

              // ======================================
              // CHANGE REQUEST TAB
              // ======================================

              <>

                <Text style={styles.scopeHeading}>
                  Scope
                </Text>

                {renderDescription(
                  Target,
                  'Old Scope',
                  STATIC_PROJECT.oldScope,
                )}

                {renderDescription(
                  MonitorCog,
                  'New Scope',
                  STATIC_PROJECT.newScope,
                )}

                {renderDescription(
                  FileText,
                  'Reason of Change',
                  STATIC_PROJECT.reasonOfChange,
                )}

              </>

            )}

          </ScrollView>

        </View>

      </View>

    </SafeAreaView>
  );
};

export default ChangeRequestScreen;

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({

 safeArea: {
  flex: 1,
  backgroundColor: COLORS.primary,
},

 screen: {
  flex: 1,
  backgroundColor: COLORS.background,
  overflow: 'hidden',
},

  // HEADER BACKGROUND

 headerBackground: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  height: 145,
  backgroundColor: COLORS.primary,
  borderBottomLeftRadius: 60,
  borderBottomRightRadius: 0,
},

  // HEADER

  header: {
    height: 80,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 1,
  },

  headerButton: {
    width: 42,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.white,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 20,
    fontWeight: '600',
  },

  // MAIN CARD

  card: {
    flex: 1,
    marginHorizontal: 20,
    marginTop: 6,
    marginBottom: 50,
    paddingTop: 14,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    overflow: 'hidden',
  },

  // PROJECT HEADER

  projectHeader: {
    minHeight: 96,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  projectIconBox: {
    width: 38,
    paddingTop: 2,
  },

  projectNameBlock: {
    flex: 1,
    paddingTop: 3,
    paddingRight: 4,
  },

  projectNameLabel: {
    color: '#B9BEC1',
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 16,
    marginBottom: 8,
  },

  projectName: {
    color: '#080808',
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 19,
    lineHeight: 25,
    fontWeight: '500',
  },

  // ACTION BUTTONS

  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingTop: 20,
  },

  actionCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },

  blueAction: {
    backgroundColor: '#078FC6',
  },

  goldAction: {
    backgroundColor: '#B9A94F',
  },

  redAction: {
    backgroundColor: '#E5393D',
  },

  // DIVIDER

  cardDivider: {
    height: 1.2,
    backgroundColor: '#C9CECE',
    marginBottom: 5,
  },

  // TABS

  tabs: {
    flexDirection: 'row',
    marginHorizontal: -14,
    minHeight: 48,
  },

  tabButton: {
    flex: 1,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },

  tabText: {
    color: '#111',
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 15,
    textAlign: 'center',
  },

  activeTabText: {
    color: '#000',
  },

  activeTabLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: COLORS.primary,
  },

  // SCROLL CONTENT

  contentScroll: {
    flex: 1,
    marginHorizontal: -14,
  },

  contentContainer: {
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 30,
  },

  // PROJECT INFORMATION GRID

  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  infoItem: {
    width: '50%',
    minHeight: 55,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingRight: 5,
    marginBottom: 12,
  },

  infoIcon: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  infoTextContainer: {
    flex: 1,
    marginLeft: 10,
    paddingTop: 1,
  },

  infoLabel: {
    color: '#AEB2B4',
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 12,
    marginBottom: 5,
  },

  infoValue: {
    color: '#111',
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 13,
    lineHeight: 19,
  },

  // REASON SECTION

  reasonSection: {
    flexDirection: 'row',
    marginTop: 2,
  },

  reasonIconColumn: {
    width: 38,
    paddingTop: 2,
  },

  reasonContent: {
    flex: 1,
  },

  reasonRow: {
    minHeight: 37,
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    width: 21,
    height: 21,
    borderRadius: 3,
    borderWidth: 1.2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },

  checkboxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  checkmark: {
    color: COLORS.white,
    fontSize: 19,
    lineHeight: 22,
    fontWeight: '700',
  },

  reasonText: {
    flex: 1,
    color: '#111',
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 13,
    lineHeight: 19,
  },

  // OTHER REASON

  otherSection: {
    flexDirection: 'row',
    marginTop: 14,
    minHeight: 55,
  },

  otherIcon: {
    width: 38,
  },

  otherTextBlock: {
    marginLeft: 10,
    paddingTop: 3,
  },

  // CHANGE REQUEST TAB

  scopeHeading: {
    color: '#090909',
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 22,
  },

  descriptionItem: {
    flexDirection: 'row',
    marginBottom: 22,
  },

  descriptionIcon: {
    width: 38,
    paddingTop: 2,
  },

  descriptionContent: {
    flex: 1,
    paddingLeft: 10,
  },

  descriptionText: {
    color: '#111',
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 4,
  },

});
