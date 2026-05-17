import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Avatar, Title, Caption, List, Divider, ActivityIndicator } from 'react-native-paper';
import { useStudentProfile } from '../context/StudentContext';

const StudentProfileScreen = ({ route }: any) => {
  const { studentId } = route.params;
  const { student, isLoading } = useStudentProfile(studentId);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!student) {
    return (
      <View style={styles.centered}>
        <Title>Student not found</Title>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Avatar.Text size={80} label={student.fullName.split(' ').map(n => n[0]).join('')} />
        <Title>{student.fullName}</Title>
        <Caption>Athlete ID: {student.id}</Caption>
      </View>

      <Divider />

      <List.Section>
        <List.Subheader>Personal Details</List.Subheader>
        <List.Item title="Age" description={student.age.toString()} left={() => <List.Icon icon="cake" />} />
        <List.Item title="Gender" description={student.gender} left={() => <List.Icon icon="gender-transgender" />} />
        <List.Item title="Sport" description={student.primarySport} left={() => <List.Icon icon="run" />} />
      </List.Section>

      <Divider />

      <List.Section>
        <List.Subheader>Academic Details</List.Subheader>
        <List.Item title="Class/Grade" description={student.classGrade} left={() => <List.Icon icon="school" />} />
        <List.Item title="Roll Number" description={student.rollNumber} left={() => <List.Icon icon="numeric" />} />
      </List.Section>

      <Divider />

      <List.Section>
        <List.Subheader>Health Metrics</List.Subheader>
        <List.Item title="Height" description={`${student.height} cm`} left={() => <List.Icon icon="human-male-height" />} />
        <List.Item title="Weight" description={`${student.weight} kg`} left={() => <List.Icon icon="weight-kilogram" />} />
        <List.Item title="BMI" description={student.bmi.toString()} left={() => <List.Icon icon="calculator" />} />
      </List.Section>

      <Divider />

      <List.Section>
        <List.Subheader>Guardian Information</List.Subheader>
        <List.Item title="Name" description={student.guardianName} left={() => <List.Icon icon="account-child" />} />
        <List.Item title="Contact" description={student.guardianContact} left={() => <List.Icon icon="phone" />} />
        <List.Item title="Address" description={student.address} left={() => <List.Icon icon="map-marker" />} />
      </List.Section>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
});

export default StudentProfileScreen;
