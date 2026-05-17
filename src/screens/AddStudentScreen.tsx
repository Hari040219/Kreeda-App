import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Title, RadioButton, Text } from 'react-native-paper';
import { useStudents } from '../context/StudentContext';

const AddStudentScreen = ({ navigation }: any) => {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [classGrade, setClassGrade] = useState('');
  const [section, setSection] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [primarySport, setPrimarySport] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [guardianContact, setGuardianContact] = useState('');
  const [address, setAddress] = useState('');

  const { addStudent } = useStudents();

  const handleSave = async () => {
    if (!fullName || !age || !classGrade || !primarySport) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const h = parseFloat(height) || 0;
    const w = parseFloat(weight) || 0;
    const bmi = h > 0 ? (w / ((h / 100) * (h / 100))) : 0;

    const success = await addStudent({
      fullName,
      age: parseInt(age),
      gender,
      classGrade,
      section,
      rollNumber,
      primarySport,
      height: h,
      weight: w,
      bmi: parseFloat(bmi.toFixed(2)),
      guardianName,
      guardianContact,
      address,
    });

    if (success) {
      Alert.alert('Success', 'Athlete added successfully', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } else {
      Alert.alert('Error', 'Failed to add athlete');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Title style={styles.title}>New Athlete Details</Title>
      
      <TextInput label="Full Name *" mode="outlined" value={fullName} onChangeText={setFullName} style={styles.input} />
      <TextInput label="Age *" mode="outlined" keyboardType="numeric" value={age} onChangeText={setAge} style={styles.input} />
      
      <View style={styles.row}>
        <Text>Gender: </Text>
        <RadioButton.Group onValueChange={value => setGender(value)} value={gender}>
          <View style={styles.radioRow}>
            <View style={styles.radioItem}><RadioButton value="Male" /><Text>Male</Text></View>
            <View style={styles.radioItem}><RadioButton value="Female" /><Text>Female</Text></View>
          </View>
        </RadioButton.Group>
      </View>

      <TextInput label="Class/Grade *" mode="outlined" value={classGrade} onChangeText={setClassGrade} style={styles.input} />
      <TextInput label="Section" mode="outlined" value={section} onChangeText={setSection} style={styles.input} />
      <TextInput label="Roll Number" mode="outlined" value={rollNumber} onChangeText={setRollNumber} style={styles.input} />
      <TextInput label="Primary Sport *" mode="outlined" value={primarySport} onChangeText={setPrimarySport} style={styles.input} />
      
      <View style={styles.row}>
        <TextInput label="Height (cm)" mode="outlined" keyboardType="numeric" value={height} onChangeText={setHeight} style={[styles.input, { flex: 1, marginRight: 5 }]} />
        <TextInput label="Weight (kg)" mode="outlined" keyboardType="numeric" value={weight} onChangeText={setWeight} style={[styles.input, { flex: 1, marginLeft: 5 }]} />
      </View>

      <TextInput label="Guardian Name" mode="outlined" value={guardianName} onChangeText={setGuardianName} style={styles.input} />
      <TextInput label="Guardian Contact" mode="outlined" keyboardType="phone-pad" value={guardianContact} onChangeText={setGuardianContact} style={styles.input} />
      <TextInput label="Address" mode="outlined" multiline numberOfLines={3} value={address} onChangeText={setAddress} style={styles.input} />

      <Button mode="contained" onPress={handleSave} style={styles.button}>
        Save Athlete
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    marginBottom: 20,
  },
  input: {
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  radioRow: {
    flexDirection: 'row',
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  button: {
    marginTop: 20,
    marginBottom: 40,
  },
});

export default AddStudentScreen;
