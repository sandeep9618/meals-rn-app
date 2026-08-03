import { useNavigation, useRoute } from "@react-navigation/native";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Button,
} from "react-native";
import { MEALS } from "../data/dummy-data";
import MealDetails from "../components/MealDetails/MealDetails";
import SubTitle from "../components/MealDetails/SubTitle";
import List from "../components/MealDetails/List";
import { useLayoutEffect } from "react";
import IconButton from "../components/IconButton/IconButton";

const MealDetailsScreen = () => {
  const { params } = useRoute();
  const navigation = useNavigation();
  const selectedMeal = MEALS.find((meal) => meal.id === params.mealId);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => {
        return (
          <IconButton name="star" onPress={() => alert("Button tapped!")} />
        );
      },
    });
  }, [navigation]);

  return (
    <ScrollView>
      <Image source={{ uri: selectedMeal.imageUrl }} style={styles.image} />
      <Text style={styles.title}>{selectedMeal.title}</Text>
      <MealDetails item={selectedMeal} textStyle={styles.detailText} />
      <View style={styles.detailsOuterContainer}>
        <View style={styles.detailsContainer}>
          <SubTitle text="Ingredients" />
          <List data={selectedMeal.ingredients} />
          <SubTitle text="Steps" />
          <List data={selectedMeal.steps} />
        </View>
      </View>
    </ScrollView>
  );
};

export default MealDetailsScreen;

const styles = StyleSheet.create({
  detailsOuterContainer: {
    alignItems: "center",
  },
  detailsContainer: {
    width: "80%",
  },
  image: {
    height: 300,
    width: "100%",
  },
  title: {
    fontWeight: "bold",
    fontSize: 24,
    margin: 8,
    textAlign: "center",
    color: "white",
  },
  detailText: {
    color: "white",
  },
});
