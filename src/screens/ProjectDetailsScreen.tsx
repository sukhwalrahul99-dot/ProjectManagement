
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
import Svg, {Circle as SvgCircle} from 'react-native-svg';

import {
  Activity, ArrowLeft, BellRing, BookOpenCheck,
  Boxes, Briefcase, BriefcaseBusiness, Bug,
  Building, Building2, CalendarArrowUp, CalendarCheck,
  CalendarCheck2, CalendarClock, CalendarDays, CalendarRange,
  ChartNoAxesCombined, ChartPie, ChevronDown, CircleCheck,
  CircleDot, CircleGauge, ClipboardCheck, ClipboardList,
  ClipboardPlus, Compass, Contact, ContactRound,
  Factory, FileBadge, FileClock, FileCode,
  FilePenLine, Flag, FolderArchive, FolderKanban, FolderOpen,
  Gauge, HandHeart, Handshake, Hash,
  House, Landmark, Layers, Lightbulb,
  ListChecks, ListTodo, MapPinned, MessageSquareMore,
  MessageSquareText, Network, NotebookText, Paperclip,
  RefreshCw, ScrollText, Search, ShieldAlert,
  ShieldCheck, Star, Tags, Target,
  TrendingUp, TriangleAlert, UserCheck, UserCircle,
  UserCog, UserRound, Users, Wallet,
  Workflow,
} from 'lucide-react-native';

import {useNavigation, useRoute} from '@react-navigation/native';

import {projectService} from '../services/projectService';
import {projectAttachmentService} from '../services/projectAttachmentService';
import {riskService} from '../services/riskService';
import {issueService} from '../services/issueService';

import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

const TEAL = COLORS.primary;
const ICON_COLOR = '#55B8AA';
const ORANGE = '#F47716';
const BLUE = '#0875B9';
const GREY = '#D0D0D0';

type TabName = 'Summary' | 'Schedule' | 'Risk' | 'Issue';

const ProjectDetailsScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const {width: screenWidth} = useWindowDimensions();

  const projectId = route.params?.projectId;

  const [project, setProject] = useState<any>(null);
  const [attachments, setAttachments] = useState<any[]>([]);
  const [risks, setRisks] = useState<any[]>([]);
  const [issues, setIssues] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] =
    useState<TabName>('Summary');
  const [showFullScope, setShowFullScope] = useState(false);

  const [expandedScheduleRows, setExpandedScheduleRows] =
    useState<Record<string, boolean>>({});

  const isSmallScreen = screenWidth < 380;

  // Load project and attachments from SQLite
  const loadProject = useCallback(async () => {
    try {
      setLoading(true);

      if (!projectId) {
        setProject(null);
        setAttachments([]);
        setRisks([]);
        setIssues([]);
        return;
      }

      const result = projectService.getProjectById(projectId);

      const projectFiles =
        projectAttachmentService.getAttachmentsByProjectId(
          projectId,
        );
      const projectRisks = riskService.getRisksByProjectId(projectId);
      const projectIssues = issueService.getIssuesByProjectId(projectId);

      setProject(result);
      setAttachments(Array.isArray(projectFiles) ? projectFiles : []);
      setRisks(Array.isArray(projectRisks) ? projectRisks : []);
      setIssues(Array.isArray(projectIssues) ? projectIssues : []);

      console.log('Project Details Loaded:', result);
    } catch (error) {
      console.log('Project Details Error:', error);
      setProject(null);
      setAttachments([]);
      setRisks([]);
      setIssues([]);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadProject);
    return unsubscribe;
  }, [navigation, loadProject]);

  // Safe value formatting
  const displayValue = (value: any) => {
    if (
      value === null ||
      value === undefined ||
      String(value).trim() === ''
    ) {
      return '-';
    }

    return String(value);
  };

  // Progress values
  const getPercentage = (value: any) => {
    const number = Number(value);

    if (!Number.isFinite(number)) {
      return 0;
    }

    return Math.max(0, Math.min(100, number));
  };

  const completion = getPercentage(project?.completion);
  const planned = getPercentage(project?.planned);

  // All project details
  const details = [
    {
      label: 'Project Name',
      value: project?.name,
      icon: FolderKanban,
    },
    {
      label: 'Project Code',
      value: project?.projectCode,
      icon: Hash,
    },
    {
      label: 'Project Type',
      value: project?.projectType,
      icon: Tags,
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
      icon: FileCode,
    },
    {
      label: 'Entity Type',
      value: project?.entityType,
      icon: Building2,
    },
    {
      label: 'Entity',
      value: project?.entity,
      icon: Landmark,
    },
    {
      label: 'Sector',
      value: project?.sector,
      icon: Factory,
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
      icon: Contact,
    },
    {
      label: 'Project Sponsor',
      value: project?.projectSponsor,
      icon: Handshake,
    },
    {
      label: 'PMO Project Manager',
      value: project?.pmoProjectManager,
      icon: UserCog,
    },
    {
      label: 'Portfolio Manager',
      value: project?.portfolioManager,
      icon: Briefcase,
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
      icon: Flag,
    },
    {
      label: 'Project Status',
      value: project?.status,
      icon: CircleDot,
    },
    {
      label: 'Project State',
      value: project?.projectState,
      icon: Activity,
    },
    {
      label: 'Strategic Objective',
      value: project?.strategicObjective,
      icon: Compass,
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
      icon: CalendarCheck,
    },
    {
      label: 'Total Approval Budget',
      value: project?.budget,
      icon: Wallet,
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
      icon: TrendingUp,
      full: true,
    },
    {
      label: 'Problems / Challenges',
      value: project?.challenges,
      icon: ShieldAlert,
      full: true,
    },
  ];

  // Open locally saved project attachment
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

  // Render summary detail
  const renderDetail = (item: any, index: number) => {
    const Icon = item.icon;

    return (
      <View
        key={`${item.label}-${index}`}
        style={[
          styles.detailItem,
          {
            width: item.full ? '100%' : '48%',
          },
        ]}>
        <Icon
          size={isSmallScreen ? 24 : 24}
          color={ICON_COLOR}
          strokeWidth={1.6}
        />

        <View style={styles.detailText}>
          <Text style={styles.detailLabel}>
            {item.label}
          </Text>

          <Text style={styles.detailValue}>
            {displayValue(item.value)}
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

  // Toggle schedule task expansion
  const toggleScheduleRow = (id: string) => {
    setExpandedScheduleRows(previous => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  // Schedule content
  const renderSchedule = () => {
    // Screenshot sample data.
    // Replace with SQLite schedule records when available.
    const scheduleItems = [
      {
        id: '1',
        taskName: 'Scope',
        duration: '4d',
        startDate: '27/10/2023',
        expandable: true,
      },
      {
        id: '2',
        taskName: 'Analysis/Software Requirements',
        duration: '14d',
        startDate: '02/11/2023',
        expandable: true,
      },
      {
        id: '3',
        taskName: 'Design',
        duration: '15d',
        startDate: '22/11/2023',
        expandable: true,
      },
      {
        id: '4',
        taskName: 'Post Implementation Review',
        duration: '3d',
        startDate: '27/10/2023',
        expandable: true,
      },
      {
        id: '5',
        taskName: 'Software development template complete',
        duration: '0d',
        startDate: '31/10/2023',
        expandable: false,
      },
    ];

    return (
      <View style={styles.scheduleTable}>
        {/* Schedule Header */}
        <View style={styles.scheduleTableHeader}>
          <View style={styles.scheduleArrowColumn} />

          <View style={styles.scheduleTaskColumn}>
            <Text style={styles.scheduleHeaderText}>
              Task Name
            </Text>
          </View>

          <View style={styles.scheduleDurationColumn}>
            <Text style={styles.scheduleHeaderText}>
              Duration
            </Text>
          </View>

          <View style={styles.scheduleDateColumn}>
            <Text style={styles.scheduleHeaderText}>
              Start Date
            </Text>
          </View>
        </View>

        {/* Schedule Rows */}
        {scheduleItems.map(item => {
          const isExpanded =
            !!expandedScheduleRows[item.id];

          return (
            <View key={item.id}>
              <View style={styles.scheduleTableRow}>
                <TouchableOpacity
                  style={styles.scheduleArrowColumn}
                  activeOpacity={0.7}
                  disabled={!item.expandable}
                  onPress={() => toggleScheduleRow(item.id)}>
                  {item.expandable && (
                    <ChevronDown
                      size={24}
                      color={TEAL}
                      strokeWidth={3}
                      style={{
                        transform: [
                          {
                            rotate: isExpanded
                              ? '180deg'
                              : '0deg',
                          },
                        ],
                      }}
                    />
                  )}
                </TouchableOpacity>

                <View style={styles.scheduleTaskColumn}>
                  <Text style={styles.scheduleCellText}>
                    {item.taskName}
                  </Text>
                </View>

                <View style={styles.scheduleDurationColumn}>
                  <Text style={styles.scheduleCellText}>
                    {item.duration}
                  </Text>
                </View>

                <View style={styles.scheduleDateColumn}>
                  <Text style={styles.scheduleCellText}>
                    {item.startDate}
                  </Text>
                </View>
              </View>

              {isExpanded && (
                <View style={styles.scheduleExpandedContent}>
                  <Text style={styles.scheduleExpandedText}>
                    No additional task details available.
                  </Text>
                </View>
              )}
            </View>
          );
        })}
      </View>
    );
  };

  // Risk content - read from local SQLite.
  const renderRisk = () => (
    <View style={styles.recordsSection}>
      <View style={styles.recordsHeader}>
        <View style={styles.recordsTitleRow}>
          {/* <TriangleAlert size={24} color={ICON_COLOR} /> */}
          <Text style={styles.tabHeading}>Risk Details</Text>
        </View>
        <TouchableOpacity
          style={styles.addRecordButton}
          activeOpacity={0.8}
          onPress={() =>
            navigation.navigate('CreateRisk', {
              projectId: String(projectId),
              projectName: project?.name || '',
            })
          }>
          <Text style={styles.addRecordButtonText}>+ Add Risk</Text>
        </TouchableOpacity>
      </View>

      {risks.length === 0 ? (
        <View style={styles.emptyRecords}>
          <Text style={styles.emptyRecordsText}>
            No risks have been added to this project yet.
          </Text>
        </View>
      ) : (
        risks.map((risk, index) => {
          const fields = [
            {label: 'Project Name', value: risk.projectName || project?.name, icon: FolderKanban},
            {label: 'Title', value: risk.title, icon: NotebookText},
            {label: 'Description', value: risk.description, icon: FilePenLine, full: true},
            {label: 'Impact Description', value: risk.impactDescription, icon: ChartPie, full: true},
            {label: 'Project Area', value: risk.projectArea, icon: House},
            {label: 'Affected Deliverables', value: risk.affectedDeliverables, icon: Network},
            {label: 'Assigned To', value: risk.assignedTo, icon: ClipboardCheck},
            {label: 'Owner', value: risk.owner, icon: UserRound},
            {label: 'Likelihood Rating', value: risk.likelihoodRating, icon: Star},
            {label: 'Date Raised', value: risk.dateRaised, icon: CalendarDays},
            {label: 'Impact Rating', value: risk.impactRating, icon: HandHeart},
            {label: 'Risk Rating', value: risk.riskRating, icon: Gauge, rating: true},
            {label: 'Closing Date', value: risk.closingDate, icon: CalendarCheck2},
            {label: 'Relevant Issue', value: risk.relevantIssue, icon: Search},
            {label: 'Top Management Attention', value: risk.topManagementAttention ? 'Yes' : 'No', icon: UserCheck, full: true},
            {label: 'Mitigation Plan', value: risk.mitigationPlan, icon: ClipboardPlus, full: true},
            {label: 'Status', value: risk.status, icon: CircleDot},
            {label: 'Remarks', value: risk.remarks, icon: MessageSquareText, full: true},
          ];

          const rating = String(risk.riskRating || '').toLowerCase();
          const ratingColor =
            rating === 'critical' ? '#C62828' :
            rating === 'high' ? '#E65100' :
            rating === 'medium' ? '#D69E00' : '#008000';

          return (
            <View key={risk.id ?? `risk-${index}`} style={styles.riskCard}>
              <View style={styles.riskCardHeading}>
                <Text style={styles.riskCardTitle}>{displayValue(risk.title)}</Text>
                <Text style={styles.riskCardStatus}>{displayValue(risk.status)}</Text>
              </View>
              <View style={styles.riskGrid}>
                {fields.map((field, fieldIndex) => {
                  const Icon = field.icon;
                  return (
                    <View
                      key={`${field.label}-${fieldIndex}`}
                      style={[
                        styles.riskDetailItem,
                        {width: field.full ? '100%' : '48%'},
                      ]}>
                      <Icon
                       size={24}
                        color={ICON_COLOR}
                        strokeWidth={1.6}
                        style={styles.recordFieldIcon}
                      />
                      <View style={styles.riskDetailText}>
                        <Text style={styles.riskDetailLabel}>{field.label}</Text>
                        {field.rating ? (
                          <View style={[styles.riskRatingBadge, {backgroundColor: ratingColor}]}>
                            <Text style={styles.riskRatingText}>{displayValue(field.value)}</Text>
                          </View>
                        ) : (
                          <Text style={styles.riskDetailValue}>{displayValue(field.value)}</Text>
                        )}
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          );
        })
      )}
    </View>
  );

  // Issue content - read from local SQLite.
  const renderIssue = () => (
    <View style={styles.recordsSection}>
      <View style={styles.recordsHeader}>
        <View style={styles.recordsTitleRow}>
          {/* <Bug size={24} color={ICON_COLOR} /> */}
          <Text style={styles.tabHeading}>Issue Details</Text>
        </View>
        <TouchableOpacity
          style={styles.addRecordButton}
          activeOpacity={0.8}
          onPress={() =>
            navigation.navigate('CreateIssue', {
              projectId: String(projectId),
              projectName: project?.name || '',
            })
          }>
          <Text style={styles.addRecordButtonText}>+ Add Issue</Text>
        </TouchableOpacity>
      </View>

      {issues.length === 0 ? (
        <View style={styles.emptyRecords}>
          <Text style={styles.emptyRecordsText}>
            No issues have been added to this project yet.
          </Text>
        </View>
      ) : (
        issues.map((issue, index) => {
          const fields = [
            {label: 'Project Name', value: issue.projectName || project?.name, icon: FolderKanban},
            {label: 'Title', value: issue.title, icon: NotebookText},
            {label: 'Description', value: issue.description, icon: FilePenLine, full: true},
            {label: 'Impact Description', value: issue.impactDescription, icon: ChartPie, full: true},
            {label: 'Project Area', value: issue.projectArea, icon: House},
            {label: 'Affected Deliverables', value: issue.affectedDeliverables, icon: Network},
            {label: 'Assigned To', value: issue.assignedTo, icon: ClipboardCheck},
            {label: 'Owner', value: issue.owner, icon: UserRound},
            {label: 'Priority', value: issue.priority, icon: BellRing},
            {label: 'Date Raised', value: issue.dateRaised, icon: CalendarDays},
            {label: 'Due Date', value: issue.dueDate, icon: FileClock},
            {label: 'Resolution / Action Plan', value: issue.resolutionActionPlan, icon: ListTodo, full: true},
            {label: 'Related Risk', value: issue.relatedRisk, icon: ShieldCheck},
            {label: 'Closing Date', value: issue.closingDate, icon: CalendarCheck2},
            {label: 'Status', value: issue.status, icon: CircleDot},
            {label: 'Remarks', value: issue.remarks, icon: MessageSquareText, full: true},
          ];

          return (
            <View key={issue.id ?? `issue-${index}`} style={styles.issueCard}>
              <View style={styles.riskCardHeading}>
                <Text style={styles.riskCardTitle}>{displayValue(issue.title)}</Text>
                <Text style={styles.riskCardStatus}>{displayValue(issue.status)}</Text>
              </View>
              <View style={styles.riskGrid}>
                {fields.map((field, fieldIndex) => {
                  const Icon = field.icon;
                  return (
                    <View
                      key={`${field.label}-${fieldIndex}`}
                      style={[
                        styles.riskDetailItem,
                        {width: field.full ? '100%' : '48%'},
                      ]}>
                     <Icon
  size={24}
  color={ICON_COLOR}
  strokeWidth={1.6}
  style={styles.recordFieldIcon}
/>
                      <View style={styles.riskDetailText}>
                        <Text style={styles.riskDetailLabel}>{field.label}</Text>
                        <Text style={styles.riskDetailValue}>{displayValue(field.value)}</Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          );
        })
      )}

      <View style={styles.issueProjectInfo}>
        <Text style={styles.detailLabel}>Project Impact</Text>
        <Text style={styles.detailValue}>{displayValue(project?.projectImpact)}</Text>
        <Text style={[styles.detailLabel, {marginTop: SPACING.md}]}>
          Problems / Challenges
        </Text>
        <Text style={styles.detailValue}>{displayValue(project?.challenges)}</Text>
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

  // Loading state
  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar barStyle="light-content" />

        <ActivityIndicator size="large" color={TEAL} />
      </SafeAreaView>
    );
  }

  // Project not found
  if (!project) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar barStyle="light-content" />

        <Text style={styles.detailValue}>
          Project not found.
        </Text>

        <TouchableOpacity
          onPress={() => navigation.goBack()}>
          <Text style={styles.goBackText}>
            Go Back
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const tabWidth = (screenWidth - SPACING.lg * 2) / 4;

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top']}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}>
          <ArrowLeft color={COLORS.white} size={23} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Project Details
        </Text>

        <TouchableOpacity
          style={styles.headerButton}
          onPress={loadProject}>
          <RefreshCw color={COLORS.white} size={23} />
        </TouchableOpacity>
      </View>

      {/* Main Scroll */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled>

        {/* Main White Card */}
        <View style={styles.mainCard}>
          {/* Project Overview */}
          <View
            style={[
              styles.overview,
              isSmallScreen && styles.smallOverview,
            ]}>
            <View style={styles.overviewLeft}>
              {/* Project Name */}
              <View style={styles.projectTitleRow}>
                <View style={styles.statusCircle}>
                  <View style={styles.statusDot} />
                </View>

                <View style={styles.projectTitleText}>
                  <Text style={styles.greyLabel}>
                    Project Name
                  </Text>

                  <Text style={styles.projectName}>
                    {displayValue(project.name)}
                  </Text>
                </View>
              </View>

              {/* Project Scope */}
              <View style={styles.scopeRow}>
                <ScrollText
                  size={isSmallScreen ? 18 : 19}
                  color={ICON_COLOR}
                />

                <View style={styles.scopeContent}>
                  <Text style={styles.greyLabel}>
                    Project Scope
                  </Text>

                  <Text
                    numberOfLines={
                      showFullScope ? undefined : 2
                    }
                    style={styles.scopeText}>
                    {displayValue(project.projectScope)}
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

            {/* Completion and Planned Progress */}
            <View style={styles.progressArea}>
              <Text style={styles.progressTopText}>
                {completion}%
              </Text>

              <View style={styles.progressChart}>
                <Svg width={104} height={104} viewBox="0 0 104 104">
                  {/* Outer track: Completion */}
                  <SvgCircle
                    cx="52"
                    cy="52"
                    r="44"
                    stroke={GREY}
                    strokeWidth="7"
                    fill="none"
                  />
                  <SvgCircle
                    cx="52"
                    cy="52"
                    r="44"
                    stroke={ORANGE}
                    strokeWidth="7"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 44} ${2 * Math.PI * 44}`}
                    strokeDashoffset={
                      2 * Math.PI * 44 * (1 - completion / 100)
                    }
                    transform="rotate(-90 52 52)"
                  />

                  {/* Inner track: Planned */}
                  <SvgCircle
                    cx="52"
                    cy="52"
                    r="31"
                    stroke={GREY}
                    strokeWidth="6"
                    fill="none"
                  />
                  <SvgCircle
                    cx="52"
                    cy="52"
                    r="31"
                    stroke={BLUE}
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 31} ${2 * Math.PI * 31}`}
                    strokeDashoffset={
                      2 * Math.PI * 31 * (1 - planned / 100)
                    }
                    transform="rotate(-90 52 52)"
                  />
                </Svg>

                <View style={styles.progressCenter}>
                  <Text style={styles.progressPercent}>
                    {planned}%
                  </Text>
                </View>
              </View>

              <View style={styles.legend}>
                <View style={styles.legendItem}>
                  <View
                    style={[
                      styles.dot,
                      {backgroundColor: ORANGE},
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
                      {backgroundColor: BLUE},
                    ]}
                  />
                  <Text style={styles.legendText}>
                    Planned
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Tabs */}
          <ScrollView
            horizontal
            nestedScrollEnabled
            showsHorizontalScrollIndicator={false}
            style={styles.tabScroll}
            contentContainerStyle={styles.tabBar}>
            {(
              ['Summary', 'Schedule', 'Risk', 'Issue'] as TabName[]
            ).map(tab => (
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
                    selectedTab === tab &&
                      styles.activeTabText,
                  ]}>
                  {tab}
                </Text>

                {selectedTab === tab && (
                  <View style={styles.activeLine} />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Selected Tab Content */}
          <View style={styles.tabContentContainer}>
            {renderTabContent()}
          </View>

          {/* Project Attachments */}
          <View style={styles.attachmentsSection}>
            <View style={styles.attachmentsHeader}>
              <FolderArchive size={15} color={TEAL} />

              <Text style={styles.attachmentsTitle}>
                Project Attachments
              </Text>

              <Text style={styles.attachmentCount}>
                {attachments.length}
              </Text>
            </View>

            {attachments.length === 0 ? (
              <Text style={styles.noAttachmentsText}>
                No attachments available for this project.
              </Text>
            ) : (
              attachments.map((file, index) => (
                <View
                  key={file.id || `${file.fileUri}-${index}`}
                  style={styles.attachmentRow}>
                  <View style={styles.attachmentIcon}>
                    <Paperclip size={16} color={TEAL} />
                  </View>

                  <View style={styles.attachmentInfo}>
                    <Text
                      numberOfLines={2}
                      style={styles.attachmentName}>
                      {file.fileName || 'Attachment'}
                    </Text>

                    <Text style={styles.attachmentMeta}>
                      {file.fileSize
                        ? `${(
                            Number(file.fileSize) / 1024
                          ).toFixed(1)} KB`
                        : 'File'}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.openAttachmentButton}
                    activeOpacity={0.75}
                    onPress={() =>
                      handleOpenAttachment(file.fileUri)
                    }>
                    <Text style={styles.openAttachmentText}>
                      Open
                    </Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProjectDetailsScreen;

// Styles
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
    marginTop: -60,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 20,
  },

  // Main Card
  mainCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 14,
    elevation: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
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
    gap: 8,
    paddingBottom: 12,
    minHeight: 180,
  },

  smallOverview: {
    gap: 5,
  },

  overviewLeft: {
    flex: 1,
    gap: 15,
    minWidth: 0,
  },

  statusCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E5F3E9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusDot: {
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: '#60B77D',
  },

  projectTitleRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
  },

  projectTitleText: {
    flex: 1,
    minWidth: 0,
  },

  greyLabel: {
    color: COLORS.textSecondary,
    fontSize: 15,
    marginBottom: 5,
  },

  projectName: {
    color: COLORS.textPrimary,
    fontSize: 19,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    lineHeight: 25,
  },

  scopeRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
  },

  scopeContent: {
    flex: 1,
    minWidth: 0,
  },

  scopeText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    lineHeight: 20,
  },

  moreText: {
    color: TEAL,
    fontSize: 14,
    marginTop: 4,
  },

  // Progress
  progressArea: {
    width: 150,
    alignItems: 'center',
    paddingTop: 0,
  },

  progressChart: {
    width: 104,
    height: 104,
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressTopText: {
    alignSelf: 'flex-end',
    color: COLORS.textPrimary,
    fontSize: 13,
    marginRight: 10,
    marginBottom: 2,
  },

  progressOuter: {
    width: 104,
    height: 104,
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressInner: {
    width: 74,
    height: 74,
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressCenter: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressPercent: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },

  // Legend
  legend: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  dot: {
    width: 12,
    height: 12,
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
    marginTop: 0,
    marginBottom: 9,
    flexGrow: 0,
  },

  tabBar: {
    flexDirection: 'row',
  },

  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 45,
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

  // Tab Content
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
    gap: 6,
    marginBottom: 15,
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
    marginBottom: 4,
    flexWrap: 'wrap',
  },

  detailValue: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.body,
    lineHeight: 20,
    flexWrap: 'wrap',
  },

  // Schedule Table
  scheduleTable: {
    width: '100%',
    backgroundColor: '#EDF8F6',
    overflow: 'hidden',
  },

  scheduleTableHeader: {
    minHeight: 54,
    backgroundColor: TEAL,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
  },

  scheduleArrowColumn: {
    width: '9%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  scheduleTaskColumn: {
    width: '37%',
    justifyContent: 'center',
    paddingRight: 5,
  },

  scheduleDurationColumn: {
    width: '22%',
    justifyContent: 'center',
  },

  scheduleDateColumn: {
    width: '32%',
    justifyContent: 'center',
  },

  scheduleHeaderText: {
    color: COLORS.white,
    fontSize: 13,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },

  scheduleTableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 62,
    paddingVertical: 8,
    backgroundColor: '#EDF8F6',
  },

  scheduleCellText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    lineHeight: 18,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
  },

  scheduleExpandedContent: {
    backgroundColor: '#E2F2EF',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  scheduleExpandedText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.label,
  },

  // Icon spacing for Risk and Issue detail fields
  recordFieldIcon: {
    width: 24,
    minWidth: 24,
    marginTop: 2,
  },

  // Risk Card
  // Risk Details Card
riskCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    paddingHorizontal: 14,
    paddingVertical: 18,
    elevation: 1,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 3,
    shadowOffset: {
      width: 0,
      height: 1,
    },
  },

riskGrid: {
  width: '100%',
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
},

riskDetailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginBottom: 20,
    paddingRight: 4,
    minWidth: 0,
  },

riskDetailText: {
  flex: 1,
  minWidth: 0,
},

riskDetailLabel: {
    color: '#AEB2B8',
    fontSize: 13,
    marginBottom: 5,
  },

riskDetailValue: {
    color: '#171717',
    fontSize: 15,
    lineHeight: 21,
  },

riskRatingBadge: {
    backgroundColor: '#008000',
    width: 92,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },

riskRatingText: {
    color: COLORS.white,
    fontSize: 13,
    textAlign: 'center',
  },
  // Risk and Issue record sections
  recordsSection: {
    width: '100%',
    paddingVertical: SPACING.sm,
    gap: SPACING.md,
  },
  recordsHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  recordsTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  addRecordButton: {
    backgroundColor: TEAL,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 9,
  },
  addRecordButtonText: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.fontSize.label,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },
  emptyRecords: {
    width: '100%',
    padding: SPACING.lg,
    borderRadius: 12,
    backgroundColor: '#F2F7F6',
    alignItems: 'center',
  },
  emptyRecordsText: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.body,
    textAlign: 'center',
  },
  riskCardHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  riskCardTitle: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.body,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },
  riskCardStatus: {
    color: TEAL,
    fontSize: TYPOGRAPHY.fontSize.label,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },
  issueCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginBottom: SPACING.sm,
  },
  issueProjectInfo: {
    width: '100%',
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  // Issue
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

  issueItem: {
    width: '100%',
    marginTop: SPACING.md,
  },

  // Attachments
  attachmentsSection: {
    width: '100%',
    marginTop: 14,
    paddingTop: 12,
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
    padding: 10,
    marginBottom: 7,
    borderRadius: 12,
    backgroundColor: '#F0F2F4',
    gap: SPACING.md,
  },

  attachmentIcon: {
    width: 34,
    height: 34,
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
