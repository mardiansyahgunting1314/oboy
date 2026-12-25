import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useLanguage} from '../i18n/LanguageContext';
import IconBadge from './IconBadge';
import {SERVICES} from '../data/services';
import {colors} from '../theme';
import {pointOnRoute, projectRoute} from '../utils/route';

const percent = value => `${value * 100}%`;
const STREETS = [0.15, 0.38, 0.62, 0.85];

const RouteLine = ({start, end}) => (
  <>
    <View
      style={[
        styles.route,
        styles.horizontal,
        {
          left: percent(Math.min(start.x, end.x)),
          top: percent(start.y),
          width: percent(Math.abs(end.x - start.x)),
        },
      ]}
    />
    <View
      style={[
        styles.route,
        styles.vertical,
        {
          left: percent(end.x),
          top: percent(Math.min(start.y, end.y)),
          height: percent(Math.abs(end.y - start.y)),
        },
      ]}
    />
  </>
);

const Pin = ({point, label, color}) => (
  <View
    style={[
      styles.pin,
      {left: percent(point.x), top: percent(point.y), backgroundColor: color},
    ]}>
    <Text style={styles.pinText}>{label}</Text>
  </View>
);

// Schematic map: no map SDK or API key needed. A = pickup, B = destination.
const RouteMap = ({
  from,
  to,
  serviceId,
  status,
  progress = 0,
  fill,
  caption,
}) => {
  const {t} = useLanguage();
  const {start, end} = projectRoute(from, to);
  let vehicle = null;
  if (status === 'pickup') {
    const origin = {
      x: start.x > 0.5 ? 0.95 : 0.05,
      y: start.y > 0.5 ? 0.95 : 0.05,
    };
    vehicle = pointOnRoute(origin, start, progress);
  } else if (status === 'arrived') {
    vehicle = start;
  } else if (status === 'riding') {
    vehicle = pointOnRoute(start, end, progress);
  }

  return (
    <View
      style={[styles.map, fill && styles.fill]}
      accessible
      accessibilityLabel={t('mapLabel', {from: from.name, to: to.name})}>
      {STREETS.map(at => (
        <React.Fragment key={at}>
          <View style={[styles.streetH, {top: percent(at)}]} />
          <View style={[styles.streetV, {left: percent(at)}]} />
        </React.Fragment>
      ))}
      <RouteLine start={start} end={end} />
      <Pin point={start} label="A" color={colors.primary} />
      <Pin point={end} label="B" color={colors.danger} />
      {vehicle && (
        <IconBadge
          icon={SERVICES[serviceId].icon}
          size={40}
          style={[
            styles.vehicle,
            {left: percent(vehicle.x), top: percent(vehicle.y)},
          ]}
        />
      )}
      <Text style={styles.caption}>{caption}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  map: {height: 230, backgroundColor: '#e8efe6', overflow: 'hidden'},
  fill: {height: '100%'},
  streetH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 10,
    backgroundColor: colors.white,
  },
  streetV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 10,
    backgroundColor: colors.white,
  },
  route: {position: 'absolute', backgroundColor: '#2979ff'},
  horizontal: {height: 5, marginTop: -2.5},
  vertical: {width: 5, marginLeft: -2.5},
  pin: {
    position: 'absolute',
    width: 26,
    height: 26,
    marginLeft: -13,
    marginTop: -13,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinText: {color: colors.white, fontSize: 12, fontWeight: 'bold'},
  vehicle: {
    position: 'absolute',
    width: 40,
    height: 40,
    marginLeft: -20,
    marginTop: -20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  caption: {
    position: 'absolute',
    right: 8,
    bottom: 6,
    fontSize: 12,
    color: colors.muted,
  },
});

export default RouteMap;
