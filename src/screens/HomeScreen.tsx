import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export interface KulinerItem {
  id: number;
  judul: string;
  kategori: string;
  asalDaerah: string;
  harga: string;
  deskripsi: string;
}

const DAFTAR_KULINER: KulinerItem[] = [
  {
    id: 1,
    judul: 'Mie Aceh Kepiting',
    kategori: 'Hidangan Utama',
    asalDaerah: 'Banda Aceh',
    harga: 'Rp 35.000',
    deskripsi:
      'Mi tebal berbumbu kari khas Aceh dengan irisan daging kepiting segar, sayuran, dan pilihan tumis atau kuah.',
  },
  {
    id: 2,
    judul: 'Rujak Aceh',
    kategori: 'Buah & Segar',
    asalDaerah: 'Aceh Besar',
    harga: 'Rp 15.000',
    deskripsi:
      'Perpaduan buah tropis segar seperti mangga, nanas, kedondong, pisang batu, dan buah rumbia dengan bumbu kacang gurih-manis.',
  },
  {
    id: 3,
    judul: 'Kuah Pliek U',
    kategori: 'Sayur Tradisional',
    asalDaerah: 'Pidie',
    harga: 'Rp 22.000',
    deskripsi:
      'Masakan berkuah kaya rempah berbahan dasar ampas kelapa fermentasi (pliek u), daun melinjo, kacang panjang, dan nangka muda.',
  },
  {
    id: 4,
    judul: 'Ayam Tangkap',
    kategori: 'Lauk Khas',
    asalDaerah: 'Aceh Besar',
    harga: 'Rp 28.000',
    deskripsi:
      'Potongan ayam goreng berempah yang disajikan bersama tumisan daun temurui dan daun kari yang renyah dan harum.',
  },
  {
    id: 5,
    judul: 'Kopi Gayo Sanger',
    kategori: 'Minuman',
    asalDaerah: 'Takengon',
    harga: 'Rp 14.000',
    deskripsi:
      'Kopi hitam pekat asal dataran tinggi Gayo yang diracik dengan susu kental manis dan sedikit gula dalam takaran khas.',
  },
  {
    id: 6,
    judul: 'Timphan',
    kategori: 'Kue Tradisional',
    asalDaerah: 'Banda Aceh',
    harga: 'Rp 5.000',
    deskripsi:
      'Kue basah kukus berbalut daun pisang dari campuran tepung ketan dan pisang dengan isian srikaya atau kelapa parut.',
  },
];

export default function HomeScreen({ navigation }: { navigation: any }) {
  const renderItem = ({ item }: { item: KulinerItem }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() =>
        navigation.navigate('Detail', {
          id: item.id,
          judul: item.judul,
          kategori: item.kategori,
          asalDaerah: item.asalDaerah,
          harga: item.harga,
          deskripsi: item.deskripsi,
        })
      }
    >
      <View style={styles.cardHeader}>
        <Text style={styles.badge}>{item.kategori}</Text>
        <Text style={styles.priceText}>{item.harga}</Text>
      </View>
      <Text style={styles.cardTitle}>{item.judul}</Text>
      <Text style={styles.originText}>Asal: {item.asalDaerah}</Text>
      <Text style={styles.cardDesc} numberOfLines={2}>
        {item.deskripsi}
      </Text>
      <Text style={styles.linkText}>{'Lihat Detail & Review ->'}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Katalog Kuliner Khas Aceh</Text>
        <Text style={styles.bannerSubtitle}>
          Pilih salah satu menu untuk melihat detail lengkap, parameter rute, atau menulis review.
        </Text>
      </View>

      <FlatList
        data={DAFTAR_KULINER}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  banner: {
    backgroundColor: '#0F4C81',
    padding: 16,
    margin: 16,
    marginBottom: 8,
    borderRadius: 14,
  },
  bannerTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', marginBottom: 4 },
  bannerSubtitle: { color: '#DBEAFE', fontSize: 13, lineHeight: 19 },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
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
  priceText: { color: '#0F766E', fontSize: 13, fontWeight: '700' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 2 },
  originText: { fontSize: 12, color: '#64748B', marginBottom: 6, fontWeight: '600' },
  cardDesc: { fontSize: 13, color: '#475569', lineHeight: 19, marginBottom: 10 },
  linkText: { fontSize: 13, fontWeight: '700', color: '#EA580C' },
});