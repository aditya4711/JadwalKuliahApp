import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { scheduleSections } from '../data/mockData';

export default function ScheduleScreen() {
  return (
    <SectionList
      style={styles.container}
      sections={scheduleSections}
      keyExtractor={(item) => item.id}
      renderSectionHeader={({ section: { title } }) => (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderTitle}>{title}</Text>
        </View>
      )}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.courseName}>{item.course}</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailText}>📍 {item.room}</Text>
            <Text style={styles.detailText}>⏰ {item.time}</Text>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingHorizontal: 16 },
  sectionHeader: {
    backgroundColor: '#1e293b',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginTop: 16,
    marginBottom: 8,
  },
  sectionHeaderTitle: { fontSize: 18, fontWeight: 'bold', color: '#ffffff' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 8, marginBottom: 8, borderLeftWidth: 4, borderLeftColor: '#2563eb' },
  courseName: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  detailText: { fontSize: 13, color: '#64748b' },
});