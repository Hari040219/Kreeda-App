import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';

const RegisterScreen = ({ navigation }: any) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [schoolAddress, setSchoolAddress] = useState('');
  const [password, setPassword] = useState('');
  
  const { register } = useAuth();

  const handleRegister = async () => {
    if (!fullName || !email || !password || !schoolName) {
      Alert.alert('Error', 'Please fill in required fields');
      return;
    }

    const success = await register({
      fullName,
      email,
      phone,
      schoolName,
      schoolAddress,
      passwordHash: password, // In a real app, hash this
      createdAt: Date.now()
    });

    if (success) {
      Alert.alert('Success', 'Account created! Please login.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') }
      ]);
    } else {
      Alert.alert('Error', 'Registration failed. Email might already be in use.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Register</Text>
      <TextInput label="Full Name" mode="outlined" value={fullName} onChangeText={setFullName} style={styles.input} />
      <TextInput label="Email" mode="outlined" value={email} onChangeText={setEmail} keyboardType="email-address" style={styles.input} />
      <TextInput label="Phone" mode="outlined" value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.input} />
      <TextInput label="School Name" mode="outlined" value={schoolName} onChangeText={setSchoolName} style={styles.input} />
      <TextInput label="School Address" mode="outlined" value={schoolAddress} onChangeText={setSchoolAddress} style={styles.input} />
      <TextInput label="Password" mode="outlined" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
      
      <Button mode="contained" onPress={handleRegister} style={styles.button}>
        Register
      </Button>
      <Button onPress={() => navigation.navigate('Login')}>
        Already have an account? Login
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    marginBottom: 10,
  },
  button: {
    marginTop: 10,
  },
});

export default RegisterScreen;
