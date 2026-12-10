
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  useWindowDimensions,
  Image,
} from 'react-native';

import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';

import BottomNavigation from '../components/BottomNavigation';

import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

const ReportsScreen = () => {
  const navigation = useNavigation<any>();
  const {width} = useWindowDimensions();

  const isSmallScreen = width < 360;

  const reportItems = [
    {
      id: '1',
      title: 'Project Online 1',
    },
    {
      id: '2',
      title: 'Project Online 2',
    },
  ];

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right']}>

      <StatusBar
        
        barStyle="light-content"
      />

      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>

            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}>

              <Image
                source={require('../assets/back.png')}
                style={styles.backIcon}
                resizeMode="contain"
              />

            </TouchableOpacity>

            <Text style={styles.headerTitle}>
              REPORTS
            </Text>

            <View style={styles.headerRight} />

          </View>
        </View>

        {/* Main Content */}
        <View style={styles.mainContainer}>

          <Text style={styles.sectionTitle}>
            Track Your Work
          </Text>

          {/* Report Cards */}
          <View style={styles.cardsContainer}>

            {reportItems.map(item => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.85}
                style={[
                  styles.reportCard,
                  isSmallScreen && styles.smallReportCard,
                ]}
                onPress={() => {
                  console.log(item.title);
                }}>

                <View style={styles.iconContainer}>

                  <Image
                    source={require('../assets/duplicate.png')}
                    style={styles.menuIcon}
                    resizeMode="contain"
                  />

                </View>

                <Text style={styles.cardTitle}>
                  {item.title}
                </Text>

              </TouchableOpacity>
            ))}

          </View>

        </View>

        {/* Bottom Navigation */}
        <BottomNavigation
          activeTab="Home"
          onTabPress={tab => {
            if (tab === 'Home') {
              navigation.navigate('Home');
            } else if (tab === 'My Projects') {
              navigation.navigate('MyProjects');
            } else if (tab === 'My Approvals') {
              navigation.navigate('MyApprovals');
            } else if (tab === 'My Assignments') {
              navigation.navigate('MyAssignments');
            }
          }}
        />

      </View>
    </SafeAreaView>
  );
};

export default ReportsScreen;

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    overflow: 'hidden',
  },

  header: {
    height: 130,
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingTop: 2,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 0,
  },

  headerTop: {
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },

  backButton: {
    width: 42,
    height: 45,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  backIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.white,
  },

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.white,
    fontSize: TYPOGRAPHY.fontSize.body,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    letterSpacing: 0.3,
  },

  headerRight: {
    width: 42,
  },

  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    marginTop: -55,
    marginHorizontal: 15,
    marginBottom: 5,
    borderRadius: 12,
    elevation: 3,
    shadowColor: COLORS.textPrimary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },

  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.heading,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    textAlign: 'center',
    marginTop: 22,
    marginBottom: SPACING.xxxl,
  },

  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 9,
    gap: 12,
  },

  reportCard: {
    flex: 1,
    height: 115,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 2,
    shadowColor: COLORS.textPrimary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },

  smallReportCard: {
    height: 105,
  },

  iconContainer: {
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuIcon: {
    width: 27,
    height: 27,
  },

  cardTitle: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.body,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    textAlign: 'center',
  },

});
