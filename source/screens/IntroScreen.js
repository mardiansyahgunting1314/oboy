import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import Button from '../components/Button';
import IconBadge from '../components/IconBadge';
import {colors, topInset} from '../theme';

const POINTS = [
  ['Tanpa login', 'Internet hanya dipakai untuk memuat peta.'],
  ['Hanya simulasi', 'Pesanan, driver, dan saldo tidak sungguhan.'],
  ['Open source', 'Lisensi MIT, kodenya terbuka di GitHub.'],
];

const IntroScreen = ({onDone}) => (
  <View style={styles.screen}>
    <ScrollView contentContainerStyle={styles.content}>
      <IconBadge icon="🛵" size={112} style={styles.image} />
      <Text accessibilityRole="header" style={styles.title}>
        Selamat datang di Oboy
      </Text>
      <Text style={styles.lead}>
        Coba rasanya memesan ojek, dalam mode demo.
      </Text>
      {POINTS.map(([title, body]) => (
        <View key={title} style={styles.point}>
          <Text style={styles.pointTitle}>{title}</Text>
          <Text style={styles.pointBody}>{body}</Text>
        </View>
      ))}
    </ScrollView>
    <View style={styles.footer}>
      <Button title="Mulai" onPress={onDone} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.white},
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingTop: topInset + 40,
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  image: {alignSelf: 'center'},
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.text,
    marginTop: 20,
  },
  lead: {
    fontSize: 15,
    textAlign: 'center',
    color: colors.muted,
    marginTop: 6,
    marginBottom: 24,
  },
  point: {
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: colors.primarySoft,
  },
  pointTitle: {fontSize: 15, fontWeight: 'bold', color: colors.text},
  pointBody: {fontSize: 14, color: colors.text, marginTop: 3},
  footer: {padding: 24, width: '100%', maxWidth: 560, alignSelf: 'center'},
});

export default IntroScreen;
