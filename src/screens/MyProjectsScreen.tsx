
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';

const TEAL = '#009F91';

const tabs = ['All', 'Initiation', 'Planning', 'Execution', 'Closing'];

const projects = [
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
  icon: string;
  label: string;
  value: string;
}) => (
  <View style={styles.infoItem}>
    <Text style={styles.infoIcon}>{icon}</Text>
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
        style={[styles.progressFill, {width: `${value}%`}]}
      />
    </View>
  </View>
);

const ProjectCard = ({item}: {item: (typeof projects)[number]}) => (
  <TouchableOpacity activeOpacity={0.9} style={styles.card}>
    <View style={styles.infoGrid}>
      <ProjectInfo
        icon="▤"
        label="Project Name"
        value={item.name}
      />
      <ProjectInfo
        icon="♙"
        label="Owner"
        value={item.owner}
      />
      <ProjectInfo
        icon="♧"
        label="Sector"
        value={item.sector}
      />
      <ProjectInfo
        icon="⚑"
        label="Department"
        value={item.department}
      />
      <ProjectInfo
        icon="▱"
        label="Project Phase"
        value={item.phase}
      />
      <ProjectInfo
        icon="▤"
        label="Project Status"
        value={item.status}
      />
    </View>

    <View style={styles.cardDivider} />

    <ProgressItem
      label="Planned Completion"
      value={item.planned}
    />

    <ProgressItem
      label="Completion"
      value={item.completion}
    />
  </TouchableOpacity>
);

const MyProjectsScreen = ({navigation}: any) => {
  const [selectedTab, setSelectedTab] = useState('All');

  const filteredProjects =
    selectedTab === 'All'
      ? projects
      : projects.filter(
          item => item.phase === selectedTab,
        );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        
        barStyle="light-content"
      />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => navigation?.goBack?.()}
            style={styles.headerButton}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>MY PROJECTS</Text>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => setSelectedTab('All')}>
              <Text style={styles.actionIcon}>⟳</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.headerButton}>
              <Text style={styles.actionIcon}>▽</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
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

      {/* Project Listing */}
      <View style={styles.content}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.projectList}>
          {filteredProjects.length > 0 ? (
            filteredProjects.map(item => (
              <ProjectCard key={item.id} item={item} />
            ))
          ) : (
            <Text style={styles.emptyText}>
              No projects available
            </Text>
          )}
        </ScrollView>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.bottomItem}>
          <Text style={styles.bottomIcon}>⌂</Text>
          <Text style={styles.bottomLabel}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomItem}>
          <View style={styles.activeBottomIcon}>
            <Text style={styles.activeIconText}>♧</Text>
          </View>
          <Text style={styles.activeBottomLabel}>My Projects</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomItem}>
          <Text style={styles.bottomIcon}>♧</Text>
          <Text style={styles.bottomLabel}>My Approvals</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bottomItem}>
          <Text style={styles.bottomIcon}>▤</Text>
          <Text style={styles.bottomLabel}>My Assignments</Text>
        </TouchableOpacity>
      </View>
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
    backgroundColor: TEAL,
    height: 235,
    paddingTop: 5,
  },
  topBar: {
    height: 85,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
  },
  headerButton: {
    width: 42,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '300',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    color: '#FFFFFF',
    fontSize: 38,
  },
  tabContainer: {
    paddingHorizontal: 12,
    height: 65,
    alignItems: 'center',
  },
  tab: {
    minWidth: 95,
    height: 65,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    color: '#D5F3EF',
    fontSize: 17,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: 75,
    height: 5,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    marginTop: -5,
  },
  projectList: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 27,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
    marginBottom: 22,
    elevation: 4,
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
    width: '48%',
    minHeight: 90,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoIcon: {
    color: TEAL,
    fontSize: 32,
    width: 48,
    marginRight: 8,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    color: '#C2C8C7',
    fontSize: 16,
    marginTop: 5,
  },
  infoValue: {
    color: '#303030',
    fontSize: 20,
    marginTop: 10,
    lineHeight: 29,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#C8C8C8',
    marginTop: 5,
    marginBottom: 23,
  },
  progressContainer: {
    marginBottom: 22,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  progressLabel: {
    color: '#454545',
    fontSize: 18,
    fontWeight: '500',
  },
  progressValue: {
    color: '#454545',
    fontSize: 18,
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
    fontSize: 17,
    color: '#777777',
  },
  bottomNavigation: {
    height: 82,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 10,
  },
  bottomItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomIcon: {
    fontSize: 27,
    color: '#69B8AD',
    marginBottom: 3,
  },
  bottomLabel: {
    fontSize: 12,
    color: '#777777',
  },
  activeBottomIcon: {
    width: 43,
    height: 43,
    borderRadius: 25,
    backgroundColor: TEAL,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIconText: {
    color: '#FFFFFF',
    fontSize: 25,
  },
  activeBottomLabel: {
    color: TEAL,
    fontSize: 12,
    marginTop: 3,
  },
});

