
// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   StatusBar,
//   useWindowDimensions,
// } from 'react-native';

// import {SafeAreaView} from 'react-native-safe-area-context';

// import {
//   ArrowLeft,
//   RefreshCw,
//   Filter,
//   ClipboardList,
//   UserRound,
//   Factory,
//   Network,
//   FilePenLine,
//   ListChecks,
// } from 'lucide-react-native';

// import BottomNavigation from '../components/BottomNavigation';
// import COLORS from '../theme/colors';
// import TYPOGRAPHY from '../theme/typography';
// import SPACING from '../theme/spacing';

// const TEAL = '#009F91';

// const tabs = ['All', 'Initiation', 'Planning', 'Execution', 'Closing'];

// const projects = [
//   {
//     id: '1',
//     name: '04',
//     owner: 'System Account',
//     sector: 'Sector1',
//     department: 'Department1',
//     phase: 'Initiation',
//     status: '',
//     planned: 0,
//     completion: 0,
//   },
//   {
//     id: '2',
//     name: '144',
//     owner: 'System Account',
//     sector: '',
//     department: '',
//     phase: '',
//     status: '',
//     planned: 0,
//     completion: 0,
//   },
//   {
//     id: '3',
//     name: 'Project 03',
//     owner: 'System Account',
//     sector: 'Sector2',
//     department: 'Department2',
//     phase: 'Planning',
//     status: 'In Progress',
//     planned: 40,
//     completion: 20,
//   },
// ];

// const ProjectInfo = ({
//   icon,
//   label,
//   value,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   value: string;
// }) => (
//   <View style={styles.infoItem}>
//     <View style={styles.infoIcon}>{icon}</View>

//     <View style={styles.infoTextContainer}>
//       <Text style={styles.infoLabel}>{label}</Text>
//       <Text style={styles.infoValue}>{value || ' '}</Text>
//     </View>
//   </View>
// );

// const ProgressItem = ({
//   label,
//   value,
// }: {
//   label: string;
//   value: number;
// }) => (
//   <View style={styles.progressContainer}>
//     <View style={styles.progressHeader}>
//       <Text style={styles.progressLabel}>{label}</Text>
//       <Text style={styles.progressValue}>{value}%</Text>
//     </View>

//     <View style={styles.progressBackground}>
//       <View
//         style={[
//           styles.progressFill,
//           {width: `${Math.min(100, Math.max(0, value))}%`},
//         ]}
//       />
//     </View>
//   </View>
// );

// const ProjectCard = ({item}: {item: (typeof projects)[number]}) => (
//   <TouchableOpacity activeOpacity={0.95} style={styles.card}>
//     <View style={styles.infoGrid}>
//       <ProjectInfo
//         icon={<ClipboardList size={31} color={TEAL} strokeWidth={1.6} />}
//         label="Project Name"
//         value={item.name}
//       />

//       <ProjectInfo
//         icon={<UserRound size={31} color={TEAL} strokeWidth={1.6} />}
//         label="Owner"
//         value={item.owner}
//       />

//       <ProjectInfo
//         icon={<Factory size={31} color={TEAL} strokeWidth={1.6} />}
//         label="Sector"
//         value={item.sector}
//       />

//       <ProjectInfo
//         icon={<Network size={31} color={TEAL} strokeWidth={1.6} />}
//         label="Department"
//         value={item.department}
//       />

//       <ProjectInfo
//         icon={<FilePenLine size={31} color={TEAL} strokeWidth={1.6} />}
//         label="Project Phase"
//         value={item.phase}
//       />

//       <ProjectInfo
//         icon={<ListChecks size={31} color={TEAL} strokeWidth={1.6} />}
//         label="Project Status"
//         value={item.status}
//       />
//     </View>

//     <View style={styles.cardDivider} />

//     <ProgressItem label="Planned Completion" value={item.planned} />
//     <ProgressItem label="Completion" value={item.completion} />
//   </TouchableOpacity>
// );

// const MyProjectsScreen = ({navigation}: any) => {
//   const [selectedTab, setSelectedTab] = useState('All');
//   const {width} = useWindowDimensions();

//   const isSmallScreen = width < 380;

//   const filteredProjects =
//     selectedTab === 'All'
//       ? projects
//       : projects.filter(item => item.phase === selectedTab);

//   return (
//     <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
//       <StatusBar  barStyle="light-content" />

