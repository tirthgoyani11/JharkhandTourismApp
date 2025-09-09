import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions,
  Alert 
} from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  const featuredDestinations = [
    {
      id: '1',
      name: 'Dassam Falls',
      nameLocal: 'दशम जलप्रपात',
      description: 'Spectacular 144-feet waterfall on river Kanchi',
      rating: 4.5,
    },
    {
      id: '2', 
      name: 'Jagannath Temple',
      nameLocal: 'जगन्नाथ मंदिर',
      description: 'Historic temple complex in Ranchi',
      rating: 4.7,
    },
    {
      id: '3',
      name: 'Betla National Park',
      nameLocal: 'बेतला राष्ट्रीय उद्यान', 
      description: 'Wildlife sanctuary with tigers and elephants',
      rating: 4.3,
    },
  ];

  const handleSOS = () => {
    Alert.alert(
      'SOS Emergency - Jharkhand',
      'Emergency Services:\\n\\nPolice: 100\\nFire: 101\\nMedical: 108\\nTourist Helpline: 1363',
      [
        { text: 'Call Police (100)', onPress: () => console.log('Calling Police') },
        { text: 'Call Medical (108)', onPress: () => console.log('Calling Medical') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#2E7D32" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Welcome to</Text>
          <Text style={styles.titleText}>झारखंड • Jharkhand</Text>
          <Text style={styles.subtitleText}>Land of Forests & Waterfalls</Text>
        </View>

        {/* Weather Card */}
        <View style={styles.weatherCard}>
          <Text style={styles.weatherIcon}>☀️</Text>
          <Text style={styles.temperature}>28°C</Text>
          <Text style={styles.weatherCondition}>Sunny, Perfect for exploring!</Text>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Explore Categories</Text>
          <View style={styles.categoriesGrid}>
            <TouchableOpacity style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🏔️</Text>
              <Text style={styles.categoryName}>Waterfalls</Text>
              <Text style={styles.categoryCount}>25+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🏛️</Text>
              <Text style={styles.categoryName}>Temples</Text>
              <Text style={styles.categoryCount}>40+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🌲</Text>
              <Text style={styles.categoryName}>Forests</Text>
              <Text style={styles.categoryCount}>15+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🐅</Text>
              <Text style={styles.categoryName}>Wildlife</Text>
              <Text style={styles.categoryCount}>10+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Featured Destinations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Destinations</Text>
          {featuredDestinations.map((destination) => (
            <TouchableOpacity key={destination.id} style={styles.destinationCard}>
              <View style={styles.destinationInfo}>
                <Text style={styles.destinationName}>{destination.name}</Text>
                <Text style={styles.destinationLocal}>{destination.nameLocal}</Text>
                <Text style={styles.destinationDescription}>
                  {destination.description}
                </Text>
                <Text style={styles.rating}>⭐ {destination.rating}/5</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>🗺️</Text>
              <Text style={styles.actionText}>Find Nearby</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📅</Text>
              <Text style={styles.actionText}>Plan Trip</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>🏠</Text>
              <Text style={styles.actionText}>Homestays</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SOS Button */}
        <TouchableOpacity style={styles.sosButton} onPress={handleSOS}>
          <Text style={styles.sosIcon}>🚨</Text>
          <Text style={styles.sosText}>Emergency SOS</Text>
          <Text style={styles.sosSubtext}>Police: 100 | Medical: 108 | Tourist Help: 1363</Text>
        </TouchableOpacity>

        {/* Cultural Tip */}
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>💡 Cultural Tip</Text>
          <Text style={styles.tipText}>
            Learn basic Santali greetings like "Johar" (Hello) to connect better with local tribal communities! Jharkhand is home to diverse tribal cultures including Santali, Ho, Munda, and Oraon.
          </Text>
        </View>

        {/* App Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>🏔️ About Jharkhand Tourism App</Text>
          <Text style={styles.infoText}>
            Discover the natural beauty of Jharkhand - from majestic waterfalls and ancient temples to dense forests and vibrant tribal culture. This app helps you explore the "Land of Forests" with local insights and emergency support.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#2E7D32',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  titleText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 4,
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: 16,
    color: '#FBC02D',
    marginTop: 8,
    textAlign: 'center',
  },
  weatherCard: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  weatherIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  temperature: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  weatherCondition: {
    fontSize: 14,
    color: '#757575',
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212121',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  categoryCard: {
    backgroundColor: 'white',
    width: (width - 48) / 2,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    textAlign: 'center',
  },
  categoryCount: {
    fontSize: 12,
    color: '#757575',
    marginTop: 4,
  },
  destinationCard: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  destinationInfo: {
    padding: 20,
  },
  destinationName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
  },
  destinationLocal: {
    fontSize: 14,
    color: '#8D6E63',
    marginTop: 4,
  },
  destinationDescription: {
    fontSize: 14,
    color: '#757575',
    marginTop: 8,
    lineHeight: 20,
  },
  rating: {
    fontSize: 14,
    color: '#FBC02D',
    marginTop: 8,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  actionButton: {
    backgroundColor: '#2E7D32',
    flex: 1,
    marginHorizontal: 4,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  actionText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  sosButton: {
    backgroundColor: '#D32F2F',
    marginHorizontal: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  sosIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  sosText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  sosSubtext: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
  tipCard: {
    backgroundColor: 'rgba(251,192,45,0.15)',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FBC02D',
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#212121',
    lineHeight: 22,
  },
  infoCard: {
    backgroundColor: 'rgba(46,125,50,0.1)',
    marginHorizontal: 16,
    marginBottom: 32,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(46,125,50,0.2)',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#2E7D32',
    lineHeight: 22,
  },
});
