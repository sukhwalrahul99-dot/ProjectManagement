
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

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
  const {width} = useWindowDimensions();
  const scale = Math.min(width / 400, 1.1);

  return (
    <View style={[styles.container, {height: 62 * scale}]}>
      {bottomItems.map(item => {
        const isActive = activeTab === item.title;

        return (
          <TouchableOpacity
            key={item.title}
            style={styles.bottomItem}
            activeOpacity={0.8}
            onPress={() => onTabPress?.(item.title)}>
            <View
              style={[
                styles.iconCircle,
                {
                  width: 29 * scale,
                  height: 29 * scale,
                  borderRadius: 15 * scale,
                },
                isActive && styles.activeIconCircle,
              ]}>
              <Image
                source={item.icon}
                style={[
                  styles.icon,
                  {
                    width: 18 * scale,
                    height: 18 * scale,
                  },
                  isActive && styles.activeIcon,
                ]}
                resizeMode="contain"
              />
            </View>

            <Text
              style={[
                styles.label,
                {fontSize: TYPOGRAPHY.fontSize.caption * scale},
                isActive && styles.activeLabel,
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit>
              {item.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomNavigation;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  bottomItem: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconCircle: {
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xs / 2,
  },

  activeIconCircle: {
    backgroundColor: COLORS.primary,
  },

  icon: {},

  activeIcon: {
    tintColor: COLORS.white,
  },

  label: {
    color: COLORS.textSecondary,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontWeight: TYPOGRAPHY.fontWeight.regular,
    textAlign: 'center',
  },

  activeLabel: {
    color: COLORS.primary,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
});