//       {/* Header */}
//       <View style={styles.header}>
//         <View style={styles.topBar}>
//           <TouchableOpacity
          
//             onPress={() => navigation?.goBack?.()}
//             style={styles.headerButton}>
//             <ArrowLeft size={32} color="#FFFFFF" strokeWidth={1.8} />
//           </TouchableOpacity>

//           <Text style={styles.headerTitle}>MY PROJECTS</Text>

//           <View style={styles.headerActions}>
//             <TouchableOpacity
//               style={styles.headerButton}
//               onPress={() => setSelectedTab('All')}>
//               <RefreshCw size={31} color="#FFFFFF" strokeWidth={2} />
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.headerButton}>
//               <Filter size={30} color="#FFFFFF" strokeWidth={1.8} />
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Project Tabs */}
//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.tabContainer}>
//           {tabs.map(tab => (
//             <TouchableOpacity
//               key={tab}
//               style={styles.tab}
//               onPress={() => setSelectedTab(tab)}>
//               <Text
//                 style={[
//                   styles.tabText,
//                   selectedTab === tab && styles.activeTabText,
//                   isSmallScreen && styles.smallTabText,
//                 ]}>
//                 {tab}
//               </Text>

//               {selectedTab === tab && (
//                 <View style={styles.activeIndicator} />
//               )}
//             </TouchableOpacity>
//           ))}
//         </ScrollView>
//       </View>

//       {/* Project List */}
//       <View style={styles.content}>
//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={styles.projectList}>
//           {filteredProjects.length > 0 ? (
//             filteredProjects.map(item => (
//               <ProjectCard key={item.id} item={item} />
//             ))
//           ) : (
//             <Text style={styles.emptyText}>
//               No projects available
//             </Text>
//           )}
//         </ScrollView>
//       </View>

//       {/* Bottom Navigation */}
//       <BottomNavigation
//         activeTab="My Projects"
//         onTabPress={tab => {
//           if (tab === 'Home') {
//             navigation?.navigate?.('Home');
//           } else if (tab === 'My Projects') {
//             navigation?.navigate?.('MyProjects');
//           } else {
//             console.log(tab);
//           }
//         }}
//       />
//     </SafeAreaView>
//   );
// };

// export default MyProjectsScreen;

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#F8FCF8',
//   },

//   header: {
//   height: 240,
//   backgroundColor: TEAL,
//   paddingTop: 2,
//   borderBottomLeftRadius: 60,
//   borderBottomRightRadius: 0,
// },

//   topBar: {
//     height: 85,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: SPACING.md,
//   },

//   headerButton: {
//     width: 42,
//     height: 48,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   headerTitle: {
//     flex: 1,
//     color: COLORS.white,
//     fontSize: TYPOGRAPHY.fontSize.title + 4,
//     fontFamily: TYPOGRAPHY.fontFamily.medium,
//     fontWeight: '600',
//     textAlign: 'center',
//   },

//   headerActions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   tabContainer: {
//     paddingHorizontal: SPACING.md,
//     height: 65,
//     alignItems: 'center',
//   },

//   tab: {
//     minWidth: 95,
//     height: 65,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: SPACING.sm,
//   },

//   tabText: {
//     color: '#D5F3EF',
//     fontSize: TYPOGRAPHY.fontSize.body,
//     fontFamily: TYPOGRAPHY.fontFamily.medium,
//   },

//   smallTabText: {
//     fontSize: 14,
//   },

//   activeTabText: {
//     color: COLORS.white,
//     fontWeight: '700',
//   },

//   activeIndicator: {
//     position: 'absolute',
//     bottom: 0,
//     width: 75,
//     height: 5,
//     backgroundColor: COLORS.white,
//   },

//   content: {
//   flex: 1,
//   marginTop: -65,
//   zIndex: 1,
// },

//  projectList: {
//   paddingHorizontal: SPACING.lg,
//   paddingTop: SPACING.md,
//   paddingBottom: SPACING.lg,
// },

//   card: {
//     backgroundColor: COLORS.white,
//     borderRadius: 25,
//     paddingHorizontal: SPACING.lg,
//     paddingTop: SPACING.xl,
//     paddingBottom: SPACING.md,
//     marginBottom: SPACING.lg,
//     elevation: 3,
//     shadowColor: '#000000',
//     shadowOffset: {width: 0, height: 3},
//     shadowOpacity: 0.12,
//     shadowRadius: 5,
//   },

