import React, { useCallback, useState } from 'react';
import { View, StyleSheet, TouchableNativeFeedback } from 'react-native';
import Ionicons from '@expo/vector-icons/build/Ionicons';
import { Divider, Switch, useTheme } from 'react-native-paper';
import { moderateScale } from 'react-native-size-matters';
import { router } from 'expo-router';
import { Text } from '@/components/Text';
import Spacing from '@/constants/Spacing';
import WarningConfirmationModal from './WarningConfirmationModal';
import { OptionProps } from '@/interface';

type OptionCardProps = { option: OptionProps; isLast: boolean };

const OptionCard: React.FC<OptionCardProps> = ({ option, isLast }) => {
  const { icon, title, type } = option;
  const { colors } = useTheme();

  const [isDangerModalVisible, setIsDangerModalVisible] = useState(false);

  const iconColor = colors.onBackground;
  const isDanger = type === 'dangerButton';

  const handlePress = () => {
    switch (type) {
      case 'navigator':
        router.push({
          pathname: option.destination as any,
          params: option.destinationParams,
        });
        break;
      case 'button':
        option.onPress();
        break;
      case 'dangerButton':
        setIsDangerModalVisible(true);
        break;
      case 'switch':
        option.onToggle();
        break;
    }
  };

  const hideDangerModal = useCallback(() => setIsDangerModalVisible(false), []);

  const modalProps = {
    visible: isDangerModalVisible,
    onDismiss: hideDangerModal,
  };

  return (
    <>
      <TouchableNativeFeedback onPress={handlePress}>
        <View>
          <View style={styles.cardContainer}>
            <View style={styles.iconTextContainer}>
              <View style={{}}>
                <Ionicons color={iconColor} name={icon} size={24} />
              </View>
              <View>
                <Text variant="h5" style={[styles.title, isDanger && { color: colors.error }]}>
                  {title}
                </Text>
                {option?.titleSuffix}
              </View>
            </View>

            {type === 'switch' ? (
              <Switch
                style={{
                  transform: [{ scale: moderateScale(0.8, 0.05) }],
                  borderWidth: 1,
                  borderColor: 'red',
                }}
                value={option.isSwitchOn}
                onValueChange={handlePress}
              />
            ) : (
              <Ionicons name="chevron-forward-outline" size={24} color={iconColor} />
            )}
          </View>

          {!isLast && (
            <Divider
              style={{
                marginHorizontal: styles.cardContainer.paddingHorizontal,
              }}
            />
          )}
        </View>
      </TouchableNativeFeedback>

      {type === 'dangerButton' && (
        <WarningConfirmationModal
          {...option}
          warningHeader={option.title}
          hideModal={hideDangerModal}
          modalProps={modalProps}
        />
      )}
    </>
  );
};

type Props = { optionsList: Array<OptionProps> };
const OptionList: React.FC<Props> = ({ optionsList }) => {
  return (
    <>
      {optionsList.map((option, index) => (
        <OptionCard option={option} key={option.title + index} isLast={index === optionsList.length - 1} />
      ))}
    </>
  );
};

export default OptionList;

const styles = StyleSheet.create({
  cardContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    height: 55,
    alignItems: 'center',
  },
  iconTextContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  title: {
    fontWeight: '600',
  },
});
