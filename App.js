import React, {useEffect, useReducer, useRef, useState} from 'react';
import {Alert, BackHandler, StatusBar, StyleSheet, View} from 'react-native';
import BottomNav from './source/components/BottomNav';
import TripBar from './source/components/TripBar';
import {LanguageProvider, useLanguage} from './source/i18n/LanguageContext';
import BookingScreen from './source/screens/BookingScreen';
import HomeScreen from './source/screens/HomeScreen';
import IntroScreen from './source/screens/IntroScreen';
import {
  AccountScreen,
  ActivityScreen,
  InboxScreen,
  PaymentScreen,
} from './source/screens/TabScreens';
import TripScreen from './source/screens/TripScreen';
import {
  canCancel,
  initialState,
  PHASES,
  tripReducer,
} from './source/state/tripReducer';
import {useIntro} from './source/state/useIntro';

const Main = () => {
  const {t} = useLanguage();
  const [state, dispatch] = useReducer(tripReducer, initialState);
  const intro = useIntro();
  const [tab, setTab] = useState('home');
  // Full-screen page above the tabs: null, 'trip' or {booking: serviceId}.
  const [page, setPage] = useState(null);
  const {activeTrip, balance, history, messages} = state;

  // Runs here, not in TripScreen, so a trip continues on every screen.
  const running = Boolean(activeTrip && PHASES[activeTrip.status]);
  useEffect(() => {
    if (!running) {
      return undefined;
    }
    const timer = setInterval(() => dispatch({type: 'TICK'}), 1000);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (page) {
          setPage(null);
          return true;
        }
        if (tab !== 'home') {
          setTab('home');
          return true;
        }
        return false;
      },
    );
    return () => subscription.remove();
  }, [page, tab]);

  // The ride can start while the confirmation is open, so check the trip as it
  // is now, not as it was when the dialog appeared.
  const latestTrip = useRef(activeTrip);
  latestTrip.current = activeTrip;
  const cancelTrip = () => {
    if (latestTrip.current && canCancel(latestTrip.current)) {
      dispatch({type: 'CANCEL'});
      setPage(null);
    } else {
      Alert.alert(t('cancelTooLate'), t('cancelTooLateBody'));
    }
  };

  const openTrip = () => setPage('trip');
  const startBooking = serviceId =>
    setPage(activeTrip ? 'trip' : {booking: serviceId});

  const renderPage = () => {
    if (page === 'trip' && activeTrip) {
      return (
        <TripScreen
          trip={activeTrip}
          onBack={() => setPage(null)}
          onCancel={cancelTrip}
          onClose={rating => {
            dispatch({type: 'CLOSE_TRIP', rating});
            setPage(null);
            setTab('activity');
          }}
        />
      );
    }
    if (page?.booking) {
      return (
        <BookingScreen
          initialService={page.booking}
          balance={balance}
          onBack={() => setPage(null)}
          onBook={order => {
            dispatch({type: 'BOOK', ...order});
            openTrip();
          }}
        />
      );
    }
    return null;
  };

  const renderTab = () => {
    switch (tab) {
      case 'activity':
        return (
          <ActivityScreen
            activeTrip={activeTrip}
            history={history}
            onOpenTrip={openTrip}
          />
        );
      case 'payment':
        return (
          <PaymentScreen
            balance={balance}
            onTopUp={amount => dispatch({type: 'TOP_UP', amount})}
          />
        );
      case 'inbox':
        return <InboxScreen messages={messages} />;
      case 'account':
        return <AccountScreen history={history} />;
      default:
        return (
          <HomeScreen
            balance={balance}
            onBook={startBooking}
            onPayment={() => setTab('payment')}
          />
        );
    }
  };

  const renderContent = () => {
    if (intro.visible === null) {
      return null;
    }
    if (intro.visible) {
      return <IntroScreen onDone={intro.finish} />;
    }
    return (
      renderPage() || (
        <>
          <View style={styles.app}>{renderTab()}</View>
          {activeTrip && <TripBar trip={activeTrip} onPress={openTrip} />}
          <BottomNav current={tab} onChange={setTab} />
        </>
      )
    );
  };

  return (
    <View style={styles.app}>
      <StatusBar
        barStyle="dark-content"
        translucent
        backgroundColor="rgba(0,0,0,0)"
      />
      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({app: {flex: 1}});

const App = () => (
  <LanguageProvider>
    <Main />
  </LanguageProvider>
);

export default App;
