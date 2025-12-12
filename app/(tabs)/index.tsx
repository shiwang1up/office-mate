import { LocationHeader } from '@/components/dashboard/LocationHeader';
import { PromoBanner } from '@/components/dashboard/PromoBanner';
import { RecentLocations } from '@/components/dashboard/RecentLocations';
import { SearchDestination } from '@/components/dashboard/SearchDestination';
import { ServiceCategories } from '@/components/dashboard/ServiceCategories';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <LocationHeader />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ServiceCategories />
        <SearchDestination />
        <RecentLocations />
        <PromoBanner />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  }
});
