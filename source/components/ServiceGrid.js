import React, {PureComponent} from 'react';
import {Alert, Image, Pressable, StyleSheet, Text, View} from 'react-native';
import icons from '../assets/icons';
import {colors} from '../theme';

const ITEMS = [
  {title: 'Bike', icon: icons.bike, serviceId: 'bike'},
  {title: 'Car', icon: icons.car, serviceId: 'car'},
  {title: 'Send', icon: icons.send, serviceId: 'send'},
  {title: 'Food', icon: icons.food},
  {title: 'Doctor', icon: icons.doctor},
  {title: 'Pulsa', icon: icons.pulsa},
  {title: 'Langganan', icon: icons.subscribe},
  {title: 'Lainnya', icon: icons.more},
];

const styles = StyleSheet.create({
  grid: {flexDirection: 'row', flexWrap: 'wrap', marginTop: 8},
  item: {width: '25%', alignItems: 'center', paddingVertical: 8},
  icon: {width: 56, height: 56, borderRadius: 28},
  unavailable: {opacity: 0.45},
  title: {marginTop: 5, color: colors.text, fontSize: 13},
  soon: {fontSize: 10, color: colors.muted},
});

export default class ServiceGrid extends PureComponent {
  renderItem = ({title, icon, serviceId}) => (
    <Pressable
      key={title}
      accessibilityRole="button"
      accessibilityLabel={
        serviceId ? `Pesan ${title}` : `${title}, segera hadir`
      }
      onPress={() =>
        serviceId
          ? this.props.onSelect(serviceId)
          : Alert.alert('Segera hadir', `Layanan ${title} belum tersedia.`)
      }
      style={styles.item}>
      <Image
        fadeDuration={0}
        source={icon}
        style={[styles.icon, !serviceId && styles.unavailable]}
      />
      <Text style={styles.title}>{title}</Text>
      {!serviceId && <Text style={styles.soon}>Segera</Text>}
    </Pressable>
  );

  render() {
    return <View style={styles.grid}>{ITEMS.map(this.renderItem)}</View>;
  }
}
