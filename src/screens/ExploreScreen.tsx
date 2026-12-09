import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const TOPIK_POPULER = [
  {
    id: 101,
    judul: 'Integrasi REST API dengan Fetch & Axios',
    kategori: 'Networking',
    durasi: '2 x 50 Menit',
    deskripsi:
      'Mengambil dan mengirim data JSON dari server backend ke ' +
      'aplikasi React Native menggunakan Fetch API dan state loading.',
  },
  {
    id: 102,
    judul: 'Penyimpanan Lokal dengan AsyncStorage',
    kategori: 'Local Storage',
    durasi: '2 x 50 Menit',
    deskripsi:
      'Menyimpan token autentikasi dan preferensi pengguna secara ' +
      'persisten di penyimpanan lokal perangkat.',
  },
  {
    id: 103,
    judul: 'Akses Kamera & Lokasi (Expo SDK)',
    kategori: 'Device API',
    durasi: '2 x 50 Menit',
    deskripsi:
      'Memanfaatkan fitur hardware smartphone seperti kamera, ' +
      'galeri foto, dan sensor GPS menggunakan modul resmi Expo.',
  },
];

export default function ExploreScreen({ navigation }: { navigation: any }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerBox}>
        <Text style={styles.title}>Eksplorasi Topik Lanjutan</Text>
        <Text style={styles.subtitle}>
          Halaman ini berada pada Tab Explore. Kamu juga dapat membuka layar
          Detail di dalam Tab Home dari sini.
        </Text>
      </View>

      {TOPIK_POPULER.map((topik) => (
        <View key={topik.id} style={styles.topicCard}>
          <Text style={styles.topicCategory}>{topik.kategori}</Text>
          <Text style={styles.topicTitle}>{topik.judul}</Text>
          <Text style={styles.topicDesc}>{topik.deskripsi}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              navigation.navigate('Home', {
                screen: 'Detail',
                params: topik,
              })
            }
          >
            <Text style={styles.buttonText}>{'Buka di Detail Tab Home ->'}</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9' },
  content: { padding: 16 },
  headerBox: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  title: { fontSize: 18, fontWeight: '700', color: '#0F172A', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#475569', lineHeight: 19 },
  topicCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  topicCategory: { fontSize: 12, fontWeight: '700', color: '#D9531E', marginBottom: 4 },
  topicTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 6 },
  topicDesc: { fontSize: 13, color: '#475569', lineHeight: 19, marginBottom: 12 },
  button: {
    backgroundColor: '#1E3A5F',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  buttonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
});