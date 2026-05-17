import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Button, Avatar, Text, useTheme } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const DashboardScreen = ({ navigation }: any) => {
  const { user, logout } = useAuth();
  const theme = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome back,</Text>
        <Text style={styles.userNameHeader}>{user?.fullName || 'Coach'}</Text>
      </View>

      <View style={[styles.userSection, { backgroundColor: theme.colors.surface }]}>
        <Avatar.Text 
          size={64} 
          label={user?.fullName.split(' ').map(n => n[0]).join('') || 'U'} 
          style={{ backgroundColor: theme.colors.primary }}
          color="#fff"
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user?.fullName}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          <Text style={styles.schoolName}>{user?.schoolName || 'Scout Program'}</Text>
        </View>
      </View>
      
      <View style={styles.grid}>
        <Card style={[styles.card, { backgroundColor: '#E3F2FD' }]} onPress={() => navigation.navigate('Students')}>
          <Card.Content style={styles.cardContent}>
            <View style={[styles.iconContainer, { backgroundColor: '#2196F3' }]}>
              <MaterialCommunityIcons name="account-group" size={32} color="#fff" />
            </View>
            <Title style={styles.cardTitle}>My Athletes</Title>
            <Paragraph style={styles.cardDesc}>Manage roster & profiles</Paragraph>
          </Card.Content>
        </Card>

        <Card style={[styles.card, { backgroundColor: '#FFF3E0' }]} onPress={() => navigation.navigate('Performance')}>
          <Card.Content style={styles.cardContent}>
            <View style={[styles.iconContainer, { backgroundColor: '#FF9800' }]}>
              <MaterialCommunityIcons name="chart-bell-curve-cumulative" size={32} color="#fff" />
            </View>
            <Title style={styles.cardTitle}>Performance</Title>
            <Paragraph style={styles.cardDesc}>Analytics & progress</Paragraph>
          </Card.Content>
        </Card>
      </View>

      <Button 
        mode="outlined" 
        onPress={logout} 
        style={styles.logoutButton}
        icon="logout"
        color={theme.colors.error}
      >
        Sign Out
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 10,
  },
  greeting: {
    fontSize: 16,
    color: '#6B7280',
  },
  userNameHeader: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 25,
    padding: 20,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  userInfo: {
    marginLeft: 15,
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  userEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  schoolName: {
    fontSize: 12,
    color: '#00BFA5',
    marginTop: 4,
    fontWeight: '600',
  },
  grid: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    borderRadius: 16,
    elevation: 2,
  },
  cardContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 8,
  },
  cardDesc: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
    marginTop: 4,
  },
  logoutButton: {
    marginHorizontal: 20,
    marginTop: 40,
    marginBottom: 30,
    borderColor: '#EF4444',
    borderWidth: 1,
  },
});

export default DashboardScreen;
