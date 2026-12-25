import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useLanguage} from '../i18n/LanguageContext';
import {colors} from '../theme';
import Tap from './Tap';

const LANGUAGES = [
  {id: 'id', title: 'Indonesia'},
  {id: 'en', title: 'English'},
];

const LanguagePicker = ({style}) => {
  const {language, chooseLanguage, t} = useLanguage();
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={t('language')}
      style={[styles.row, style]}>
      {LANGUAGES.map(({id, title}) => {
        const selected = id === language;
        return (
          <Tap
            key={id}
            accessibilityRole="radio"
            accessibilityLabel={title}
            accessibilityState={{checked: selected}}
            onPress={() => chooseLanguage(id)}
            style={[styles.option, selected && styles.selected]}>
            <Text style={[styles.text, selected && styles.selectedText]}>
              {title}
            </Text>
          </Tap>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {flexDirection: 'row', gap: 10},
  option: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  selected: {borderColor: colors.primary, backgroundColor: colors.primarySoft},
  text: {fontSize: 15, color: colors.text},
  selectedText: {fontWeight: 'bold', color: colors.primary},
});

export default LanguagePicker;
