import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import React, { useLayoutEffect } from 'react';
import { MEALS } from '../data/dummy-data';
import MealDetails from './../components/MealDetails/MealDetails';
import SubTitle from '../components/MealDetails/SubTitle';
import List from '../components/MealDetails/List';
import IconButton from './../components/IconButton/IconButton';

export default function MealDetailsScreen({ route, navigation }) {
  const mealId = route.params.mealId;
  const selectedMeal = MEALS.find((each) => each.id === mealId);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <IconButton name="star" color="white" />,
    });
  }, []);

  return (
    <ScrollView style={styles.rootContainer}>
      <Image source={{ uri: selectedMeal.imageUrl }} style={styles.image} />
      <Text style={styles.title}>{selectedMeal.title}</Text>
      <MealDetails
        duration={selectedMeal.duration}
        complexity={selectedMeal.complexity}
        affordability={selectedMeal.affordability}
        textStyle={styles.detailText}
      />
      <View style={styles.listOutContainer}>
        <View style={styles.listContainer}>
          <SubTitle text="Ingredients" />
          <List data={selectedMeal.ingredients} />
          <SubTitle text="Steps" />
          <List data={selectedMeal.steps} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  rootContainer: { marginBottom: 13 },
  image: {
    height: 200,
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
    margin: 8,
  },
  detailText: {
    color: 'white',
  },
  listContainer: { width: '80%' },
  listOutContainer: { alignItems: 'center' },
});
