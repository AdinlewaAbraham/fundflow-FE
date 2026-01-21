import BalanceCard from '@/components/ui/home/BalanceCard';
import GreetingsHeader from '@/components/ui/home/GreetingsHeader';
import QuickLinksList from '@/components/ui/home/QuickLinksList';
import RecentActivity from '@/components/ui/home/RecentActivity';
import Spacing from '@/constants/Spacing';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <View style={{ flex: 1, gap: Spacing.md, paddingVertical: Spacing.lg }}>
          <GreetingsHeader />
          <BalanceCard />
          <QuickLinksList />
          <RecentActivity />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
