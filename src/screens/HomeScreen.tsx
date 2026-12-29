
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

import BottomNavigation from '../components/BottomNavigation';
import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

const HomeScreen = ({route}: any) => {
  const navigation = useNavigation<any>();

  const userName = route?.params?.userName || 'System Account'; //name

  const menuItems = [
    {
      title: 'My Projects',
      icon: require('../assets/ProjectManagement.png'),
      background: '#E5F9F7',
    },
    {
      title: 'My Approvals',
      icon: require('../assets/MyApprovals.png'),
      background: '#F0ECFF',
    },
    {
      title: 'My Assignments',
      icon: require('../assets/MyAssignments.png'),
      background: '#FFF0F3',
    },
    {
      title: 'Reports',
      icon: require('../assets/Reports.png'),
      background: '#FFF7E8',
    },
   
  ];

  // MENU NAVIGATION
  const handleMenuPress = (title: string) => {
    console.log('MENU PRESSED:', title);

    if (title === 'My Projects') {
      navigation.navigate('MyProjects');
    } else if (title === 'My Approvals') {
      navigation.navigate('MyApprovals');
    } else if (title === 'My Assignments') {
      navigation.navigate('MyAssignments');
    } else if (title === 'Reports') {
      navigation.navigate('Reports');
    } 
  };

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right', 'bottom']}>

      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        {/* HEADER */}
        {/* HEADER */}
<View style={styles.header}>
  <Text style={styles.headerTitle}>HOME</Text>

  <View style={styles.accountSection}>
    <Text
      style={styles.accountText}
      numberOfLines={1}
      adjustsFontSizeToFit
      minimumFontScale={0.7}
      ellipsizeMode="tail">
      {userName}
    </Text>

    <TouchableOpacity style={styles.moreButton}>
      <Image
        source={require('../assets/more.png')}
        style={styles.moreIcon}
        resizeMode="contain"
      />
    </TouchableOpacity>
  </View>
</View>
       

        {/* MAIN CONTENT */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>

          <View style={styles.mainCard}>
            <Text style={styles.heading}>Track Your Work</Text>

            <View style={styles.grid}>
              {menuItems.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.menuCard}
                  activeOpacity={0.8}
                  onPress={() => handleMenuPress(item.title)}>

                  <View
                    style={[
                      styles.iconCircle,
                      {backgroundColor: item.background},
                    ]}>
                    <Image
                      source={item.icon}
                      style={styles.menuIcon}
                      resizeMode="contain"
                    />
                  </View>

                  <Text style={styles.menuTitle}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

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

export default HomeScreen;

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
    backgroundColor: COLORS.background,
    overflow: 'hidden',
  },

  header: {
  height: 145,
  width: '100%',
  backgroundColor: COLORS.primary,
  alignItems: 'center',
  position: 'relative',
  paddingTop: 20,
  borderBottomLeftRadius: 60,
  borderBottomRightRadius: 0,
},

headerTitle: {
  color: COLORS.white,
  fontSize: 24,
  fontWeight: '500',
  marginTop: 5,
  textAlign: 'center',
},

accountSection: {
  position: 'absolute',
  right: 12,
  top: 15,
  flexDirection: 'row',
  alignItems: 'center',
  maxWidth: '48%',
},

accountText: {
  color: COLORS.white,
  fontSize: 14,
  lineHeight: 20,
  marginRight: 5,
  flexShrink: 1,
  textAlign: 'right',
},

moreButton: {
  width: 25,
  height: 35,
  justifyContent: 'center',
  alignItems: 'center',
},

moreIcon: {
  width: 20,
  height: 20,
  tintColor: COLORS.white,
},

  scrollView: {
    flex: 1, 
    marginTop: -62,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  mainCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 12,
    borderRadius: 18,
    minHeight: 495,
    paddingHorizontal: 12,
    paddingTop: 28,
    paddingBottom: 35,
    elevation: 3,
    shadowColor: COLORS.textPrimary,
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 2},
  },

  heading: {
    fontSize: TYPOGRAPHY.fontSize.heading,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.xxxl,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  menuCard: {
    width: '47%',
    height: 162,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: COLORS.textPrimary,
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: {width: 0, height: 2},
  },

  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  menuIcon: {
    width: 31,
    height: 31,
  },

  menuTitle: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.body,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    textAlign: 'center',
  },
});
