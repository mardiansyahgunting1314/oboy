import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {I18nManager} from 'react-native';
import {dictionary, languageForLocale, translate} from './dictionary';

const KEY = 'oboy.language';
const LanguageContext = createContext(null);

const phoneLanguage = () =>
  languageForLocale(I18nManager.getConstants().localeIdentifier);

export const LanguageProvider = ({children}) => {
  // null until the saved choice is read, so the wrong language never flashes.
  const [language, setLanguage] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then(saved => setLanguage(dictionary[saved] ? saved : phoneLanguage()))
      .catch(() => setLanguage(phoneLanguage()));
  }, []);

  const value = useMemo(
    () => ({
      language,
      t: (key, params) => translate(language, key, params),
      chooseLanguage: next => {
        setLanguage(next);
        AsyncStorage.setItem(KEY, next).catch(() => {});
      },
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {language && children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