//   infoGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },

//   infoItem: {
//     width: '49%',
//     minHeight: 90,
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     paddingRight: 4,
//   },

//   infoIcon: {
//     width: 42,
//     marginRight: SPACING.sm,
//     paddingTop: 1,
//   },

//   infoTextContainer: {
//     flex: 1,
//   },

//   infoLabel: {
//     color: '#C2C8C7',
//     fontSize: TYPOGRAPHY.fontSize.body,
//     fontFamily: TYPOGRAPHY.fontFamily.regular,
//     marginTop: 3,
//   },

//   infoValue: {
//     color: '#303030',
//     fontSize: TYPOGRAPHY.fontSize.title,
//     fontFamily: TYPOGRAPHY.fontFamily.regular,
//     marginTop: SPACING.sm,
//     lineHeight: 29,
//     flexWrap: 'wrap',
//   },

//   cardDivider: {
//     height: 1,
//     backgroundColor: '#C8C8C8',
//     marginTop: 5,
//     marginBottom: SPACING.lg,
//   },

//   progressContainer: {
//     marginBottom: SPACING.lg,
//   },

//   progressHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: SPACING.sm,
//   },

//   progressLabel: {
//     color: '#454545',
//     fontSize: TYPOGRAPHY.fontSize.body + 1,
//     fontFamily: TYPOGRAPHY.fontFamily.medium,
//     flexShrink: 1,
//   },

//   progressValue: {
//     color: '#454545',
//     fontSize: TYPOGRAPHY.fontSize.body + 1,
//     fontFamily: TYPOGRAPHY.fontFamily.medium,
//     marginLeft: SPACING.sm,
//   },

//   progressBackground: {
//     height: 7,
//     backgroundColor: '#E3E3E3',
//     borderRadius: 10,
//     overflow: 'hidden',
//   },

//   progressFill: {
//     height: '100%',
//     backgroundColor: TEAL,
//     borderRadius: 10,
//   },

//   emptyText: {
//     textAlign: 'center',
//     marginTop: 50,
//     fontSize: TYPOGRAPHY.fontSize.body,
//     color: COLORS.textSecondary,
//   },
// });







import React, {useCallback, useState} from 'react';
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
import {useFocusEffect} from '@react-navigation/native';

import {
  ArrowLeft,
  RefreshCw,
  Filter,
  ClipboardList,
  UserRound,
  Factory,
  Network,
  FilePenLine,
  ListChecks,
    Plus,
} from 'lucide-react-native';

import BottomNavigation from '../components/BottomNavigation';
import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

import CommonFilter, {
  FilterField,
} from '../components/common/CommonFilter';


import {projectService} from '../services/projectService';
import {Project} from '../models/Project';

const TEAL = '#009F91';

const tabs = ['All', 'Initiation', 'Planning', 'Execution', 'Closing'];

// Initial sample data - inserted only when database is empty
const initialProjects: Project[] = [
  {
    id: '1',
    name: '04',
    owner: 'System Account',
    sector: 'Sector1',
    department: 'Department1',
    phase: 'Initiation',
    status: '',
    planned: 0,
    completion: 0,
  },
  {
    id: '2',
    name: '144',
    owner: 'System Account',
    sector: '',
    department: '',
    phase: '',
    status: '',
    planned: 0,
    completion: 0,
  },
  {
    id: '3',
    name: 'Project 03',
    owner: 'System Account',
    sector: 'Sector2',
    department: 'Department2',
    phase: 'Planning',
    status: 'In Progress',
    planned: 40,
    completion: 20,
  },
];

const ProjectInfo = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <View style={styles.infoItem}>
    <View style={styles.infoIcon}>{icon}</View>

    <View style={styles.infoTextContainer}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || ' '}</Text>
    </View>
  </View>
);

const ProgressItem = ({
  label,
  value,
}: {
  label: string;
  value: number;
}) => (
  <View style={styles.progressContainer}>
    <View style={styles.progressHeader}>
      <Text style={styles.progressLabel}>{label}</Text>
      <Text style={styles.progressValue}>{value}%</Text>
    </View>

    <View style={styles.progressBackground}>
      <View
        style={[
          styles.progressFill,
          {width: `${Math.min(100, Math.max(0, value))}%`},
        ]}
      />
    </View>
  </View>
);

