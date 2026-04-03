import { View, StyleSheet, FlatList } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { CATEGORIES, MEALS } from "../data/dummy-data";
import MealItem from "../components/MealItem/MealItem";
import { useLayoutEffect } from "react";

const MealsOverViewScreen = () => {
  const n = useRoute();
  const nav = useNavigation();
  const catId = n.params.categoryId;

  const meals = MEALS.filter((each) => each.categoryIds.includes(catId));

  const renderItem = (itemData) => {
    return <MealItem item={itemData.item} />;
  };

  const categoryTitle = CATEGORIES.find((each) => each.id === catId).title;

  useLayoutEffect(() => {
    nav.setOptions({
      title: categoryTitle,
    });
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={meals}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

export default MealsOverViewScreen;
const styles = StyleSheet.create({
  container: {
    margin: 16,
  },
});
