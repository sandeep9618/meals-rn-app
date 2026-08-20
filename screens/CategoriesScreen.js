import { View, Text, FlatList } from 'react-native';
import React from 'react';
import { CATEGORIES } from './../data/dummy-data';
import CategoryGridTile from '../components/CategoryGridTile/CategoryGridTile';

const CategoriesScreen = ({ navigation }) => {
  const navigateToTheMealsOverView = (item) => () => {
    navigation.navigate('MealsOverView', { categoryId: item.id });
  };
  return (
    <FlatList
      data={CATEGORIES}
      keyExtractor={(item) => item.id}
      numColumns={2}
      renderItem={({ item }) => (
        <CategoryGridTile
          title={item.title}
          color={item.color}
          onPress={navigateToTheMealsOverView(item)}
        />
      )}
    />
  );
};

export default CategoriesScreen;
