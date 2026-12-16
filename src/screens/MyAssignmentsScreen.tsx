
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
} from 'lucide-react-native';

import Svg, {Path, Rect, Circle} from 'react-native-svg';

import BottomNavigation from '../components/BottomNavigation';
import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';

// --------------------------------------------------
// TABS
// --------------------------------------------------

const TABS = ['Risk', 'Action', 'Issue', 'Deliverable'] as const;

type AssignmentType = (typeof TABS)[number];

type Assignment = {
  id: string;
  projectName: string;
  title: string;
  projectArea: string;
  status: string;
  owner: string;
  assignedTo: string;
  type: AssignmentType;
};

type CustomIconProps = {
  size?: number;
  color?: string;
};

// --------------------------------------------------
// TEMPORARY MOCK DATA
// Same fields and card layout for all four categories.
// Replace these sample records with actual API data later.
// --------------------------------------------------

const sampleAssignments = [
  {
    projectName: 'Test123',
    title: 'Impact Description 2000 characters left',
    projectArea: 'Time',
    status: 'Active',
    owner: 'System Account',
    assignedTo: 'System Account',
  },
  {
    projectName: 'Project Navisat',
    title: 'Production',
    projectArea: 'Budget',
    status: 'Postponed',
    owner: 'System Account',
    assignedTo: 'System Account',
  },
  {
    projectName: 'Project DED request',
    title: 'Project risk 1',
    projectArea: 'Resources',
    status: 'Active',
    owner: 'System Account',
    assignedTo: 'System Account',
  },
];

// Generate temporary records for each category.
// Each tab gets the same sample listing structure.
const assignmentData: Assignment[] = TABS.flatMap(type =>
  sampleAssignments.map((item, index) => ({
    id: `${type}-${index + 1}`,
    ...item,
    type,
  })),
);

// --------------------------------------------------
// CUSTOM SVG ICONS
// --------------------------------------------------

const ProjectNameIcon = ({
  size = 34,
  color = '#20A596',
}: CustomIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <Path d="M7 5H34V12H7Z" stroke={color} strokeWidth="1.7" />
    <Path d="M10 12V42H36V16" stroke={color} strokeWidth="1.7" />
    <Path
      d="M15 19H30M15 24H27M15 29H24"
      stroke={color}
      strokeWidth="1.5"
    />
    <Circle cx="24" cy="17" r="7" stroke={color} strokeWidth="1.5" />
    <Path d="M24 13V17L27 19" stroke={color} strokeWidth="1.5" />
    <Path d="M23 30H40L44 34V43H23Z" stroke={color} strokeWidth="1.7" />
    <Path d="M23 31L33.5 38L44 31" stroke={color} strokeWidth="1.5" />
  </Svg>
);

const TitleIcon = ({
  size = 34,
  color = '#20A596',
}: CustomIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <Circle cx="24" cy="24" r="21" stroke={color} strokeWidth="2" />
    <Rect
      x="12"
      y="11"
      width="24"
      height="27"
      rx="3"
      stroke={color}
      strokeWidth="2"
    />
    <Rect
      x="16"
      y="15"
      width="16"
      height="5"
      rx="1"
      stroke={color}
      strokeWidth="1.5"
    />
    <Rect
      x="16"
      y="23"
      width="16"
      height="11"
      rx="1"
      stroke={color}
      strokeWidth="1.5"
    />
  </Svg>
);

const ProjectAreaIcon = ({
  size = 34,
  color = '#20A596',
}: CustomIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <Path d="M8 18L24 7L40 18" stroke={color} strokeWidth="1.8" />
    <Path d="M12 17V34H36V17" stroke={color} strokeWidth="1.8" />
    <Path d="M18 34V23H30V34" stroke={color} strokeWidth="1.6" />
    <Path d="M22 34V27H26V34" stroke={color} strokeWidth="1.4" />
    <Path
      d="M5 12V39M3 15L5 12L7 15M3 36L5 39L7 36"
      stroke={color}
      strokeWidth="1.4"
    />
    <Path
      d="M43 12V39M41 15L43 12L45 15M41 36L43 39L45 36"
      stroke={color}
      strokeWidth="1.4"
    />
    <Path
      d="M10 43H38M13 41L10 43L13 45M35 41L38 43L35 45"
      stroke={color}
      strokeWidth="1.4"
    />
  </Svg>
);

const StatusIcon = ({
  size = 34,
  color = '#20A596',
}: CustomIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <Path
      d="M10 8H32L37 13V40H10Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <Path d="M32 8V14H37" stroke={color} strokeWidth="1.8" />
    <Path
      d="M16 20L19 23L25 16M16 30H31M16 35H28"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M29 16L39 6L43 10L33 20L28 22Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </Svg>
);

const OwnerIcon = ({
  size = 34,
  color = '#20A596',
}: CustomIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <Circle cx="24" cy="24" r="21" stroke={color} strokeWidth="1.8" />
    <Path d="M9 18H39M9 34H39" stroke={color} strokeWidth="1.3" />
    <Circle cx="22" cy="20" r="7" stroke={color} strokeWidth="1.7" />
    <Path
      d="M11 39C12 31 17 28 22 28C27 28 32 31 33 39"
      stroke={color}
      strokeWidth="1.7"
    />
    <Path d="M29 17H39V29H30" stroke={color} strokeWidth="1.5" />
    <Path d="M18 19H26M18 23H25" stroke={color} strokeWidth="1.2" />
  </Svg>
);

