import React from 'react';
import {Alert, Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useLanguage} from '../i18n/LanguageContext';
import imgBanner from '../assets/images/awan.jpg';
import DemoNote from '../components/DemoNote';
import MainFeature from '../components/MainFeature';
import OboyComponents from '../components/OboyComponents';
import PromoItems from '../components/PromoItems';
import Tap from '../components/Tap';
import {colors, topInset} from '../theme';
import {formatIDR, greeting} from '../utils/format';

const HomeScreen = ({balance, onBook, onPayment}) => {
  const {t} = useLanguage();
  const showUnavailable = title => Alert.alert(title, t('unavailable'));
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Image style={styles.imageBanner} source={imgBanner} />
      <Text style={styles.greetingText}>
        {t(greeting(new Date().getHours()))}!
      </Text>
      <View style={styles.body}>
        <View style={styles.wrapperOboy}>
          <View style={styles.textOboy}>
            <Text style={styles.balance}>{t('balance')}</Text>
            <Text style={styles.balance}>{formatIDR(balance)}</Text>
          </View>
          <DemoNote style={styles.demo}>{t('balanceDemo')}</DemoNote>
          <View style={styles.garisDiOboy} />
          <OboyComponents
            onPayment={onPayment}
            onUnavailable={showUnavailable}
          />
        </View>
        <Tap onPress={() => onBook('bike')} style={styles.search}>
          <Text style={styles.searchTitle}>{t('whereTo')}</Text>
          <Text style={styles.searchBody}>{t('whereToBody')}</Text>
        </Tap>
        <View style={styles.features}>
          <MainFeature onBook={onBook} onUnavailable={showUnavailable} />
        </View>
        <View style={styles.dividers} />
        <Text style={styles.sectionTitle}>{t('promos')}</Text>
        <PromoItems onBook={onBook} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.white},
  content: {paddingBottom: 24},
  body: {width: '100%', maxWidth: 840, alignSelf: 'center'},
  imageBanner: {height: 140, width: '100%'},
  greetingText: {
    fontSize: 17,
    fontWeight: 'bold',
    position: 'absolute',
    alignSelf: 'center',
    top: topInset + 6,
    color: colors.text,
  },
  wrapperOboy: {
    marginHorizontal: 18,
    minHeight: 150,
    marginTop: -50,
    paddingBottom: 14,
    backgroundColor: colors.white,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 2},
    borderRadius: 10,
  },
  textOboy: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 12,
    marginTop: 12,
  },
  balance: {fontSize: 17, fontWeight: 'bold', color: colors.text},
  garisDiOboy: {
    height: 0.8,
    backgroundColor: '#adadad',
    marginTop: 10,
    marginHorizontal: 10,
  },
  demo: {marginHorizontal: 12, marginTop: 8},
  search: {
    marginHorizontal: 18,
    marginTop: 18,
    padding: 16,
    borderRadius: 12,
    backgroundColor: colors.primary,
  },
  searchTitle: {fontSize: 19, fontWeight: 'bold', color: colors.white},
  searchBody: {fontSize: 14, color: colors.white, marginTop: 3},
  features: {marginHorizontal: 18},
  dividers: {height: 15, backgroundColor: '#ededed', marginVertical: 20},
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
    marginHorizontal: 18,
    marginBottom: 14,
  },
});

export default HomeScreen;
