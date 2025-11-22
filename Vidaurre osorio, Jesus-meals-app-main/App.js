import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import MainDrawerNavigator from "./navigation/MainDrawerNavigator";
import FavoritesContextProvider from "./store/favorites-context";

export default function App() {
  return (
    <>
      <StatusBar style="white" />
    <FavoritesContextProvider>
      <NavigationContainer>
        <MainDrawerNavigator />
      </NavigationContainer>
    </FavoritesContextProvider>      
    </>
  );
}

const styles = StyleSheet.create({
  container: {},
});