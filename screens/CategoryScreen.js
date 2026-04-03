import { FlatList } from "react-native";
import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from "../components/CategoryGridTile/CategoryGridTile";

const renderKey = (itemData) => itemData.id;

const CategoryScreen = () => {
  const renderItem = (itemData) => {
    return <CategoryGridTile itemData={itemData} />;
  };
  return (
    <FlatList
      data={CATEGORIES}
      keyExtractor={renderKey}
      renderItem={renderItem}
      numColumns={2}
    />
  );
};

export default CategoryScreen;
