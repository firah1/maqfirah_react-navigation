import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function DetailScreen({
  route,
  navigation,
}: {
  route: any;
  navigation: any;
}) {
  const {
    id = '-',
    judul = 'Tanpa Judul',
    kategori = 'Umum',
    asalDaerah = 'Aceh',
    harga = '-',
    deskripsi = 'Tidak ada deskripsi kuliner.',
  } = route.params || {};

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <View style={styles.metaRow}>
          <Text style={styles.badge}>{kategori}</Text>
          <Text style={styles.idText}>ID #{id} • {asalDaerah}</Text>
        </View>

        <Text style={styles.title}>{judul}</Text>
        <Text style={styles.price}>Kisaran Harga: {harga}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionLabel}>Deskripsi Kuliner</Text>
        <Text style={styles.description}>{deskripsi}</Text>

        <View style={styles.paramBox}>
          <Text style={styles.paramTitle}>Isi Objek route.params:</Text>
          <Text style={styles.paramCode}>
            {JSON.stringify(
              { id, judul, kategori, asalDaerah, harga },
              null,
              2
            )}
          </Text>
        </View>
      </View>

      <View style={styles.actionGroup}>
        <TouchableOpacity
          style={styles.reviewButton}
          onPress={() =>
            navigation.navigate('Review', {
              id,
              judul,
              asalDaerah,
            })
          }
        >
          <Text style={styles.reviewButtonText}>
            {'Tulis Review Kuliner ->'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() =>
            navigation.push('Detail', {
              id: Number(id) + 10,
              judul: `${judul} (Spesial)`,
              kategori,
              asalDaerah,
              harga,
              deskripsi:
                'Layar ini dibuka dengan navigation.push() untuk menumpuk layar Detail baru di atas tumpukan saat ini.',
            })
          }
        >
          <Text style={styles.secondaryButtonText}>
            + Push Layar Detail Baru
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.primaryButtonText}>
            {'<- Kembali 1 Layar (goBack)'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.outlineButton}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.outlineButtonText}>
            Kembali ke Awal Stack (popToTop)
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  content: { padding: 16, paddingBottom: 28 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    backgroundColor: '#E0F2FE',
    color: '#0369A1',
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  idText: { fontSize: 12, fontWeight: '600', color: '#64748B' },
  title: { fontSize: 22, fontWeight: '700', color: '#0F172A', marginBottom: 4 },
  price: { fontSize: 14, fontWeight: '700', color: '#0F766E' },
  divider: { height: 1, backgroundColor: '#E2E8F0', marginVertical: 14 },
  sectionLabel: { fontSize: 14, fontWeight: '700', color: '#0F4C81', marginBottom: 6 },
  description: { fontSize: 14, color: '#334155', lineHeight: 22, marginBottom: 16 },
  paramBox: { backgroundColor: '#0F172A', padding: 12, borderRadius: 10 },
  paramTitle: { color: '#94A3B8', fontSize: 12, marginBottom: 4, fontWeight: '600' },
  paramCode: { color: '#38BDF8', fontFamily: 'monospace', fontSize: 12 },
  actionGroup: { marginTop: 16 },
  reviewButton: {
    backgroundColor: '#0F766E',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  reviewButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  secondaryButton: {
    backgroundColor: '#EA580C',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  secondaryButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  primaryButton: {
    backgroundColor: '#0F4C81',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  primaryButtonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  outlineButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#0F4C81',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  outlineButtonText: { color: '#0F4C81', fontWeight: '700', fontSize: 14 },
});