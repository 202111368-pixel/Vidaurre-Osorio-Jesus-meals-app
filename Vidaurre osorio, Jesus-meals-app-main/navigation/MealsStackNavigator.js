import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CategoriesScreen from '../screens/CategoriesScreen';
import MealsOverviewScreen from '../screens/MealsOverviewScreen';
import MealsDetailsScreen from '../screens/MealsDetailsScreen';
import Colors from "../constants/Colors";

const Stack = createNativeStackNavigator();

function MealsStackNavigator() {

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary },
        headerTintColor: Colors.white,
        contentStyle: { backgroundColor: Colors.backgroundGray },
      }}
    >
      <Stack.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="MealsOverview"
        component={MealsOverviewScreen}
        options={({ route }) => ({
          title: route.params.categoryTitle,
        })}
      />
      <Stack.Screen
        name="MealDetail"
        component={MealsDetailsScreen}
      />
    </Stack.Navigator>
  );
}

export default MealsStackNavigator;