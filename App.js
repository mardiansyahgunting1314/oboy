import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {Component} from 'react';
import OboyStore from './source/data/OboyStore';
import OboyApp from './source/OboyApp';

export default class App extends Component {
  store = new OboyStore({storage: AsyncStorage});

  render() {
    return <OboyApp store={this.store} />;
  }
}
