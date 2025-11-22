import { StyleSheet, View, FlatList } from 'react-native';
import React from 'react';
import { MEALS } from '../data/dummy-data';
import MealsList from '../components/MealsList/MealsList';
import { useNavigation } from '@react-navigation/native'; // Importa useNavigation
import MealItem from '../components/MealsList/MealItem';  // Ruta correcta al componente

const MealsOverviewScreen = ({ route }) => {

  const categoryId = route.params.categoryId;
  const displayedMeals = MEALS.filter(
    (mealItem) => mealItem.categoryIds.indexOf(categoryId) >= 0
  );

  const navigation = useNavigation(); // Obtén el objeto de navegación

  function mealItemPressHandler(mealId) {
    navigation.navigate('MealDetail', {
      mealId: mealId,
    });
  }

  function renderMealItem(itemData) {
    return (
      <MealItem
        meal={itemData.item}
        onPress={() => mealItemPressHandler(itemData.item.id)} // ✅ Pasa el manejador de clic
      />
    );
  }

  return <MealsList items={displayedMeals} renderItem={renderMealItem} />; // ✅
};

export default MealsOverviewScreen;

const styles = StyleSheet.create({});