import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useLanguage} from '../i18n/LanguageContext';
import Tap from './Tap';
import {colors, topInset} from '../theme';

const ScreenHeader = ({title, onBack}) => {
  const {t} = useLanguage();
  return (
    <View style={styles.header}>
      {onBack && (
        <Tap
          accessibilityLabel={t('back')}
          hitSlop={8}
          onPress={onBack}
          style={styles.back}>
          <Text style={styles.backText}>←</Text>
        </Tap>
      )}
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingTop: topInset + 10,
    paddingBottom: 12,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  back: {width: 48, height: 48, justifyContent: 'center'},
  backText: {fontSize: 26, color: colors.text},
  title: {fontSize: 20, fontWeight: 'bold', color: colors.text},
});

export default ScreenHeader;
