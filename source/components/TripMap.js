import React, {Component} from 'react';
import {
  Animated,
  AppState,
  Easing,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import icons from '../assets/icons';
import {PHASE} from '../domain/Trip';
import {colors} from '../theme';

const HEIGHT = 250;
const ROAD = 12;
const ROUTE = 5;
const MARKER = 44;
const PIN = 18;

const styles = StyleSheet.create({
  map: {height: HEIGHT, backgroundColor: '#e8ece6', overflow: 'hidden'},
  park: {
    position: 'absolute',
    left: '36%',
    top: '36%',
    width: '24%',
    height: '26%',
    borderRadius: 8,
    backgroundColor: '#cfe8cf',
  },
  road: {position: 'absolute', backgroundColor: 'white'},
  route: {
    position: 'absolute',
    backgroundColor: colors.primary,
    borderRadius: ROUTE,
  },
  pin: {
    position: 'absolute',
    width: PIN,
    height: PIN,
    borderRadius: PIN / 2,
    borderWidth: 4,
    borderColor: 'white',
    elevation: 3,
  },
  pulse: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
  },
  label: {
    position: 'absolute',
    width: 130,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.text,
  },
  marker: {
    position: 'absolute',
    left: -MARKER / 2,
    top: -MARKER / 2,
    width: MARKER,
    height: MARKER,
    borderRadius: MARKER / 2,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  vehicle: {width: 34, height: 34, borderRadius: 17},
  note: {
    position: 'absolute',
    right: 8,
    bottom: 6,
    fontSize: 10,
    color: colors.muted,
  },
});

/** Schematic map. Movement runs on the native driver so it stays smooth. */
export default class TripMap extends Component {
  state = {width: 0};

  // One value per moving phase, so the marker never jumps when the phase changes.
  positions = {
    [PHASE.TO_PICKUP]: new Animated.Value(0),
    [PHASE.ON_TRIP]: new Animated.Value(0),
  };

  pulse = new Animated.Value(0);

  componentDidMount() {
    this.pulseLoop = Animated.loop(
      Animated.timing(this.pulse, {
        toValue: 1,
        duration: 1400,
        useNativeDriver: true,
      }),
    );
    this.appState = AppState.addEventListener('change', status => {
      if (status === 'active') {
        this.animate();
      }
    });
    this.animate();
  }

  componentDidUpdate(previous) {
    if (previous.phase !== this.props.phase) {
      this.animate();
    }
  }

  componentWillUnmount() {
    this.appState.remove();
    this.pulseLoop.stop();
    Object.values(this.positions).forEach(value => value.stopAnimation());
  }

  animate() {
    const {phase, ratio, remainingMs} = this.props.trip.progressAt(Date.now());
    if (phase === PHASE.SEARCHING) {
      this.pulse.setValue(0);
      this.pulseLoop.start();
    } else {
      this.pulseLoop.stop();
    }
    const position = this.positions[phase];
    if (position) {
      position.stopAnimation();
      position.setValue(ratio);
      Animated.timing(position, {
        toValue: 1,
        duration: remainingMs,
        easing: Easing.linear,
        useNativeDriver: true,
      }).start();
    }
  }

  /** Pixel positions that keep the real compass direction of the trip. */
  layoutPoints() {
    const {pickup, destination} = this.props;
    const {width} = this.state;
    const goesEast = destination.longitude >= pickup.longitude;
    const goesNorth = destination.latitude >= pickup.latitude;
    const west = width * 0.22;
    const east = width * 0.78;
    const north = HEIGHT * 0.24;
    const south = HEIGHT * 0.76;
    return {
      start: {x: goesEast ? west : east, y: goesNorth ? south : north},
      end: {x: goesEast ? east : west, y: goesNorth ? north : south},
    };
  }

  markerTransform({start, end}) {
    const {phase} = this.props;
    const position = this.positions[phase];
    if (!position) {
      const point = phase === PHASE.COMPLETED ? end : start;
      return [{translateX: point.x}, {translateY: point.y}];
    }
    let path = [start, {x: end.x, y: start.y}, end];
    if (phase === PHASE.TO_PICKUP) {
      path = [
        {x: start.x, y: end.y},
        {x: start.x, y: (start.y + end.y) / 2},
        start,
      ];
    }
    const [from, middle, to] = path;
    const first = Math.abs(middle.x - from.x) + Math.abs(middle.y - from.y);
    const second = Math.abs(to.x - middle.x) + Math.abs(to.y - middle.y);
    const turn = first / (first + second);
    const along = axis =>
      position.interpolate({
        inputRange: [0, turn, 1],
        outputRange: path.map(point => point[axis]),
      });
    return [{translateX: along('x')}, {translateY: along('y')}];
  }

  renderRoads({start, end}) {
    const {width} = this.state;
    return (
      <>
        <View style={styles.park} />
        {[start.y, end.y, HEIGHT / 2].map(y => (
          <View
            key={`h${y}`}
            style={[
              styles.road,
              {left: 0, right: 0, top: y - ROAD / 2, height: ROAD},
            ]}
          />
        ))}
        {[start.x, end.x, width / 2].map(x => (
          <View
            key={`v${x}`}
            style={[
              styles.road,
              {top: 0, bottom: 0, left: x - ROAD / 2, width: ROAD},
            ]}
          />
        ))}
        <View
          style={[
            styles.route,
            {
              left: Math.min(start.x, end.x),
              width: Math.abs(end.x - start.x),
              top: start.y - ROUTE / 2,
              height: ROUTE,
            },
          ]}
        />
        <View
          style={[
            styles.route,
            {
              left: end.x - ROUTE / 2,
              width: ROUTE,
              top: Math.min(start.y, end.y),
              height: Math.abs(end.y - start.y),
            },
          ]}
        />
      </>
    );
  }

  renderPin(point, name, color) {
    const labelTop = point.y < HEIGHT / 2 ? point.y - 42 : point.y + 24;
    return (
      <>
        <View
          style={[
            styles.pin,
            {
              left: point.x - PIN / 2,
              top: point.y - PIN / 2,
              backgroundColor: color,
            },
          ]}
        />
        <Text
          numberOfLines={1}
          style={[styles.label, {left: point.x - 65, top: labelTop}]}>
          {name}
        </Text>
      </>
    );
  }

  renderPulse(point) {
    return (
      <Animated.View
        style={[
          styles.pulse,
          {
            left: point.x - 30,
            top: point.y - 30,
            opacity: this.pulse.interpolate({
              inputRange: [0, 1],
              outputRange: [0.45, 0],
            }),
            transform: [
              {
                scale: this.pulse.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.3, 1.3],
                }),
              },
            ],
          },
        ]}
      />
    );
  }

  renderContent() {
    const {trip, phase, pickup, destination} = this.props;
    const points = this.layoutPoints();
    const showDriver = phase !== PHASE.SEARCHING && phase !== PHASE.CANCELLED;
    return (
      <>
        {this.renderRoads(points)}
        {phase === PHASE.SEARCHING && this.renderPulse(points.start)}
        {this.renderPin(points.start, pickup.name, colors.primary)}
        {this.renderPin(points.end, destination.name, colors.danger)}
        {showDriver && (
          <Animated.View
            style={[styles.marker, {transform: this.markerTransform(points)}]}>
            <Image
              fadeDuration={0}
              source={icons[trip.serviceId]}
              style={styles.vehicle}
            />
          </Animated.View>
        )}
        <Text style={styles.note}>Peta ilustrasi</Text>
      </>
    );
  }

  render() {
    return (
      <View
        style={styles.map}
        onLayout={({nativeEvent}) =>
          this.setState({width: nativeEvent.layout.width})
        }>
        {this.state.width > 0 && this.renderContent()}
      </View>
    );
  }
}