const AssignedToIcon = ({
  size = 34,
  color = '#20A596',
}: CustomIconProps) => (
  <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <Path d="M13 10H35V40H8V10H13Z" stroke={color} strokeWidth="1.8" />
    <Rect
      x="16"
      y="6"
      width="12"
      height="8"
      rx="2"
      stroke={color}
      strokeWidth="1.7"
    />
    <Path
      d="M14 20H30M14 25H27M14 30H24"
      stroke={color}
      strokeWidth="1.5"
    />
    <Circle
      cx="35"
      cy="34"
      r="9"
      fill="white"
      stroke={color}
      strokeWidth="1.8"
    />
    <Path
      d="M35 29V34L39 36"
      stroke={color}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </Svg>
);

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

const MyAssignmentsScreen = () => {
  const navigation = useNavigation<any>();

  const [activeTab, setActiveTab] = useState<AssignmentType>('Risk');

  // Filter records based on the selected tab.
  const filteredAssignments = assignmentData.filter(
    item => item.type === activeTab,
  );

  // ------------------------------------------------
  // RENDER INFORMATION
  // ------------------------------------------------

  const renderInfo = (
    Icon: React.ComponentType<CustomIconProps>,
    label: string,
    value: string,
  ) => (
    <View style={styles.infoItem}>
      <View style={styles.infoIcon}>
        <Icon size={30} color="#20A596" />
      </View>

      <View style={styles.infoTextContainer}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  // ------------------------------------------------
  // RENDER ASSIGNMENT CARD
  // ------------------------------------------------

  const renderCard = (item: Assignment) => (
    <View key={item.id} style={styles.assignmentCard}>
      {/* LEFT COLUMN */}
      <View style={styles.cardColumn}>
        {renderInfo(ProjectNameIcon, 'Project Name', item.projectName)}

        {renderInfo(ProjectAreaIcon, 'Project Area', item.projectArea)}

        {renderInfo(OwnerIcon, 'Owner', item.owner)}
      </View>

      {/* RIGHT COLUMN */}
      <View style={styles.cardColumn}>
        {renderInfo(TitleIcon, 'Title', item.title)}

        {renderInfo(StatusIcon, 'Status', item.status)}

        {renderInfo(AssignedToIcon, 'Assigned To', item.assignedTo)}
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
        {/* HEADER + TABS */}
        <View style={styles.header}>
          {/* TOP HEADER */}
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.headerButton}
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}>

              <ArrowLeft size={25} color={COLORS.white} />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>MY ASSIGNMENTS</Text>

            <View style={styles.headerActions}>
              <TouchableOpacity
                style={styles.headerButton}
                activeOpacity={0.7}
                onPress={() => {
                  console.log('Refresh assignments');
                }}>

                <RefreshCw size={22} color={COLORS.white} />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.headerButton}
                activeOpacity={0.7}
                onPress={() => {
                  console.log('Open assignment filters');
                }}>

                <Filter size={22} color={COLORS.white} />
              </TouchableOpacity>
            </View>
          </View>

          {/* CATEGORY TABS */}
          <View style={styles.tabsContainer}>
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
          </View>
        </View>

        {/* ASSIGNMENT LIST */}
        <View style={styles.content}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>

            {filteredAssignments.length > 0 ? (
              filteredAssignments.map(renderCard)
            ) : (
              <Text style={styles.emptyText}>
                No {activeTab.toLowerCase()} assignments found.
              </Text>
            )}
          </ScrollView>
        </View>

        {/* BOTTOM NAVIGATION */}
        <BottomNavigation
  activeTab="Home" // Screen ke according change karo
  onTabPress={tab => {
    const routes: Record<string, string> = {
      Home: 'Home',
      'My Projects': 'MyProjects',
      'My Approvals': 'MyApprovals',
      'My Assignments': 'MyAssignments',
    };

    const routeName = routes[tab];

    if (routeName) {
      navigation.navigate(routeName);
    }
  }}
/>
      </View>
    </SafeAreaView>
  );
};

export default MyAssignmentsScreen;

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
    height: 165,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 0,
  },

  topBar: {
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },

  headerButton: {
    width: 38,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    flex: 1,
    color: COLORS.white,
    fontSize: 17,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    textAlign: 'center',
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },

  // TABS
  tabsContainer: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
  },

  tab: {
    flex: 1,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  tabText: {
    color: COLORS.white,
    fontSize: 13,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },

  activeTabText: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
  },

  activeUnderline: {
    position: 'absolute',
    bottom: 12,
    width: '85%',
    height: 4,
    marginLeft: 10,
    backgroundColor: COLORS.white,
    borderRadius: 4,
  },

  // CONTENT
  content: {
    flex: 1,
    marginTop: -55,
    zIndex: 1,
  },

  scrollContent: {
    paddingHorizontal: 23,
    paddingTop: 0,
    paddingBottom: 15,
  },

  // ASSIGNMENT CARD
  assignmentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    borderWidth: 1,
    borderColor: '#E8ECEA',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  cardColumn: {
    flex: 1,
    gap: 20,
  },

  // INFORMATION ITEM
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingRight: 2,
  },

  infoIcon: {
    width: 30,
    marginRight: 7,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  infoTextContainer: {
    flex: 1,
  },

  infoLabel: {
    color: '#BEC6D0',
    fontSize: 12,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    marginBottom: 3,
  },

  infoValue: {
    color: '#333333',
    fontSize: 14,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    lineHeight: 19,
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
