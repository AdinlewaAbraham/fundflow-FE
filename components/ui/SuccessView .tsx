import { View, StyleSheet, Image } from 'react-native';
import { Text } from '@/components/Text';
import Button from '@/components/Button';
import useTheme from '@/hooks/useTheme';
import Spacer from '@/components/Spacer';
import Heading from '@/components/Heading';
import Sparkles from '@/assets/images/sparkles.png';
import { moderateScale } from 'react-native-size-matters';
import { useNavigationContainerRef } from 'expo-router';
import { CommonActions } from '@react-navigation/native';

type Props = {
  headerText: string;
  descriptionText: string;
  buttonText?: string;
};
const SuccessView: React.FC<Props> = ({ descriptionText, headerText, buttonText }) => {
  const { colors } = useTheme();
  const rootNavigation = useNavigationContainerRef();

  const resetStack = () => {
    rootNavigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ key: '(app)', name: '(app)' }],
      })
    );
  };

  const safeContainerStyle = {
    flex: 1,
    backgroundColor: colors.background,
  };

  return (
    <View style={safeContainerStyle}>
      <View style={styles.container}>
        <View>
          <View style={styles.centeredContainer}>
            <Image
              source={Sparkles}
              style={{
                width: moderateScale(90, 0.5),
                height: moderateScale(90, 0.5),
              }}
            />
            <Spacer size="xl" />

            <Heading>{headerText}</Heading>
            <Spacer size="xxs" />
            <Text variant="h5" style={[{ color: colors.muted }]}>
              {descriptionText}
            </Text>
          </View>
          <View style={styles.buttonContainer}>
            <Spacer size="xl" />
            <Button mode="contained" onPress={resetStack}>
              {buttonText ?? 'continue'}
            </Button>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SuccessView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8 * 3,
    justifyContent: 'center',
    alignContent: 'center',
  },
  centeredContainer: {
    alignItems: 'center',
  },
  buttonContainer: {
    justifyContent: 'flex-start',
  },
});
