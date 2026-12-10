
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {
  ArrowLeft,
  RefreshCw,
  Filter,
  FileText,
  BriefcaseBusiness,
  ClipboardList,
  BadgeCheck,
  HandHelping,
  FileCheck,
  CalendarDays,
} from 'lucide-react-native';

import BottomNavigation from '../components/BottomNavigation';
import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';

// --------------------------------------------------
// TABS
// --------------------------------------------------

const TABS = [
  'Project Charter',
  'Change Request',
  'Project Closure',
] as const;

type ApprovalType = (typeof TABS)[number];

// --------------------------------------------------
// APPROVAL DATA
// Temporary UI data. Replace with API response later.
// --------------------------------------------------

type Approval = {
  id: string;
  approvalRequestId: string;
  projectName: string;
  projectPhase: string;
  approvalType: string;
  requestedBy: string;
  requestedDate: string;
  type: ApprovalType;
};

const sampleApprovals = [
  {
    approvalRequestId: 'PCAR_29',
    projectName: 'New 309020022d dd',
    projectPhase: 'Initiation',
    requestedBy: 'Tarunjeet Kalsi',
    requestedDate: '26/10/2023',
  },
];

const approvalData: Approval[] = TABS.flatMap(type =>
  sampleApprovals.map((item, index) => ({
    id: `${type}-${index + 1}`,
    ...item,
    approvalType: type,
    type,
  })),
);

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

const MyApprovalsScreen = () => {
  const navigation = useNavigation<any>();

  const [activeTab, setActiveTab] =
    useState<ApprovalType>('Project Charter');

  const filteredApprovals = approvalData.filter(
    item => item.type === activeTab,
  );

  // ------------------------------------------------
  // APPROVAL INFORMATION ITEM
  // ------------------------------------------------

  const renderInfo = (
    Icon: React.ComponentType<{size?: number; color?: string}>,
    label: string,
    value: string,
  ) => (
    <View style={styles.infoItem}>
      <View style={styles.infoIcon}>
        <Icon size={34} color={COLORS.primary} strokeWidth={1.5} />
      </View>

      <View style={styles.infoTextContainer}>
        <Text style={styles.infoLabel}>{label}</Text>

        <Text style={styles.infoValue}>
          {value}
        </Text>
      </View>
    </View>
  );

  // ------------------------------------------------
  // APPROVAL CARD
  // ------------------------------------------------

  const renderCard = (item: Approval) => (
    <View key={item.id} style={styles.approvalCard}>
      {/* LEFT COLUMN */}
      <View style={styles.cardColumn}>
        {renderInfo(
          HandHelping,
          'Approval Request ID',
          item.approvalRequestId,
        )}

        {renderInfo(
          FileText,
          'Project Phase',
          item.projectPhase,
        )}

        {renderInfo(
          HandHelping,
          'Requested By',
          item.requestedBy,
        )}
      </View>

      {/* RIGHT COLUMN */}
      <View style={styles.cardColumn}>
        {renderInfo(
          BriefcaseBusiness,
          'Project Name',
          item.projectName,
        )}

        {renderInfo(
          FileCheck,
          'Approval Type',
          item.approvalType,
        )}

        {renderInfo(
          CalendarDays,
          'Requested Date',
          item.requestedDate,
        )}
      </View>
    </View>
  );

  // ------------------------------------------------
  // SCREEN UI
  // ------------------------------------------------

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}>

      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          {/* TOP BAR */}
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.headerButton}
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}>

              <ArrowLeft
                size={27}
                color={COLORS.white}
              />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>
              MY APPROVALS
            </Text>

            <View style={styles.headerActions}>
              <TouchableOpacity
                style={styles.headerButton}
                activeOpacity={0.7}
                onPress={() => console.log('Refresh approvals')}>

                <RefreshCw
                  size={25}
                  color={COLORS.white}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.headerButton}
                activeOpacity={0.7}
                onPress={() => console.log('Open approval filters')}>

                <Filter
                  size={25}
                  color={COLORS.white}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* CATEGORY TABS */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsContainer}>

            {TABS.map(tab => (
              <TouchableOpacity
                key={tab}
                style={styles.tab}
                activeOpacity={0.7}
                onPress={() => setActiveTab(tab)}>

                <Text
                  style={[
                    styles.tabText,
                    activeTab === tab && styles.activeTabText,
                  ]}>
                  {tab}
                </Text>

                {activeTab === tab && (
                  <View style={styles.activeUnderline} />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* APPROVAL LIST */}
        <View style={styles.content}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>

            {filteredApprovals.length > 0 ? (
              filteredApprovals.map(renderCard)
            ) : (
              <Text style={styles.emptyText}>
                No {activeTab.toLowerCase()} approvals found.
              </Text>
            )}
          </ScrollView>
        </View>

        {/* BOTTOM NAVIGATION */}
        <BottomNavigation
          activeTab="My Approvals"
          onTabPress={tab => console.log('Selected tab:', tab)}
        />
      </View>
    </SafeAreaView>
  );
};

export default MyApprovalsScreen;

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },

  container: {
    flex: 1,
    backgroundColor: '#F8FCF9',
  },

  // HEADER
  header: {
    height: 230,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 80,
    overflow: 'hidden',
  },

  topBar: {
    height: 75,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },

  headerButton: {
    width: 42,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    flex: 1,
    color: COLORS.white,
    fontSize: 19,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    textAlign: 'center',
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  // TABS
  tabsContainer: {
    height: 85,
    alignItems: 'center',
    paddingHorizontal: 12,
  },

  tab: {
    minWidth: 150,
    height: 65,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    position: 'relative',
  },

  tabText: {
    color: COLORS.white,
    fontSize: 15,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },

  activeTabText: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
  },

  activeUnderline: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 4,
    backgroundColor: COLORS.white,
    borderRadius: 4,
  },

  // CONTENT
  content: {
    flex: 1,
    marginTop: -35,
    zIndex: 1,
  },

  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 0,
    paddingBottom: 20,
  },

  // APPROVAL CARD
  approvalCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 17,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    borderWidth: 1,
    borderColor: '#E8ECEA',
    elevation: 3,
    shadowColor: '#000000',
    shadowOpacity: 0.09,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  cardColumn: {
    flex: 1,
    gap: 24,
  },

  // INFORMATION ITEM
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  infoIcon: {
    width: 38,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  infoTextContainer: {
    flex: 1,
  },

  infoLabel: {
    color: '#BEC6D0',
    fontSize: 13,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    marginBottom: 8,
  },

  infoValue: {
    color: '#333333',
    fontSize: 14,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    lineHeight: 23,
  },

  // EMPTY STATE
  emptyText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 15,
    marginTop: 60,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
  },
});
