import { Pressable, StyleSheet, View, Image } from 'react-native';
import { Text } from '@/components/Text';
import React, { useState } from 'react';
import useTheme from '@/hooks/useTheme';
import { formatBalanceAmount } from '@/utils';
import { Ionicons } from '@expo/vector-icons';
import Radius from '@/constants/Radius';
import Spacing from '@/constants/Spacing';
import Spacer from '@/components/Spacer';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useUserConfigStore } from '@/store/userConfig.store';

const BalanceCard = () => {
  const { colors } = useTheme();
  const { userProfile, loading } = useUserProfile();
  const { balanceVisible, setBalanceVisible } = useUserConfigStore();

  const balance = userProfile?.balance;

  return (
    <View style={styles.cardContainer}>
      <View style={[styles.cardContentContainer, { backgroundColor: colors.primary }]}>
        <View style={styles.cardTopView}>
          <View style={styles.balanceContentContainer}>
            <View style={styles.balanceHeaderTextContainer}>
              <Text maxFontSizeMultiplier={1.5} style={{ color: colors.onPrimary, fontWeight: '600' }}>
                Balance
              </Text>

              <Pressable onPress={() => setBalanceVisible((prevVal) => !prevVal)} style={styles.icon}>
                <Ionicons name={balanceVisible ? 'eye-off' : 'eye'} size={20} color={colors.onPrimary} />
              </Pressable>
            </View>
            <View style={styles.balanceContainer}>
              <Text
                variant="h1"
                style={{ color: colors.onPrimary, fontWeight: '700' }}
                maxFontSizeMultiplier={1.2}
                numberOfLines={1}
              >
                {balanceVisible ? (typeof balance === 'number' ? formatBalanceAmount(balance) : '...') : '****'}
              </Text>
            </View>
          </View>
        </View>

        <Spacer size={34} />

        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
            width: '100%',
            marginLeft: 'auto',
          }}
        >
          <Text numberOfLines={1} style={{ color: colors.onPrimary, fontWeight: '600' }} variant="h5">
            {userProfile?.fullname ?? '....'}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default BalanceCard;

const styles = StyleSheet.create({
  cardContainer: {
    paddingHorizontal: Spacing.lg,
  },
  cardContentContainer: { borderRadius: Radius.md, padding: Spacing.m },
  cardTopView: { flexDirection: 'row' },
  balanceContentContainer: { flex: 1, gap: Spacing.xs },
  balanceHeaderTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    display: 'flex',
  },
  icon: {
    paddingHorizontal: Spacing.m,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
