import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, FlatList } from 'react-native';
import { Title, Card, List, FAB, Portal, Modal, TextInput, Button, Text, Avatar, useTheme } from 'react-native-paper';
import { LineChart } from 'react-native-chart-kit';
import { useStudents } from '../context/StudentContext';
import { usePerformance } from '../context/PerformanceContext';

const PerformanceScreen = () => {
  const { students } = useStudents();
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null);
  const { records, addPerformance } = usePerformance(selectedStudentId || undefined);
  const theme = useTheme();
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [testType, setTestType] = useState('');
  const [value, setValue] = useState('');

  const chartData = {
    labels: records.map(r => new Date(r.date).toLocaleDateString().split('/')[0] + '/' + new Date(r.date).toLocaleDateString().split('/')[1]),
    datasets: [{
      data: records.map(r => r.value),
    }]
  };

  const handleAdd = async () => {
    if (selectedStudentId && testType && value) {
      await addPerformance({
        studentId: selectedStudentId,
        testType,
        value: parseFloat(value),
        unit: 'score',
        attemptNumber: records.length + 1,
        date: Date.now()
      });
      setIsModalVisible(false);
      setTestType('');
      setValue('');
    }
  };

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'ST';

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {!selectedStudentId ? (
        <FlatList
          data={students}
          contentContainerStyle={styles.listContainer}
          keyExtractor={(item) => item.id?.toString() || ''}
          renderItem={({ item, index }) => (
            <List.Item
              style={styles.listItem}
              titleStyle={styles.listTitle}
              title={item.fullName}
              description="Select to view performance"
              left={() => (
                <Avatar.Text 
                  size={48} 
                  label={getInitials(item.fullName)} 
                  style={{ backgroundColor: theme.colors.accent, marginRight: 10 }} 
                />
              )}
              right={(props) => <List.Icon {...props} icon="chart-line" color={theme.colors.primary} />}
              onPress={() => setSelectedStudentId(item.id || null)}
            />
          )}
        />
      ) : (
        <ScrollView style={styles.container}>
          <View style={styles.header}>
            <Button icon="arrow-left" mode="text" onPress={() => setSelectedStudentId(null)} color={theme.colors.primary}>
              Back to Students
            </Button>
          </View>
          
          <Title style={styles.title}>Progress Chart</Title>
          {records.length > 1 ? (
            <View style={styles.chartContainer}>
              <LineChart
                data={chartData}
                width={Dimensions.get('window').width - 40}
                height={220}
                chartConfig={{
                  backgroundColor: theme.colors.primary,
                  backgroundGradientFrom: theme.colors.primary,
                  backgroundGradientTo: '#FF8A65',
                  decimalPlaces: 1,
                  color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                  style: { borderRadius: 16 }
                }}
                bezier
                style={styles.chart}
              />
            </View>
          ) : (
            <Card style={styles.card}>
              <Card.Content style={styles.emptyCard}>
                <List.Icon icon="chart-bar" color="#9CA3AF" style={{margin:0}} />
                <Text style={styles.emptyText}>Not enough data for chart</Text>
              </Card.Content>
            </Card>
          )}

          <List.Section style={styles.recordsSection}>
            <List.Subheader style={styles.subHeader}>Recent Records</List.Subheader>
            {records.slice().reverse().map((r, i) => (
              <Card key={i} style={styles.recordCard}>
                <List.Item
                  title={r.testType}
                  titleStyle={{fontWeight: 'bold'}}
                  description={`Value: ${r.value} ${r.unit || ''} | ${new Date(r.date).toLocaleDateString()}`}
                  left={props => <View style={[styles.iconBg, {backgroundColor: theme.colors.accent}]}><List.Icon {...props} icon="trending-up" color="white" /></View>}
                />
              </Card>
            ))}
          </List.Section>
        </ScrollView>
      )}

      {selectedStudentId && (
        <FAB
          style={[styles.fab, { backgroundColor: theme.colors.primary }]}
          color="white"
          icon="plus"
          onPress={() => setIsModalVisible(true)}
        />
      )}

      <Portal>
        <Modal visible={isModalVisible} onDismiss={() => setIsModalVisible(false)} contentContainerStyle={styles.modal}>
          <Title style={styles.modalTitle}>Add Record</Title>
          <TextInput label="Test Type" value={testType} onChangeText={setTestType} mode="outlined" style={styles.input} theme={{colors: {primary: theme.colors.primary}}} />
          <TextInput label="Value" value={value} onChangeText={setValue} keyboardType="numeric" mode="outlined" style={styles.input} theme={{colors: {primary: theme.colors.primary}}} />
          <Button mode="contained" onPress={handleAdd} style={styles.saveButton} color={theme.colors.primary}>Save Record</Button>
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContainer: { padding: 15 },
  listItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  listTitle: { fontWeight: 'bold', fontSize: 16 },
  header: { padding: 10, alignItems: 'flex-start' },
  title: { paddingHorizontal: 20, paddingTop: 10, fontSize: 22, fontWeight: 'bold', color: '#1F2937' },
  chartContainer: { alignItems: 'center', marginVertical: 15, elevation: 4, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: {width:0, height:2} },
  chart: { borderRadius: 16 },
  card: { marginHorizontal: 20, marginVertical: 10, borderRadius: 12 },
  emptyCard: { alignItems: 'center', padding: 20 },
  emptyText: { color: '#6B7280', marginTop: 10 },
  recordsSection: { paddingHorizontal: 15 },
  subHeader: { fontSize: 18, fontWeight: 'bold', color: '#374151' },
  recordCard: { marginBottom: 10, borderRadius: 12, backgroundColor: '#fff', elevation: 1 },
  iconBg: { borderRadius: 8, padding: 2, margin: 8, justifyContent: 'center', alignItems: 'center' },
  fab: { position: 'absolute', margin: 16, right: 0, bottom: 0, borderRadius: 28 },
  modal: { backgroundColor: 'white', padding: 25, margin: 20, borderRadius: 16 },
  modalTitle: { textAlign: 'center', marginBottom: 15, fontSize: 20, fontWeight: 'bold' },
  input: { marginBottom: 15 },
  saveButton: { marginTop: 10, paddingVertical: 6, borderRadius: 8 },
});

export default PerformanceScreen;
