import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  Dimensions 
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
          <Text style={styles.temperature}>28°C</Text>
          <Text style={styles.weatherCondition}>Sunny, Perfect for exploring!</Text>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Explore Categories</Text>
          <View style={styles.categoriesGrid}>
            <TouchableOpacity style={styles.categoryCard}>
              <Text style={styles.categoryName}>Waterfalls</Text>
              <Text style={styles.categoryCount}>25+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryCard}>
              <Text style={styles.categoryName}>Temples</Text>
              <Text style={styles.categoryCount}>40+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryCard}>
              <Text style={styles.categoryName}>Forests</Text>
              <Text style={styles.categoryCount}>15+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryCard}>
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
                <Text style={styles.rating}>★ {destination.rating}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* SOS Button */}
        <TouchableOpacity style={styles.sosButton}>
          <Text style={styles.sosText}>🚨 Emergency SOS</Text>
          <Text style={styles.sosSubtext}>Police: 100 | Medical: 108</Text>
        </TouchableOpacity>

        {/* Cultural Tip */}
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>💡 Cultural Tip</Text>
          <Text style={styles.tipText}>
            Learn basic Santali greetings like "Johar" (Hello) to connect better with local tribal communities!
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
  },
  subtitleText: {
    fontSize: 14,
    color: '#FBC02D',
    marginTop: 2,
  },
  weatherCard: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 3,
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
    marginBottom: 12,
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
  },
  destinationInfo: {
    padding: 16,
  },
  destinationName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
  },
  destinationLocal: {
    fontSize: 14,
    color: '#757575',
    marginTop: 2,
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
  },
  sosButton: {
    backgroundColor: '#D32F2F',
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  sosText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  sosSubtext: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginTop: 4,
  },
  tipCard: {
    backgroundColor: 'rgba(251,192,45,0.2)',
    marginHorizontal: 16,
    marginBottom: 32,
    borderRadius: 16,
    padding: 16,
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
    lineHeight: 20,
  },
});
