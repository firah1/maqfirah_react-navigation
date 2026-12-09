import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function ReviewScreen({
  route,
  navigation,
}: {
  route: any;
  navigation: any;
}) {
  const { judul = 'Kuliner Aceh', asalDaerah = 'Aceh' } = route.params || {};
  const [catatan, setCatatan] = useState('');
  const [daftarReview, setDaftarReview] = useState<string[]>([
    `Rasa ${judul} khas ${asalDaerah} sangat autentik dan pas di lidah.`,
  ]);

  const handleSimpan = () => {
    const bersih = catatan.trim();
    if (!bersih) return;
    setDaftarReview((prev) => [bersih, ...prev]);
    setCatatan('');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.title}>Review: {judul}</Text>
        <Text style={styles.subtitle}>Daerah: {asalDaerah}</Text>

        <TextInput
          style={styles.input}
          placeholder="Tulis catatan rasa, porsi, atau rekomendasi tempat..."
          placeholderTextColor="#94A3B8"
          value={catatan}
          onChangeText={setCatatan}
          multiline
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSimpan}>
          <Text style={styles.saveButtonText}>Simpan Review</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.listHeading}>Daftar Review ({daftarReview.length})</Text>
        {daftarReview.map((item, index) => (
          <View key={index} style={styles.reviewItem}>
            <Text style={styles.reviewText}>• {item}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>{'<- Kembali ke Detail'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  content: { padding: 16, paddingBottom: 28 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 14,
  },
  title: { fontSize: 18, fontWeight: '700', color: '#0F172A' },
  subtitle: { fontSize: 13, color: '#64748B', marginTop: 2, marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 12,
    minHeight: 84,
    textAlignVertical: 'top',
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 12,
  },
  saveButton: {
    backgroundColor: '#0F766E',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  listHeading: { fontSize: 15, fontWeight: '700', color: '#0F4C81', marginBottom: 10 },
  reviewItem: {
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  reviewText: { fontSize: 13, color: '#334155', lineHeight: 19 },
  backButton: {
    backgroundColor: '#0F4C81',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
});