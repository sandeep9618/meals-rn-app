import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

export default function MealDetails({
  duration,
  complexity,
  affordability,
  textStyle,
}) {
  return (
    <View style={styles.details}>
      <Text style={[styles.detailsItem, textStyle]}>{duration}</Text>
      <Text style={[styles.detailsItem, textStyle]}>
        {complexity.toUpperCase()}
      </Text>
      <Text style={[styles.detailsItem, textStyle]}>
        {affordability.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  details: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  detailsItem: {
    marginHorizontal: 4,
    fontSize: 12,
  },
});