const ProjectCard = ({
  item,
  onPress,
}: {
  item: Project;
  onPress: () => void;
}) => (
  <TouchableOpacity
    activeOpacity={0.95}
    style={styles.card}
    onPress={onPress}>
    <View style={styles.infoGrid}>
      <ProjectInfo
        icon={<ClipboardList size={31} color={TEAL} strokeWidth={1.6} />}
        label="Project Name"
        value={item.name}
      />

      <ProjectInfo
        icon={<UserRound size={31} color={TEAL} strokeWidth={1.6} />}
        label="Owner"
        value={item.owner ?? ''}
      />

      <ProjectInfo
        icon={<Factory size={31} color={TEAL} strokeWidth={1.6} />}
        label="Sector"
        value={item.sector ?? ''}
      />

      <ProjectInfo
        icon={<Network size={31} color={TEAL} strokeWidth={1.6} />}
        label="Department"
        value={item.department ?? ''}
      />

      <ProjectInfo
        icon={<FilePenLine size={31} color={TEAL} strokeWidth={1.6} />}
        label="Project Phase"
        value={item.phase ?? ''}
      />

      <ProjectInfo
        icon={<ListChecks size={31} color={TEAL} strokeWidth={1.6} />}
        label="Project Status"
        value={item.status ?? ''}
      />
    </View>

    <View style={styles.cardDivider} />

    <ProgressItem label="Planned Completion" value={item.planned ?? 0} />
    <ProgressItem label="Completion" value={item.completion ?? 0} />
  </TouchableOpacity>
);

const MyProjectsScreen = ({navigation}: any) => {
  const [selectedTab, setSelectedTab] = useState('All');
  const [projects, setProjects] = useState<Project[]>([]);

    const [showFilter, setShowFilter] = useState(false);

  const [filterValues, setFilterValues] = useState<
    Record<string, string>
  >({
    sector: '',
    status: '',
  });

  const {width} = useWindowDimensions();
  const isSmallScreen = width < 380;

  // Load projects from SQLite
 
const loadProjects = useCallback(() => {
  try {
    let savedProjects = projectService.getProjects();

    // Insert sample projects only when database is empty
    if (savedProjects.length === 0) {
      initialProjects.forEach(project => {
        projectService.addProject(project);
      });

      savedProjects = projectService.getProjects();
    }

    setProjects(savedProjects);

    console.log('Projects Loaded From SQLite:', savedProjects);
  } catch (error) {
    console.error('Load Projects Error:', error);
  }
}, []);

useFocusEffect(
  useCallback(() => {
    loadProjects();
  }, [loadProjects]),
);


  // Filter projects according to selected phase
  // Apply tab + Sector + Status filters
const isFilterApplied = Object.values(filterValues).some(value => value.trim().length > 0);

const filteredProjects = projects.filter(item => {
  const matchesTab =
    selectedTab === 'All' || item.phase === selectedTab;

  const matchesSector =
    !filterValues.sector || item.sector === filterValues.sector;

  const matchesStatus =
    !filterValues.status || item.status === filterValues.status;

  return matchesTab && matchesSector && matchesStatus;
});


      // Generate Sector options from SQLite projects
const sectorOptions = Array.from(
  new Set(
    projects
      .map(item => item.sector?.trim())
      .filter((value): value is string => Boolean(value)),
  ),
).map(value => ({
  label: value,
  value,
}));

// Generate Status options from SQLite projects
const statusOptions = Array.from(
  new Set(
    projects
      .map(item => item.status?.trim())
      .filter((value): value is string => Boolean(value)),
  ),
).map(value => ({
  label: value,
  value,
}));

const filterFields: FilterField[] = [
  {
    key: 'sector',
    label: 'Sector',
    options: sectorOptions,
    placeholder: 'Select Sector',
  },
  {
    key: 'status',
    label: 'Status',
    options: statusOptions,
    placeholder: 'Select Status',
  },
];

// Apply tab + Sector + Status filters

const handleClearFilters = () => {
  setFilterValues({
    sector: '',
    status: '',
  });
};

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => navigation?.goBack?.()}
            style={styles.headerButton}>
            <ArrowLeft size={32} color="#FFFFFF" strokeWidth={1.8} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>MY PROJECTS</Text>

          <View style={styles.headerActions}>
  {/* Refresh */}
  <TouchableOpacity
    style={styles.headerButton}
    onPress={() => {
      setSelectedTab('All');
      loadProjects();
    }}>
    <RefreshCw size={31} color="#FFFFFF" strokeWidth={2} />
  </TouchableOpacity>

  {/* Create New Project */}
  <TouchableOpacity
    style={styles.headerButton}
    onPress={() => navigation.navigate('NewProject')}>
    <Plus size={32} color="#FFFFFF" strokeWidth={2} />
  </TouchableOpacity>

  {/* Filter */}
  <TouchableOpacity
  style={styles.headerButton}
  onPress={() => setShowFilter(true)}>
  <Filter
    size={30}
    color="#FFFFFF"
    strokeWidth={1.8}
    fill={isFilterApplied ? '#FFFFFF' : 'none'}
  />
