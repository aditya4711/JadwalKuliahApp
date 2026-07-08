import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { summaryData } from '../data/mockData';

export default function SummaryScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Ringkasan Mata Kuliah</Text>
      {summaryData.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.courseName}>{item.name}</Text>
            <Text style={styles.sks}>{item.sks} SKS</Text>
          </View>
          <Text style={styles.code}>Kode: {item.code}</Text>
          <Text style={styles.lecturer}>Dosen: {item.lecturer}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, color: '#1a1a1a' },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 10, marginBottom: 12, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  courseName: { fontSize: 16, fontWeight: 'bold', flex: 1 },
  sks: { backgroundColor: '#e0f2fe', color: '#0369a1', fontWeight: 'bold', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  code: { color: '#666', marginTop: 6 },
  lecturer: { color: '#444', marginTop: 2, fontStyle: 'italic' },
});