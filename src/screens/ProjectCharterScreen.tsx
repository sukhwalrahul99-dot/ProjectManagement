
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {
  ArrowLeft,
  RefreshCw,
  ClipboardList,
  CircleCheck,
  BriefcaseBusiness,
  Code,
  Building2,
  Users,
  Star,
  Network,
  FolderKanban,
  Monitor,
  CalendarDays,
  Lightbulb,
  Target,
  UserRound,
  ChartNoAxesCombined,
  Layers,
  Settings,
} from 'lucide-react-native';

import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

const ProjectCharterScreen = () => {
  const navigation = useNavigation<any>();
  const {width} = useWindowDimensions();
  const [activeTab, setActiveTab] = useState('Project Summary');

  const smallScreen = width < 380;

  const summaryItems = [
    {label: 'Project Name', value: 'New 309020022d dd', icon: BriefcaseBusiness},
    {label: 'Project Code', value: 'PL/s2/2022/1.12', icon: Code},
    {label: 'Sector', value: 'Sector2', icon: Building2},
    {label: 'Department', value: 'Department4', icon: Network},
    {label: 'Project Sponsor', value: 'System Account', icon: Star},
    {label: 'PMO Project Manager', value: 'System Account', icon: Users},
    {label: 'Project Type', value: 'Project1', icon: Target},
    {label: 'Importance Category', value: 'ImportanceCategory1', icon: Layers},
    {label: 'Portfolio', value: 'Portfolio2', icon: FolderKanban},
    {label: 'Program', value: 'Program2', icon: Monitor},
    {label: 'Entity Type', value: 'EntityType2', icon: ClipboardList},
    {label: 'Entity', value: 'Entity2-2', icon: BriefcaseBusiness},
    {label: 'Project Manager', value: 'Tarunjeet Kalsi', icon: UserRound},
    {label: 'Department Manager', value: 'System Account', icon: Settings},
    {label: 'Portfolio Manager', value: 'System Account', icon: FolderKanban},
    {label: 'Aspirational KPIs', value: 'AspirationalKPIs1', icon: ChartNoAxesCombined},
    {
      label: 'Initiative Description',
      value: 'New 309020022d dd New 309020022d dd New 309020022d dd New 309020022d dd',
      icon: Lightbulb,
      fullWidth: true,
    },
    {label: 'Outcome KPIs', value: 'OutcomeKPIs1 test3', icon: Target},
    {label: 'Start Date', value: '22/09/2022', icon: CalendarDays},
  ];

  const otherItems = [
    {label: 'Project Status', value: 'In Progress', icon: CircleCheck},
    {label: 'Project Phase', value: 'Initiation', icon: Layers},
    {label: 'Planned Start Date', value: '22/09/2022', icon: CalendarDays},
    {label: 'Project Owner', value: 'System Account', icon: UserRound},
  ];

  const renderItem = (item: any, index: number) => {
    const ItemIcon = item.icon;

    return (
      <View
        key={`${item.label}-${index}`}
        style={[
          styles.detailItem,
          item.fullWidth && styles.fullWidthItem,
        ]}>
        <View style={styles.detailIcon}>
          <ItemIcon size={smallScreen ? 25 : 29} color={COLORS.primary} strokeWidth={1.5} />
        </View>

        <View style={styles.detailText}>
          <Text style={styles.detailLabel}>{item.label}</Text>
          <Text style={styles.detailValue}>{item.value}</Text>
        </View>
      </View>
    );
  };

  const displayedItems =
    activeTab === 'Project Summary' ? summaryItems : otherItems;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar  barStyle="light-content" />

      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => navigation.goBack()}>
              <ArrowLeft size={29} color={COLORS.white} />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Project Charter</Text>

            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => setActiveTab('Project Summary')}>
              <RefreshCw size={29} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.mainCard}>
            <View style={styles.projectHeader}>
              <View style={styles.projectIcon}>
                <BriefcaseBusiness size={34} color={COLORS.primary} />
              </View>

              <View style={styles.projectNameContainer}>
                <Text style={styles.projectNameLabel}>Project Name</Text>
                <Text style={styles.projectName}>New 309020022d dd</Text>
              </View>

              <View style={styles.actionIcons}>
                <View style={styles.blueAction}>
                  <ClipboardList size={27} color={COLORS.white} />
                </View>
                <View style={styles.goldAction}>
                  <CircleCheck size={27} color={COLORS.white} />
                </View>
              </View>
            </View>

            <View style={styles.tabContainer}>
              {['Project Summary', 'Other Detail'].map(tab => (
                <TouchableOpacity
                  key={tab}
                  style={styles.tab}
                  onPress={() => setActiveTab(tab)}>
                  <Text
                    style={[
                      styles.tabText,
                      activeTab === tab && styles.activeTabText,
                    ]}>
                    {tab}
                  </Text>
                  <View
                    style={[
                      styles.tabUnderline,
                      activeTab === tab && styles.activeUnderline,
                    ]}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.detailsGrid}>
              {displayedItems.map(renderItem)}
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default ProjectCharterScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    height: 150,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
  },
  headerRow: {
    height: 65,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerButton: {
    width: 42,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.white,
    fontSize: 23,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
    marginTop: -55,
  },
  scrollContent: {
    paddingHorizontal: 15,
    paddingBottom: 25,
  },
  mainCard: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingTop: 24,
    paddingBottom: 25,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.12,
    shadowRadius: 5,
  },
  projectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 165,
    paddingBottom: 22,
  },
  projectIcon: {
    width: 50,
    alignSelf: 'flex-start',
    paddingTop: 4,
  },
  projectNameContainer: {
    flex: 1,
    paddingRight: 5,
  },
  projectNameLabel: {
    fontSize: 20,
    color: '#AEB2B5',
    marginBottom: 12,
  },
  projectName: {
    fontSize: 23,
    color: '#111111',
    fontWeight: '500',
    lineHeight: 33,
  },
  actionIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  blueAction: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#078AC5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldAction: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#B6A65B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 65,
  },
  tabText: {
    fontSize: 16,
    color: '#111111',
  },
  activeTabText: {
    fontWeight: '600',
  },
  tabUnderline: {
    position: 'absolute',
    bottom: 0,
    height: 4,
    width: '100%',
    backgroundColor: 'transparent',
  },
  activeUnderline: {
    backgroundColor: COLORS.primary,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingTop: 25,
  },
  detailItem: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingRight: 8,
    paddingBottom: 25,
    minHeight: 83,
  },
  fullWidthItem: {
    width: '100%',
  },
  detailIcon: {
    width: 48,
    paddingTop: 2,
  },
  detailText: {
    flex: 1,
  },
  detailLabel: {
    color: '#A6A6A6',
    fontSize: 14,
    marginBottom: 6,
  },
  detailValue: {
    color: '#111111',
    fontSize: 15,
    lineHeight: 23,
  },
});
