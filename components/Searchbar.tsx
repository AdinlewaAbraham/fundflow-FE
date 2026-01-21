import Radius from '@/constants/Radius';
import useTheme from '@/hooks/useTheme';
import { StyleSheet } from 'react-native';
import {
  Searchbar as PaperSearchbar,
  SearchbarProps,
} from 'react-native-paper';

function Searchbar(props: SearchbarProps & { style?: any }) {
  const { colors } = useTheme();
  return (
    <PaperSearchbar
      style={[
        styles.searchbar,
        props.style,
        {
          backgroundColor: colors.background,
          borderWidth: 1,
          borderColor: colors.outlineVariant,
          flex: 1,
          borderRadius: Radius.md,
        },
      ]}
      inputStyle={styles.textInput}
      {...props}
    />
  );
}

const SEARCH_BAR_HEIGHT = 44;

const styles = StyleSheet.create({
  searchbar: {
    flex: 1,
    height: SEARCH_BAR_HEIGHT,
    borderRadius: Radius.md,
  },
  textInput: {
    minHeight: SEARCH_BAR_HEIGHT,
  },
});

export default Searchbar;
