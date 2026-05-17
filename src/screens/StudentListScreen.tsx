import React from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { List, FAB, ActivityIndicator, Text, Avatar, useTheme } from 'react-native-paper';
import { useStudents } from '../context/StudentContext';

const StudentListScreen = ({ navigation }: any) => {
  const { students, isLoading, fetchStudents } = useStudents();
  const theme = useTheme();

  if (isLoading && students.length === 0) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'ST';
  };

  const getAvatarColor = (index: number) => {
    const colors = ['#FF6D00', '#00BFA5', '#6200EE', '#03DAC6', '#B00020', '#3700B3'];
    return colors[index % colors.length];
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={students}
        contentContainerStyle={styles.listContainer}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        renderItem={({ item, index }) => (
          <List.Item
            style={styles.listItem}
            titleStyle={styles.listTitle}
            descriptionStyle={styles.listDesc}
            title={item.fullName}
            description={`${item.primarySport} | Class: ${item.classGrade}`}
            left={() => (
              <Avatar.Text 
                size={48} 
                label={getInitials(item.fullName)} 
                style={{ backgroundColor: getAvatarColor(index), marginRight: 10 }} 
                color="#FFF" 
              />
            )}
            right={(props) => <List.Icon {...props} icon="chevron-right" color="#9CA3AF" />}
            onPress={() => navigation.navigate('StudentProfile', { studentId: item.id })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={styles.emptyText}>No students found. Add one!</Text>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={fetchStudents} colors={[theme.colors.primary]} />
        }
      />
      <FAB
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        color="white"
        icon="plus"
        onPress={() => navigation.navigate('AddStudent')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    padding: 10,
    paddingBottom: 80,
  },
  listItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  listDesc: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B7280',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    borderRadius: 28,
  },
});

export default StudentListScreen;
