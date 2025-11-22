import { createDrawerNavigator } from '@react-navigation/drawer';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MealsStackNavigator from './MealsStackNavigator';
import FavoritesScreen from '../screens/FavoritesScreen';
import ThemeSelectorScreen from '../screens/ThemeSelectorScreen';
import Colors from "../constants/Colors";
import ChatScreen from "../screens/ChatScreen";

const Drawer = createDrawerNavigator();

function MainDrawerNavigator() {

  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary },
        headerTintColor: Colors.white,
        sceneContainerStyle: { backgroundColor: Colors.backgroundGray },
        drawerContentStyle: { backgroundColor: Colors.backgroundGreenLight },
        drawerInactiveTintColor: Colors.textDarkGray,
        drawerActiveTintColor: Colors.primary,
        drawerActiveBackgroundColor: Colors.accentGreen,
      }}
    >
      <Drawer.Screen
        name="MealsCategories"
        component={MealsStackNavigator}
        options={{
          title: 'Comidas Peruanas',
          drawerLabel: 'Todas las Comidas',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="restaurant" size={size} color={color} />
          ),
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="restaurant" size={24} color={Colors.white} />
              <Text style={{ color: Colors.white, fontSize: 18, fontWeight: 'bold', marginLeft: 8 }}>
                Comidas Peruanas
              </Text>
            </View>
          ),
        }}
      />
      <Drawer.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          drawerLabel: 'Mis Comidas Favoritas',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="heart" size={24} color={Colors.white} />
              <Text style={{ color: Colors.white, fontSize: 18, fontWeight: 'bold', marginLeft: 8 }}>
                Mis Comidas Favoritas
              </Text>
            </View>
          ),
        }}
      />
      <Drawer.Screen
        name="ThemeSelector"
        component={ThemeSelectorScreen}
        options={{
          drawerLabel: 'Seleccionar Tema',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="color-palette" size={size} color={color} />
          ),
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="color-palette" size={24} color={Colors.white} />
              <Text style={{ color: Colors.white, fontSize: 18, fontWeight: 'bold', marginLeft: 8 }}>
                Seleccionar Tema
              </Text>
            </View>
          ),
        }}
      />
      <Drawer.Screen
         name="Chat"
  component={ChatScreen}
  options={{
    title: "Chat",
    drawerLabel: "Chat",
    drawerIcon: ({ color, size }) => (
      <Ionicons
        name="chatbubble-ellipses-outline"
        size={size}
        color={color}
      />
          ),
          }}
/>

    </Drawer.Navigator>
  );
}

export default MainDrawerNavigator;