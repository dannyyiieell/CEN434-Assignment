import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      {/* Welcome removed — show menu immediately */}
      <ThemedView style={styles.menuContainer}>
        <ThemedText type="subtitle">App Menu</ThemedText>
        <Link href="/Calculator">
          <ThemedText type="defaultSemiBold">Go to Calculator</ThemedText>
        </Link>
        <Link href="/NewsAggregator">
          <ThemedText type="defaultSemiBold">Go to News Aggregator</ThemedText>
        </Link>
        <Link href="/PersonalBudgetApp">
          <ThemedText type="defaultSemiBold">Go to Personal Budget App</ThemedText>
        </Link>
        <Link href="/SimpleTextEditor">
          <ThemedText type="defaultSemiBold">Go to Simple Text Editor</ThemedText>
        </Link>
        <Link href="/WeightConverter">
          <ThemedText type="defaultSemiBold">Go to Weight Converter</ThemedText>
        </Link>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  menuContainer: {
    gap: 16,
    marginVertical: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f0f4f8',
    alignItems: 'flex-start',
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
