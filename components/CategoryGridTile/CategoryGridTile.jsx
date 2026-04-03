import { useNavigation } from "@react-navigation/native";
import { View, Text, Pressable, StyleSheet, Platform } from "react-native";

const CategoryGridTile = ({ itemData }) => {
  const nav = useNavigation();

  const navigateToMeals = () => {
    nav.navigate("MealsOverview", {
      categoryId: itemData.item.id,
    });
  };

  return (
    <View style={styles.gridItem}>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed ? styles.buttonPressed : null,
          { backgroundColor: itemData.item.color },
        ]}
        android_ripple={{ color: "#ccc" }}
        onPress={navigateToMeals}
      >
        <View style={styles.innerContainer}>
          <Text>{itemData.item.title}</Text>
        </View>
      </Pressable>
    </View>
  );
};

export default CategoryGridTile;

const styles = StyleSheet.create({
  gridItem: {
    flex: 1,
    margin: 16,
    height: 150,
    borderRadius: 8,
    elevation: 4,
    backgroundColor: "white",
    shadowOffset: { width: 0, height: 2 },
    shadowColor: "black",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    overflow: Platform.OS === "android" ? "hidden" : "visible",
  },
  innerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    flex: 1,
    borderRadius: 8,
  },
  buttonPressed: {
    opacity: 0.5,
  },
});
