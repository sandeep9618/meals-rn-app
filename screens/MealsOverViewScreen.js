import { View, Text, FlatList, StyleSheet } from 'react-native';
import React from 'react';
import { MEALS } from '../data/dummy-data';
import MealItem from '../components/MealItem/MealItem';

export default function MealsOverViewScreen({ route }) {
  const catId = route.params.categoryId;
  const listOfMeals = MEALS.filter((mealItem) =>
    mealItem.categoryIds.includes(catId)
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={listOfMeals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MealItem item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
