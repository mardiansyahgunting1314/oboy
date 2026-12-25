import React, {Component} from 'react';
import {
  ActivityIndicator,
  AppState,
  BackHandler,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import ActiveTripBar from './components/ActiveTripBar';
import TabBar from './components/TabBar';
import AccountScreen from './screens/AccountScreen';
import ActivityScreen from './screens/ActivityScreen';
import BookingScreen from './screens/BookingScreen';
import HomeScreen from './screens/HomeScreen';
import InboxScreen from './screens/InboxScreen';
import RewardsScreen from './screens/RewardsScreen';
import TopUpScreen from './screens/TopUpScreen';
import TripScreen from './screens/TripScreen';
import WalletScreen from './screens/WalletScreen';
import {colors} from './theme';

const TAB_SCREENS = {
  home: HomeScreen,
  activity: ActivityScreen,
  payment: WalletScreen,
  inbox: InboxScreen,
  account: AccountScreen,
};

const STACK_SCREENS = {
  booking: BookingScreen,
  trip: TripScreen,
  topUp: TopUpScreen,
  rewards: RewardsScreen,
};

const styles = StyleSheet.create({
  app: {flex: 1, backgroundColor: colors.surface},
  loading: {flex: 1, justifyContent: 'center'},
});

/** Root component: connects the store to the screens and handles navigation. */
export default class OboyApp extends Component {
  // `revision` changes with the store, so PureComponent screens render again.
  state = {ready: false, tab: 'home', stack: [], revision: 0};

  async componentDidMount() {
    const {store} = this.props;
    this.unsubscribe = store.subscribe(() =>
      this.setState(({revision}) => ({revision: revision + 1})),
    );
    this.appState = AppState.addEventListener('change', status => {
      if (status === 'active') {
        store.resume();
      }
    });
    this.backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      this.handleBack,
    );
    await store.load();
    this.setState({ready: true});
  }

  componentWillUnmount() {
    this.unsubscribe();
    this.appState.remove();
    this.backHandler.remove();
    this.props.store.dispose();
  }

  handleBack = () => {
    const {stack, tab} = this.state;
    if (stack.length) {
      this.goBack();
      return true;
    }
    if (tab !== 'home') {
      this.selectTab('home');
      return true;
    }
    return false;
  };

  navigate = (name, params = {}) => {
    const {activeTrip} = this.props.store.state;
    // Only one trip can run at a time, so show it instead of a new order form.
    const route =
      name === 'booking' && activeTrip
        ? {name: 'trip', params: {tripId: activeTrip.id}}
        : {name, params};
    this.setState(({stack}) => ({stack: [...stack, route]}));
  };

  replace = (name, params = {}) =>
    this.setState(({stack}) => ({
      stack: [...stack.slice(0, -1), {name, params}],
    }));

  goBack = () => this.setState(({stack}) => ({stack: stack.slice(0, -1)}));

  selectTab = tab => this.setState({tab, stack: []});

  renderScreen() {
    const {store} = this.props;
    const {tab, stack, revision} = this.state;
    const route = stack[stack.length - 1];
    const Screen = route ? STACK_SCREENS[route.name] : TAB_SCREENS[tab];
    return (
      <Screen
        key={route ? `${stack.length}-${route.name}` : tab}
        store={store}
        revision={revision}
        params={route?.params}
        navigate={this.navigate}
        replace={this.replace}
        goBack={this.goBack}
        selectTab={this.selectTab}
      />
    );
  }

  renderBottom() {
    const {store} = this.props;
    const {tab, stack} = this.state;
    const {activeTrip} = store.state;
    if (stack.length) {
      return null;
    }
    return (
      <>
        {activeTrip && (
          <ActiveTripBar
            trip={activeTrip}
            phase={activeTrip.phaseAt(Date.now())}
            onPress={() => this.navigate('trip', {tripId: activeTrip.id})}
          />
        )}
        <TabBar
          active={tab}
          unreadCount={store.unreadCount}
          onSelect={this.selectTab}
        />
      </>
    );
  }

  render() {
    return (
      <View style={styles.app}>
        <StatusBar
          barStyle="dark-content"
          translucent
          backgroundColor="transparent"
        />
        {this.state.ready ? (
          <>
            <View style={styles.app}>{this.renderScreen()}</View>
            {this.renderBottom()}
          </>
        ) : (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        )}
      </View>
    );
  }
}
