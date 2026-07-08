import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { meetingsData } from '../data/mockData';

export default function MeetingsScreen() {
  // Component Pemisah Antar Item
  const renderSeparator = () => <View style={styles.separator} />;

  // Component Header Daftar
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle}>Daftar Pertemuan Kuliah</Text>
      <Text style={styles.headerSubtitle}>Total {meetingsData.length} Pertemuan Terjadwal</Text>
    </View>
  );

  // Component Tampilan Jika Data Kosong
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Tidak ada data pertemuan tersedia.</Text>
    </View>
  );

  return (
    <FlatList
      style={styles.container}
      data={meetingsData}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={renderSeparator}
      ListHeaderComponent={renderHeader}
      ListEmptyComponent={renderEmpty}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.course}>{item.course}</Text>
          <Text style={styles.session}>Pertemuan ke-{item.session}</Text>
          <Text style={styles.topic}>Topik: {item.topic}</Text>
          <Text style={styles.date}>Tanggal: {item.date}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  headerContainer: { marginBottom: 16 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#1a1a1a' },
  headerSubtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 10 },
  course: { fontSize: 16, fontWeight: 'bold', color: '#2563eb' },
  session: { fontSize: 14, fontWeight: '600', color: '#475569', marginTop: 4 },
  topic: { fontSize: 14, color: '#334155', marginTop: 6 },
  date: { fontSize: 12, color: '#94a3b8', marginTop: 8 },
  separator: { height: 12 },
  emptyContainer: { padding: 32, alignItems: 'center' },
  emptyText: { color: '#94a3b8', fontSize: 16 },
});