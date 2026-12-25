import {Alert} from 'react-native';

/** Runs a store action and shows its error message. Returns true on success. */
export default function runAction(action) {
  try {
    action();
    return true;
  } catch (error) {
    Alert.alert('Belum bisa', error.message);
    return false;
  }
}
