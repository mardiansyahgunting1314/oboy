import React, {useEffect, useRef, useState} from 'react';
import {
  Image,
  Linking,
  PanResponder,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useLanguage} from '../i18n/LanguageContext';
import IconBadge from './IconBadge';
import {SERVICES} from '../data/services';
import Tap from './Tap';
import {colors} from '../theme';
import {
  fitZoom,
  MAX_ZOOM,
  MIN_ZOOM,
  TILE_SIZE,
  toWorld,
  visibleTiles,
} from '../utils/tiles';
import RouteMap from './RouteMap';

// The OSM tile policy asks apps to identify themselves.
const TILE_HEADERS = {'User-Agent': 'Oboy/0.1.0'};
const RETRY_MS = 10000;

const openCopyright = () =>
  Linking.openURL('https://www.openstreetmap.org/copyright').catch(() => {});

const Pin = ({point, label, color}) => (
  <View
    style={[styles.pin, {left: point.x, top: point.y, backgroundColor: color}]}>
    <Text style={styles.pinText}>{label}</Text>
  </View>
);

const TileMap = ({
  size,
  from,
  to,
  serviceId,
  status,
  progress,
  onLoad,
  onError,
}) => {
  const {t} = useLanguage();
  const {width, height} = size;
  const [zoom, setZoom] = useState(() => fitZoom(from, to, width, height));
  const [offset, setOffset] = useState({x: 0, y: 0});
  const [attempt, setAttempt] = useState(0);
  const retry = useRef(null);
  const latestOffset = useRef(offset);
  latestOffset.current = offset;
  const dragStart = useRef(offset);

  useEffect(() => () => clearTimeout(retry.current), []);

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.hypot(g.dx, g.dy) > 4,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        dragStart.current = latestOffset.current;
      },
      onPanResponderMove: (_, g) =>
        setOffset({
          x: dragStart.current.x - g.dx,
          y: dragStart.current.y - g.dy,
        }),
    }),
  ).current;

  const changeZoom = step => {
    const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom + step));
    const scale = 2 ** (next - zoom);
    setZoom(next);
    setOffset({x: offset.x * scale, y: offset.y * scale});
  };

  // Tiles that failed while offline are requested again after a pause.
  const scheduleRetry = () => {
    onError();
    clearTimeout(retry.current);
    retry.current = setTimeout(() => setAttempt(n => n + 1), RETRY_MS);
  };

  const a = toWorld(from, zoom);
  const b = toWorld(to, zoom);
  const origin = {
    x: Math.round((a.x + b.x) / 2 + offset.x - width / 2),
    y: Math.round((a.y + b.y) / 2 + offset.y - height / 2),
  };
  const start = {x: a.x - origin.x, y: a.y - origin.y};
  const end = {x: b.x - origin.x, y: b.y - origin.y};
  const between = (p, q, ratio) => ({
    x: p.x + (q.x - p.x) * ratio,
    y: p.y + (q.y - p.y) * ratio,
  });

  let vehicle = null;
  if (status === 'pickup') {
    vehicle = between({x: start.x - 70, y: start.y + 50}, start, progress);
  } else if (status === 'arrived') {
    vehicle = start;
  } else if (status === 'riding') {
    vehicle = between(start, end, progress);
  }

  const length = Math.hypot(end.x - start.x, end.y - start.y);
  const middle = between(start, end, 0.5);
  const angle = Math.atan2(end.y - start.y, end.x - start.x);

  return (
    <View style={StyleSheet.absoluteFill}>
      <View style={StyleSheet.absoluteFill} {...pan.panHandlers}>
        {visibleTiles(origin, zoom, width, height).map(({key, left, top}) => (
          <Image
            key={`${key}-${attempt}`}
            source={{
              uri: `https://tile.openstreetmap.org/${key}.png`,
              headers: TILE_HEADERS,
            }}
            fadeDuration={0}
            onLoad={onLoad}
            onError={scheduleRetry}
            style={[styles.tile, {left, top}]}
          />
        ))}
        <View
          style={[
            styles.line,
            {
              width: length,
              left: middle.x - length / 2,
              top: middle.y - 2,
              transform: [{rotate: `${angle}rad`}],
            },
          ]}
        />
        <Pin point={start} label="A" color={colors.primary} />
        <Pin point={end} label="B" color={colors.danger} />
        {vehicle && (
          <IconBadge
            icon={SERVICES[serviceId].icon}
            size={40}
            style={[styles.vehicle, {left: vehicle.x, top: vehicle.y}]}
          />
        )}
      </View>
      <View style={styles.zoom}>
        {[
          ['+', 1, t('zoomIn')],
          ['−', -1, t('zoomOut')],
        ].map(([sign, step, label]) => (
          <Tap
            key={sign}
            accessibilityLabel={label}
            onPress={() => changeZoom(step)}
            style={styles.zoomButton}>
            <Text style={styles.zoomText}>{sign}</Text>
          </Tap>
        ))}
      </View>
      <Text
        accessibilityRole="link"
        onPress={openCopyright}
        style={styles.attribution}>
        © OpenStreetMap contributors
      </Text>
    </View>
  );
};

// Real map when tiles load; the drawn RouteMap shows until then and offline.
const TripMap = props => {
  const {t} = useLanguage();
  const [size, setSize] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <View
      testID="trip-map"
      style={[styles.map, props.fill && styles.fill]}
      onLayout={({nativeEvent: {layout}}) =>
        setSize({width: layout.width, height: layout.height})
      }>
      {!loaded && (
        <RouteMap
          {...props}
          caption={failed ? t('mapOffline') : t('mapLoading')}
        />
      )}
      {size && (
        <View
          pointerEvents={loaded ? 'auto' : 'none'}
          style={[StyleSheet.absoluteFill, !loaded && styles.hidden]}>
          <TileMap
            key={`${props.from.id}-${props.to.id}-${size.width}x${size.height}`}
            {...props}
            size={size}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  map: {height: 230, overflow: 'hidden', backgroundColor: '#e8efe6'},
  fill: {height: '100%'},
  hidden: {opacity: 0},
  tile: {position: 'absolute', width: TILE_SIZE, height: TILE_SIZE},
  line: {
    position: 'absolute',
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2979ff',
  },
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
  zoom: {position: 'absolute', right: 10, top: 10, gap: 6},
  zoomButton: {
    width: 48,
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    elevation: 2,
  },
  zoomText: {fontSize: 22, color: colors.text},
  attribution: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    paddingHorizontal: 6,
    paddingVertical: 3,
    fontSize: 12,
    color: colors.text,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
});

export default TripMap;
