import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  // Mock data for featured destinations
  const featuredDestinations = [
    {
      id: '1',
      name: 'Dassam Falls',
      nameLocal: 'दशम जलप्रपात',
      image: 'https://via.placeholder.com/300x200/2E7D32/FFFFFF?text=Dassam+Falls',
      description: 'Spectacular 144-feet waterfall on river Kanchi',
      rating: 4.5,
    },
    {
      id: '2',
      name: 'Jagannath Temple',
      nameLocal: 'जगन्नाथ मंदिर',
      image: 'https://via.placeholder.com/300x200/8D6E63/FFFFFF?text=Jagannath+Temple',
      description: 'Historic temple complex in Ranchi',
      rating: 4.7,
    },
    {
      id: '3',
      name: 'Betla National Park',
      nameLocal: 'बेतला राष्ट्रीय उद्यान',
      image: 'https://via.placeholder.com/300x200/2E7D32/FFFFFF?text=Betla+National+Park',
      description: 'Wildlife sanctuary with tigers and elephants',
      rating: 4.3,
    },
  ];

  const categories = [
    { icon: 'water', name: 'Waterfalls', count: '25+' },
    { icon: 'home', name: 'Temples', count: '40+' },
    { icon: 'leaf', name: 'Forests', count: '15+' },
    { icon: 'camera', name: 'Wildlife', count: '10+' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Welcome Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome to</Text>
          <Text style={styles.titleText}>झारखंड • Jharkhand</Text>
          <Text style={styles.subtitleText}>Land of Forests & Waterfalls</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color={theme.colors.text} />
        </TouchableOpacity>
      </View>

      {/* Weather Card */}
      <View style={styles.weatherCard}>
        <View style={styles.weatherInfo}>
          <Ionicons name="sunny" size={40} color={theme.colors.accent} />
          <View style={styles.weatherText}>
            <Text style={styles.temperature}>28°C</Text>
            <Text style={styles.weatherCondition}>Sunny, Perfect for exploring!</Text>
          </View>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Explore Categories</Text>
        <View style={styles.categoriesGrid}>
          {categories.map((category, index) => (
            <TouchableOpacity key={index} style={styles.categoryCard}>
              <View style={styles.categoryIcon}>
                <Ionicons name={category.icon as any} size={24} color={theme.colors.primary} />
              </View>
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.categoryCount}>{category.count}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Featured Destinations */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Destinations</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {featuredDestinations.map((destination) => (
            <TouchableOpacity key={destination.id} style={styles.destinationCard}>
              <Image source={{ uri: destination.image }} style={styles.destinationImage} />
              <View style={styles.destinationInfo}>
                <Text style={styles.destinationName}>{destination.name}</Text>
                <Text style={styles.destinationLocal}>{destination.nameLocal}</Text>
                <Text style={styles.destinationDescription} numberOfLines={2}>
                  {destination.description}
                </Text>
                <View style={styles.rating}>
                  <Ionicons name="star" size={14} color={theme.colors.accent} />
                  <Text style={styles.ratingText}>{destination.rating}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="map" size={20} color="white" />
            <Text style={styles.actionText}>Find Nearby</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="calendar" size={20} color="white" />
            <Text style={styles.actionText}>Plan Trip</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="home" size={20} color="white" />
            <Text style={styles.actionText}>Homestays</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Cultural Tip */}
      <View style={styles.tipCard}>
        <View style={styles.tipHeader}>
          <Ionicons name="bulb" size={20} color={theme.colors.accent} />
          <Text style={styles.tipTitle}>Cultural Tip</Text>
        </View>
        <Text style={styles.tipText}>
          Learn basic Santali greetings like "Johar" (Hello) to connect better with local tribal communities!
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.md,
    paddingTop: theme.spacing.xl,
  },
  welcomeText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  titleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: 4,
  },
  subtitleText: {
    fontSize: 14,
    color: theme.colors.primary,
    marginTop: 2,
  },
  notificationButton: {
    padding: 8,
  },
  weatherCard: {
    backgroundColor: theme.colors.surface,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    elevation: 2,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  weatherInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherText: {
    marginLeft: theme.spacing.md,
  },
  temperature: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  weatherCondition: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    paddingHorizontal: theme.spacing.md,
  },
  viewAllText: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: theme.spacing.md,
    justifyContent: 'space-between',
  },
  categoryCard: {
    backgroundColor: theme.colors.surface,
    width: (width - theme.spacing.md * 3) / 2,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    elevation: 2,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  categoryIcon: {
    backgroundColor: theme.colors.primary + '20',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.sm,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    textAlign: 'center',
  },
  categoryCount: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  horizontalScroll: {
    paddingLeft: theme.spacing.md,
  },
  destinationCard: {
    backgroundColor: theme.colors.surface,
    width: 250,
    marginRight: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  destinationImage: {
    width: '100%',
    height: 150,
  },
  destinationInfo: {
    padding: theme.spacing.md,
  },
  destinationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  destinationLocal: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  destinationDescription: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
    lineHeight: 16,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.sm,
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    justifyContent: 'space-between',
  },
  actionButton: {
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    flex: 1,
    marginHorizontal: 4,
    justifyContent: 'center',
  },
  actionText: {
    color: 'white',
    marginLeft: theme.spacing.sm,
    fontWeight: '600',
    fontSize: 12,
  },
  tipCard: {
    backgroundColor: theme.colors.accent + '20',
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.accent,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginLeft: theme.spacing.sm,
  },
  tipText: {
    fontSize: 14,
    color: theme.colors.text,
    lineHeight: 20,
  },
});

export default HomeScreen;
