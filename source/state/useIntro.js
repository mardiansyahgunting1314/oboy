import AsyncStorage from '@react-native-async-storage/async-storage';
import {useEffect, useState} from 'react';

const KEY = 'oboy.introSeen';

// visible is null until storage is read, so the intro never flashes.
export const useIntro = () => {
  const [visible, setVisible] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then(value => setVisible(value === null))
      .catch(() => setVisible(true));
  }, []);

  const finish = () => {
    setVisible(false);
    // If saving fails, the intro simply shows again next time.
    AsyncStorage.setItem(KEY, '1').catch(() => {});
  };

  return {visible, finish};
};
