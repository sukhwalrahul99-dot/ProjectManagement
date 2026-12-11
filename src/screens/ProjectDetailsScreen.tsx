
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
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
} from 'lucide-react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {projectService} from '../services/projectService';

const TEAL = '#009F91';

type Props = {
  navigation: any;
  route: {
    params: {
      projectId: string;
    };
  };
};

const ProjectDetailsScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const projectId = route.params?.projectId;
  

  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('Summary');
  const [showFullScope, setShowFullScope] = useState(false);

  const loadProject = async () => {
    try {
      setLoading(true);
      const result = await projectService.getProjectById(projectId);
      setProject(result);
    } catch (error) {
      console.log('Project Details Error:', error); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProject();
  }, [projectId]);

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
      icon: Building2,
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
      icon: UserRound,
    },
    {
      label: 'Project Sponsor',
      value: project?.projectSponsor,
      icon: Target,
    },
    {
      label: 'PMO Project Manager',
      value: project?.pmoProjectManager,
      icon: Users,
    },
    {
      label: 'Portfolio Manager',
      value: project?.portfolioManager,
      icon: BriefcaseBusiness,
    },
    {
      label: 'Aspirational KPIs',
      value: project?.aspirationalKPIs,
      icon: Target,
    },
  ];

  const renderDetail = (item: any, index: number) => {
    const Icon = item.icon;

    return (
      <View
        key={index}
        style={[
          styles.detailItem,
          item.full && styles.fullDetail,
        ]}>
        <Icon size={36} color="#55B8AA" strokeWidth={1.6} />

        <View style={styles.detailText}>
          <Text style={styles.detailLabel}>{item.label}</Text>
          <Text style={styles.detailValue}>
            {item.value || '-'}
          </Text>
        </View>
      </View>
    );
  };

  const renderTabContent = () => {
    if (selectedTab === 'Summary') {
      return (
        <View style={styles.detailsGrid}>
          {details.map(renderDetail)}
        </View>
      );
    }

    if (selectedTab === 'Schedule') {
      return (
        <View style={styles.tabContent}>
          <CalendarDays size={38} color="#55B8AA" />
          <Text style={styles.detailLabel}>Schedule Details</Text>
          <Text style={styles.detailValue}>
            Planned: {project?.planned ?? 0}%
          </Text>
          <Text style={styles.detailValue}>
            Completion: {project?.completion ?? 0}%
          </Text>
        </View>
      );
    }

    if (selectedTab === 'Risk') {
      return (
        <View style={styles.tabContent}>
          <ShieldAlert size={38} color="#55B8AA" />
          <Text style={styles.detailLabel}>Risk Details</Text>
          <Text style={styles.detailValue}>
            No risk details available.
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.tabContent}>
        <CircleAlert size={38} color="#55B8AA" />
        <Text style={styles.detailLabel}>Issue Details</Text>
        <Text style={styles.detailValue}>
          No issue details available.
        </Text>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={TEAL} />
      </SafeAreaView>
    );
  }

  if (!project) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text>Project not found.</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={{color: TEAL, marginTop: 12}}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const completion = Number(project.completion || 0);
  const planned = Number(project.planned || 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar  barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="white" size={30} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Project Details</Text>

        <TouchableOpacity onPress={loadProject}>
          <RefreshCw color="white" size={30} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>

        <View style={styles.mainCard}>
          {/* Project Overview */}
          <View style={styles.overview}>
            <View style={styles.overviewLeft}>
              <View style={styles.projectTitleRow}>
                <CircleDot size={42} color="#8CCFA8" fill="#8CCFA8" />
                <View style={{flex: 1}}>
                  <Text style={styles.greyLabel}>Project Name</Text>
                  <Text style={styles.projectName}>
                    {project.name}
                  </Text>
                </View>
              </View>

              <View style={styles.scopeRow}>
                <ClipboardList size={38} color="#55B8AA" />
                <View style={{flex: 1}}>
                  <Text style={styles.greyLabel}>Project Scope</Text>
                  <Text
                    numberOfLines={showFullScope ? undefined : 2}
                    style={styles.scopeText}>
                    {project.projectScope || '-'}
                  </Text>

                  {!!project.projectScope && (
                    <TouchableOpacity
                      onPress={() => setShowFullScope(!showFullScope)}>
                      <Text style={styles.moreText}>
                        {showFullScope ? 'less' : 'more'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>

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

              <View style={styles.legend}>
                <View style={styles.legendItem}>
                  <View style={[styles.dot, {backgroundColor: '#F47716'}]} />
                  <Text style={styles.legendText}>Completion</Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.dot, {backgroundColor: '#0875B9'}]} />
                  <Text style={styles.legendText}>Planned</Text>
                </View>
              </View>
              <Text style={styles.plannedText}>
                Planned: {planned}%
              </Text>
            </View>
          </View>

          {/* Tabs */}
          <View style={styles.tabBar}>
            {['Summary', 'Schedule', 'Risk', 'Issue'].map(tab => (
              <TouchableOpacity
                key={tab}
                style={styles.tab}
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
          </View>

          {/* Tab Content */}
          {renderTabContent()}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProjectDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FCF8',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FCF8',
  },
  header: {
    height: 115,
    backgroundColor: TEAL,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingBottom: 20,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '600',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 5,
    paddingBottom: 25,
  },
  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 25,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 3},
  },
  overview: {
    flexDirection: 'row',
    gap: 12,
    minHeight: 330,
  },
  overviewLeft: {
    flex: 1,
    gap: 32,
  },
  projectTitleRow: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
  },
  greyLabel: {
    color: '#B7B9BD',
    fontSize: 17,
    marginBottom: 10,
  },
  projectName: {
    color: '#111111',
    fontSize: 23,
    fontWeight: '500',
  },
  scopeRow: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
  },
  scopeText: {
    color: '#111111',
    fontSize: 17,
    lineHeight: 25,
  },
  moreText: {
    color: TEAL,
    fontSize: 18,
    fontWeight: '600',
    marginTop: 5,
  },
  progressArea: {
    width: 145,
    alignItems: 'center',
    paddingTop: 45,
  },
  progressTopText: {
    color: '#111111',
    fontSize: 16,
    marginBottom: 12,
  },
  progressOuter: {
    width: 125,
    height: 125,
    borderRadius: 63,
    borderWidth: 10,
    borderColor: '#D2D2D2',
    borderTopColor: '#F47716',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressInner: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 8,
    borderColor: '#D2D2D2',
    borderTopColor: '#0875B9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressPercent: {
    color: '#111111',
    fontSize: 17,
  },
  legend: {
    marginTop: 25,
    gap: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 15,
    height: 15,
    borderRadius: 8,
  },
  legendText: {
    color: '#111111',
    fontSize: 15,
  },
  plannedText: {
    color: '#888888',
    fontSize: 12,
    marginTop: 8,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: '#CCCCCC',
    marginTop: 15,
    marginBottom: 25,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 62,
  },
  tabText: {
    color: '#111111',
    fontSize: 17,
  },
  activeTabText: {
    fontWeight: '600',
  },
  activeLine: {
    position: 'absolute',
    bottom: 0,
    left: -20,
    right: -20,
    height: 5,
    backgroundColor: TEAL,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  detailItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 27,
  },
  fullDetail: {
    width: '100%',
  },
  detailText: {
    flex: 1,
  },
  detailLabel: {
    color: '#AEB0B4',
    fontSize: 15,
    marginBottom: 8,
  },
  detailValue: {
    color: '#111111',
    fontSize: 15,
    lineHeight: 22,
  },
  tabContent: {
    minHeight: 220,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
});
