
import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  useWindowDimensions,
  Alert,
  Linking,
} from 'react-native';

import {SafeAreaView} from 'react-native-safe-area-context';

import {
  ArrowLeft,
  RefreshCw,
  CircleDot,
  ClipboardList,
  Users,
  Lightbulb,
  BriefcaseBusiness,
  Building2,
  UserRound,
  Target,
  CalendarDays,
  ShieldAlert,
  CircleAlert,
  FileText,
  Layers,
  ChartNoAxesCombined,
} from 'lucide-react-native';

import {useNavigation, useRoute} from '@react-navigation/native';

import {projectService} from '../services/projectService';
import {projectAttachmentService} from '../services/projectAttachmentService';

import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

const TEAL = COLORS.primary;

const ProjectDetailsScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const {width: screenWidth} = useWindowDimensions();

  const projectId = route.params?.projectId;

  const [project, setProject] = useState<any>(null);
  const [attachments, setAttachments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('Summary');
  const [showFullScope, setShowFullScope] = useState(false);

  const isSmallScreen = screenWidth < 380;

  // Load project from SQLite
  const loadProject = useCallback(async () => {
    try {
      setLoading(true);

      if (!projectId) {
        setProject(null);
        setAttachments([]);
        return;
      }

      const result = projectService.getProjectById(projectId);
      const projectFiles = projectAttachmentService.getAttachmentsByProjectId(projectId);

      setProject(result);
      setAttachments(Array.isArray(projectFiles) ? projectFiles : []);
      console.log('Project Details Loaded:', result);
    } catch (error) {
      console.log('Project Details Error:', error);
      setProject(null);
      setAttachments([]);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    loadProject();
  }, [loadProject]);

  // All project details
  const details = [
    {
      label: 'Project Name',
      value: project?.name,
      icon: ClipboardList,
    },
    {
      label: 'Project Code',
      value: project?.projectCode,
      icon: FileText,
    },
    {
      label: 'Project Type',
      value: project?.projectType,
      icon: Users,
    },
    {
      label: 'Importance Category',
      value: project?.importanceCategory,
      icon: Layers,
    },
    {
      label: 'Initiative Description',
      value: project?.initiativeDescription,
      icon: Lightbulb,
      full: true,
    },
    {
      label: 'Portfolio',
      value: project?.portfolio,
      icon: BriefcaseBusiness,
    },
    {
      label: 'Program',
      value: project?.program,
      icon: FileText,
    },
    {
      label: 'Entity Type',
      value: project?.entityType,
      icon: Building2,
    },
    {
      label: 'Entity',
      value: project?.entity,
      icon: Building2,
    },
    {
      label: 'Sector',
      value: project?.sector,
      icon: Building2,
    },
    {
      label: 'Department',
      value: project?.department,
      icon: Users,
    },
    {
      label: 'Project Manager',
      value: project?.owner,
      icon: UserRound,
    },
    {
      label: 'Department Manager',
      value: project?.departmentManager,
      icon: Users,
    },
    {
      label: 'Project Sponsor',
      value: project?.projectSponsor,
      icon: UserRound,
    },
    {
      label: 'PMO Project Manager',
      value: project?.pmoProjectManager,
      icon: UserRound,
    },
    {
      label: 'Portfolio Manager',
      value: project?.portfolioManager,
      icon: BriefcaseBusiness,
    },
    {
      label: 'Aspirational KPIs',
      value: project?.aspirationalKPIs,
      icon: ChartNoAxesCombined,
      full: true,
    },
    {
      label: 'Project Phase',
      value: project?.phase,
      icon: Target,
    },
    {
      label: 'Project Status',
      value: project?.status,
      icon: CircleDot,
    },
    {
      label: 'Project State',
      value: project?.projectState,
      icon: CircleDot,
    },
    {
      label: 'Strategic Objective',
      value: project?.strategicObjective,
      icon: Lightbulb,
      full: true,
    },
    {
      label: 'Top Priority Project',
      value: project?.topPriority,
      icon: Target,
    },
    {
      label: 'Start Date',
      value: project?.startDate,
      icon: CalendarDays,
    },
    {
      label: 'Finish Date',
      value: project?.finishDate,
      icon: CalendarDays,
    },
    {
      label: 'Total Approval Budget',
      value: project?.budget,
      icon: FileText,
    },
    {
      label: 'Project Scope',
      value: project?.projectScope,
      icon: ClipboardList,
      full: true,
    },
    {
      label: 'Project Impact',
      value: project?.projectImpact,
      icon: Target,
      full: true,
    },
    {
      label: 'Problems / Challenges',
      value: project?.challenges,
      icon: ShieldAlert,
      full: true,
    },
  ];

  // Open a locally saved project attachment
  const handleOpenAttachment = async (fileUri: string) => {
    try {
      await Linking.openURL(fileUri);
    } catch (error) {
      console.log('Open Attachment Error:', error);
      Alert.alert(
        'Unable to open file',
        'This file may not have a compatible app installed on your device.',
      );
    }
  };

  // Render one detail item
  const renderDetail = (item: any, index: number) => {
    const Icon = item.icon;

    const displayValue =
      item.value !== null &&
      item.value !== undefined &&
      String(item.value).trim() !== ''
        ? String(item.value)
        : '-';

    return (
      <View
        key={`${item.label}-${index}`}
        style={[
          styles.detailItem,
          {width: item.full ? '100%' : '48%'},
        ]}>
        <Icon
          size={isSmallScreen ? 27 : 34}
          color="#55B8AA"
          strokeWidth={1.6}
        />

        <View style={styles.detailText}>
          <Text style={styles.detailLabel}>
            {item.label}
          </Text>

          <Text style={styles.detailValue}>
            {displayValue}
          </Text>
        </View>
      </View>
    );
  };

  // Summary content
  const renderSummary = () => (
    <View style={styles.detailsGrid}>
      {details.map(renderDetail)}
    </View>
  );

  // Schedule content
  const renderSchedule = () => {
    const scheduleItems = [
      {
        label: 'Start Date',
        value: project?.startDate,
      },
      {
        label: 'Finish Date',
        value: project?.finishDate,
      },
      {
        label: 'Planned',
        value: `${project?.planned ?? 0}%`,
      },
      {
        label: 'Completion',
        value: `${project?.completion ?? 0}%`,
      },
      {
        label: 'Budget',
        value: project?.budget ?? 0,
      },
    ];

    return (
      <View style={styles.tabContent}>
        <CalendarDays size={38} color="#55B8AA" />

        <Text style={styles.tabHeading}>
          Schedule Details
        </Text>

        <View style={styles.scheduleDetails}>
          {scheduleItems.map((item, index) => (
            <View key={index} style={styles.scheduleItem}>
              <Text style={styles.detailLabel}>
                {item.label}
              </Text>

              <Text style={styles.detailValue}>
                {item.value !== null && item.value !== undefined
                  ? String(item.value)
                  : '-'}
              </Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  // Risk content
  const renderRisk = () => (
    <View style={styles.tabContent}>
      <ShieldAlert size={38} color="#55B8AA" />

      <Text style={styles.tabHeading}>
        Risk Details
      </Text>

      <Text style={styles.detailValue}>
        No risk details available.
      </Text>
    </View>
  );

  // Issue content
  const renderIssue = () => (
    <View style={styles.tabContent}>
      <CircleAlert size={38} color="#55B8AA" />

      <Text style={styles.tabHeading}>
        Issue Details
      </Text>

      <View style={styles.issueItem}>
        <Text style={styles.detailLabel}>
          Project Impact
        </Text>

        <Text style={styles.detailValue}>
          {project?.projectImpact || '-'}
        </Text>
      </View>

      <View style={styles.issueItem}>
        <Text style={styles.detailLabel}>
          Problems / Challenges
        </Text>

        <Text style={styles.detailValue}>
          {project?.challenges || '-'}
        </Text>
      </View>
    </View>
  );

  // Selected tab content
  const renderTabContent = () => {
    switch (selectedTab) {
      case 'Summary':
        return renderSummary();

      case 'Schedule':
        return renderSchedule();

      case 'Risk':
        return renderRisk();

      case 'Issue':
        return renderIssue();

      default:
        return renderSummary();
    }
  };

  // Loading
  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar
         
          barStyle="light-content"
        />

        <ActivityIndicator size="large" color={TEAL} />
      </SafeAreaView>
    );
  }

  // Project not found
  if (!project) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar
       //   backgroundColor={TEAL}
          barStyle="light-content"
        />

        <Text style={styles.detailValue}>
          Project not found.
        </Text>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.goBackText}>
            Go Back
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const completion = Math.max(
    0,
    Math.min(100, Number(project.completion || 0)),
  );

  const planned = Math.max(
    0,
    Math.min(100, Number(project.planned || 0)),
  );

  const tabWidth = (screenWidth - SPACING.lg * 4) / 3;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar
       // backgroundColor={TEAL}
        barStyle="light-content"
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}>
          <ArrowLeft color={COLORS.white} size={30} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Project Details
        </Text>

        <TouchableOpacity
          style={styles.headerButton}
          onPress={loadProject}>
          <RefreshCw color={COLORS.white} size={28} />
        </TouchableOpacity>
      </View>

      {/* Main Vertical Scroll */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled>

        {/* Main White Card - All content stays inside */}
        <View style={styles.mainCard}>

          {/* Project Overview */}
          <View
            style={[
              styles.overview,
              isSmallScreen && styles.smallOverview,
            ]}>

            {/* Left Section */}
            <View style={styles.overviewLeft}>

              {/* Project Name */}
              <View style={styles.projectTitleRow}>
                <CircleDot
                  size={40}
                  color="#8CCFA8"
                  fill="#8CCFA8"
                />

                <View style={styles.projectTitleText}>
                  <Text style={styles.greyLabel}>
                    Project Name
                  </Text>

                  <Text style={styles.projectName}>
                    {project.name || '-'}
                  </Text>
                </View>
              </View>

              {/* Project Scope */}
              <View style={styles.scopeRow}>
                <ClipboardList
                  size={isSmallScreen ? 30 : 36}
                  color="#55B8AA"
                />

                <View style={styles.scopeContent}>
                  <Text style={styles.greyLabel}>
                    Project Scope
                  </Text>

                  <Text
                    numberOfLines={showFullScope ? undefined : 2}
                    style={styles.scopeText}>
                    {project.projectScope || '-'}
                  </Text>

                  {!!project.projectScope && (
                    <TouchableOpacity
                      onPress={() =>
                        setShowFullScope(!showFullScope)
                      }>
                      <Text style={styles.moreText}>
                        {showFullScope ? 'less' : 'more'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>

            {/* Right Progress Section */}
            <View style={styles.progressArea}>
              <Text style={styles.progressTopText}>
                {completion} %
              </Text>

              <View style={styles.progressOuter}>
                <View style={styles.progressInner}>
                  <View style={styles.progressCenter}>
                    <Text style={styles.progressPercent}>
                      {completion}%
                    </Text>
                  </View>
                </View>
              </View>

              {/* Completion and Planned */}
              <View style={styles.legend}>
                <View style={styles.legendItem}>
                  <View
                    style={[
                      styles.dot,
                      {backgroundColor: '#F47716'},
                    ]}
                  />

                  <Text style={styles.legendText}>
                    Completion
                  </Text>
                </View>

                <View style={styles.legendItem}>
                  <View
                    style={[
                      styles.dot,
                      {backgroundColor: '#0875B9'},
                    ]}
                  />

                  <Text style={styles.legendText}>
                    Planned
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Horizontal Tabs */}
          <ScrollView
            horizontal
            nestedScrollEnabled
            showsHorizontalScrollIndicator={false}
            style={styles.tabScroll}
            contentContainerStyle={styles.tabBar}>

            {['Summary', 'Schedule', 'Risk', 'Issue'].map(tab => (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.tab,
                  {width: tabWidth},
                ]}
                activeOpacity={0.7}
                onPress={() => setSelectedTab(tab)}>

                <Text
                  style={[
                    styles.tabText,
                    selectedTab === tab && styles.activeTabText,
                  ]}>
                  {tab}
                </Text>

                {selectedTab === tab && (
                  <View style={styles.activeLine} />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Selected Tab Content - Inside Main Card */}
          <View style={styles.tabContentContainer}>
            {renderTabContent()}
          </View>

          {/* Project Attachments */}
          <View style={styles.attachmentsSection}>
            <View style={styles.attachmentsHeader}>
              <FileText size={23} color={TEAL} />
              <Text style={styles.attachmentsTitle}>Project Attachments</Text>
              <Text style={styles.attachmentCount}>{attachments.length}</Text>
            </View>

            {attachments.length === 0 ? (
              <Text style={styles.noAttachmentsText}>No attachments available for this project.</Text>
            ) : (
              attachments.map((file, index) => (
                <View key={file.id || `${file.fileUri}-${index}`} style={styles.attachmentRow}>
                  <View style={styles.attachmentIcon}>
                    <FileText size={22} color={TEAL} />
                  </View>
                  <View style={styles.attachmentInfo}>
                    <Text numberOfLines={2} style={styles.attachmentName}>
                      {file.fileName || 'Attachment'}
                    </Text>
                    <Text style={styles.attachmentMeta}>
                      {file.fileSize ? `${(Number(file.fileSize) / 1024).toFixed(1)} KB` : 'File'}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.openAttachmentButton}
                    activeOpacity={0.75}
                    onPress={() => handleOpenAttachment(file.fileUri)}>
                    <Text style={styles.openAttachmentText}>Open</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </View>

        </View>
        {/* Main White Card End */}

      </ScrollView>
      {/* Main Vertical Scroll End */}
    </SafeAreaView>
  );
};

export default ProjectDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
     
  },

  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },

  // Header
  header: {
    height: 165,
    backgroundColor: TEAL,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    borderBottomLeftRadius: 65,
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
    color: COLORS.white,
    fontSize: TYPOGRAPHY.fontSize.heading,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    marginTop: SPACING.sm,
  },

  goBackText: {
    color: TEAL,
    marginTop: SPACING.md,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },

  // Outer Scroll
  scrollView: {
    flex: 1,
    marginTop: -80,
  },

  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },

  // Main Card
  mainCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 22,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xl,
    elevation: 5,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  // Overview
  overview: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.md,
    paddingBottom: SPACING.xl,
    minHeight: 300,
  },

  smallOverview: {
    gap: SPACING.sm,
  },

  overviewLeft: {
    flex: 1,
    gap: SPACING.xxl,
    minWidth: 0,
  },

  projectTitleRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    alignItems: 'flex-start',
  },

  projectTitleText: {
    flex: 1,
    minWidth: 0,
  },

  greyLabel: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.title,
    marginBottom: SPACING.sm,
  },

  projectName: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.heading,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    lineHeight: 32,
  },

  scopeRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    alignItems: 'flex-start',
  },

  scopeContent: {
    flex: 1,
    minWidth: 0,
  },

  scopeText: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.body,
    lineHeight: 25,
  },

  moreText: {
    color: TEAL,
    fontSize: TYPOGRAPHY.fontSize.body,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    marginTop: SPACING.sm,
  },

  // Progress
  progressArea: {
    width: 125,
    alignItems: 'center',
    paddingTop: 0,
  },

  progressTopText: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.body,
    marginBottom: SPACING.md,
  },

  progressOuter: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 8,
    borderColor: COLORS.border,
    borderTopColor: '#F47716',
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressInner: {
    width: 74,
    height: 74,
    borderRadius: 37,
    borderWidth: 6,
    borderColor: COLORS.border,
    borderTopColor: '#0875B9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressPercent: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.body,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },

  // Legend
  legend: {
    marginTop: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  dot: {
    width: 11,
    height: 11,
    borderRadius: 6,
  },

  legendText: {
    color: COLORS.textPrimary,
    fontSize: 11,
  },

  // Tabs
  tabScroll: {
    borderTopWidth: 1,
    borderColor: COLORS.border,
    marginTop: -70,
    marginBottom: SPACING.xl,
    flexGrow: 0,
  },

  tabBar: {
    flexDirection: 'row',
  },

  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 58,
  },

  tabText: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.body,
  },

  activeTabText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },

  activeLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 5,
    backgroundColor: TEAL,
  },

  // Tab Content Container
  tabContentContainer: {
    width: '100%',
    backgroundColor: COLORS.white,
  },

  // Summary Grid
  detailsGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  detailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
    paddingRight: SPACING.xs,
    minWidth: 0,
  },

  detailText: {
    flex: 1,
    minWidth: 0,
  },

  detailLabel: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.label,
    marginBottom: SPACING.sm,
    flexWrap: 'wrap',
  },

  detailValue: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.body,
    lineHeight: 23,
    flexWrap: 'wrap',
  },

  // Schedule / Risk / Issue
  tabContent: {
    width: '100%',
    minHeight: 220,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.lg,
  },

  tabHeading: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.title,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },

  scheduleDetails: {
    width: '100%',
    gap: SPACING.lg,
    marginTop: SPACING.md,
  },

  scheduleItem: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: SPACING.md,
  },

  issueItem: {
    width: '100%',
    marginTop: SPACING.md,
  },

  // Project Attachments
  attachmentsSection: {
    width: '100%',
    marginTop: SPACING.xl,
    paddingTop: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  attachmentsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  attachmentsTitle: {
    flex: 1,
    color: COLORS.textPrimary,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: TYPOGRAPHY.fontSize.title,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
  attachmentCount: {
    minWidth: 25,
    textAlign: 'center',
    color: TEAL,
    fontSize: TYPOGRAPHY.fontSize.label,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },
  noAttachmentsText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.body,
    paddingVertical: SPACING.md,
  },
  attachmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderRadius: 12,
    backgroundColor: '#F0F2F4',
    gap: SPACING.md,
  },
  attachmentIcon: {
    width: 38,
    height: 38,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  attachmentInfo: {
    flex: 1,
    minWidth: 0,
  },
  attachmentName: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.body,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },
  attachmentMeta: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.label,
    marginTop: 4,
  },
  openAttachmentButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    backgroundColor: TEAL,
  },
  openAttachmentText: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.fontSize.label,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },
});