</TouchableOpacity>
</View>
        </View>

        {/* Project Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabContainer}>
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab}
              style={styles.tab}
              onPress={() => setSelectedTab(tab)}>
              <Text
                style={[
                  styles.tabText,
                  selectedTab === tab && styles.activeTabText,
                  isSmallScreen && styles.smallTabText,
                ]}>
                {tab}
              </Text>

              {selectedTab === tab && (
                <View style={styles.activeIndicator} />
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Project List */}
      <View style={styles.content}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.projectList}>
          {filteredProjects.length > 0 ? (
            filteredProjects.map(item => (
  <ProjectCard
    key={item.id}
    item={item}
    onPress={() => {
      navigation.navigate('ProjectDetails', {
        projectId: item.id,
      });
    }}
  />
))
          ) : (
            <Text style={styles.emptyText}>
              No projects available
            </Text>
          )}
        </ScrollView>
      </View>

      {/* Bottom Navigation */}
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

      <CommonFilter
  visible={showFilter}
  title="Filter"
  fields={filterFields}
  values={filterValues}
  onClear={handleClearFilters}
  onCancel={() => setShowFilter(false)}
  onApply={values => {
    setFilterValues(values);
    setShowFilter(false);
  }}
/>
    </SafeAreaView>
  );
};

export default MyProjectsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FCF8',
  },

  header: {
    height: 240,
    backgroundColor: TEAL,
    paddingTop: 2,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 0,
  },

  topBar: {
    height: 85,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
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
    fontSize: TYPOGRAPHY.fontSize.title + 4,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: '600',
    textAlign: 'center',
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  tabContainer: {
    paddingHorizontal: SPACING.md,
    height: 65,
    alignItems: 'center',
  },

  tab: {
    minWidth: 95,
    height: 65,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
  },

  tabText: {
    color: '#D5F3EF',
    fontSize: TYPOGRAPHY.fontSize.body,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },

  smallTabText: {
    fontSize: 14,
  },

  activeTabText: {
    color: COLORS.white,
    fontWeight: '700',
  },

  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: 75,
    height: 5,
    backgroundColor: COLORS.white,
  },

  content: {
    flex: 1,
    marginTop: -65,
    zIndex: 1,
  },

  projectList: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 25,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.md,
    marginBottom: SPACING.lg,
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.12,
    shadowRadius: 5,
  },

  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  infoItem: {
    width: '49%',
    minHeight: 90,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingRight: 4,
  },

  infoIcon: {
    width: 42,
    marginRight: SPACING.sm,
    paddingTop: 1,
  },

  infoTextContainer: {
    flex: 1,
  },

  infoLabel: {
    color: '#C2C8C7',
    fontSize: TYPOGRAPHY.fontSize.body,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    marginTop: 3,
  },

  infoValue: {
    color: '#303030',
    fontSize: TYPOGRAPHY.fontSize.title,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    marginTop: SPACING.sm,
    lineHeight: 29,
    flexWrap: 'wrap',
  },

  cardDivider: {
    height: 1,
    backgroundColor: '#C8C8C8',
    marginTop: 5,
    marginBottom: SPACING.lg,
  },

  progressContainer: {
    marginBottom: SPACING.lg,
  },

  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },

  progressLabel: {
    color: '#454545',
    fontSize: TYPOGRAPHY.fontSize.body + 1,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    flexShrink: 1,
  },

  progressValue: {
    color: '#454545',
    fontSize: TYPOGRAPHY.fontSize.body + 1,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    marginLeft: SPACING.sm,
  },

  progressBackground: {
    height: 7,
    backgroundColor: '#E3E3E3',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: TEAL,
    borderRadius: 10,
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: TYPOGRAPHY.fontSize.body,
    color: COLORS.textSecondary,
  },
});
