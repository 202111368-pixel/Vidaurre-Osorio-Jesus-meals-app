import { useContext } from "react";
import { MEALS } from "../data/dummy-data";
import MealsList from "../components/MealsList/MealsList";
import { StyleSheet, View, Text } from "react-native";
import MealItem from "../components/MealsList/MealItem";
import Colors from "../constants/Colors";
import { FavoritesContext } from "../store/favorites-context";

const FavoritesScreen = ({ navigation }) => {
  const favoriteMealsCtx = useContext(FavoritesContext);
  const favoritesIds = favoriteMealsCtx.ids;

  const mealItemPressHandler = (mealId) => {  
    navigation.navigate("MealsCategories", {
      screen: "MealDetail",
      params: {
        mealId: mealId,
        previousScreen: "Favorites",
      },
    });
  };

  let favoriteMeals = [];
  if (favoritesIds) {
    favoriteMeals = MEALS.filter((meal) => favoritesIds.includes(meal.id));
  }

  if (favoriteMeals.length === 0) {
    return (
      <View style={styles.fallbackContainer}>
        <Text style={styles.fallbackText}>
          No tienes comidas favoritas aún. ¡Empieza a agregar algunas!
        </Text>
      </View>
    );
  }

  const renderMealItem = (itemData) => {
    return (
      <MealItem
        meal={itemData.item}
        onPress={() => mealItemPressHandler(itemData.item.id)}
      />
    );
  };

  return <MealsList items={favoriteMeals} renderItem={renderMealItem} />;
};

export default FavoritesScreen;

const styles = StyleSheet.create({
  fallbackContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  fallbackText: {
    fontSize: 18,
    textAlign: "center",
    color: Colors.textGray,
  },
});