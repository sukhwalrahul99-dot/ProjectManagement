
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {useSafeAreaInsets} from 'react-native-safe-area-context';

import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';

const bottomItems = [
  {
    title: 'Home',
    icon: require('../assets/home.png'),
  },
  {
    title: 'My Projects',
    icon: require('../assets/ProjectManagement.png'),
  },
  {
    title: 'My Approvals',
    icon: require('../assets/MyApprovals.png'),
  },
  {
    title: 'My Assignments',
    icon: require('../assets/MyAssignments.png'),
  },
];

type BottomNavigationProps = {
  activeTab?: string;
  onTabPress?: (tab: string) => void;
};

const BottomNavigation = ({
  activeTab = 'Home',
  onTabPress,
}: BottomNavigationProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: insets.bottom,
        },
      ]}>

      {bottomItems.map(item => {
        const isActive = activeTab === item.title;

        return (
          <TouchableOpacity
            key={item.title}
            style={styles.bottomItem}
            activeOpacity={0.75}
            onPress={() => onTabPress?.(item.title)}>

            {/* ICON CIRCLE */}

            <View
              style={[
                styles.iconCircle,
                isActive && styles.activeIconCircle,
              ]}>

              <Image
                source={item.icon}
                style={[
                  styles.icon,
                  isActive && styles.activeIcon,
                ]}
                resizeMode="contain"
              />

            </View>

            {/* LABEL */}

            <Text
              style={[
                styles.label,
                isActive && styles.activeLabel,
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.85}>

              {item.title}

            </Text>

          </TouchableOpacity>
        );
      })}

    </View>
  );
};

export default BottomNavigation;

// ---------------------------------------------
// STYLES
// ---------------------------------------------

const styles = StyleSheet.create({

  container: {
    width: '100%',
    minHeight: 64,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E9EEEC',
    paddingTop: 7,
  },

  bottomItem: {
    flex: 1,
    height: 55,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 3,
  },

  activeIconCircle: {
    backgroundColor: COLORS.primary,
  },

  icon: {
    width: 19,
    height: 19,
  },

  activeIcon: {
    tintColor: COLORS.white,
  },

  label: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    textAlign: 'center',
  },

  activeLabel: {
    color: COLORS.primary,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
  },

});
