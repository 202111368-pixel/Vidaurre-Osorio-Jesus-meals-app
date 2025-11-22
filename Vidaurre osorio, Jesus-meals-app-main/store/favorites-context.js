import { createContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";

export const FavoritesContext = createContext({
  ids: [],
  addFavorite: (id) => {},
  removeFavorite: (id) => {},
});

async function saveFavorites(ids) {
  try {
    await SecureStore.setItemAsync("favoriteMeals", JSON.stringify(ids));
  } catch (e) {
    console.log("Error guardando favoritos:", e);
  }
}

async function loadFavorites() {
  try {
    const stored = await SecureStore.getItemAsync("favoriteMeals");
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.log("Error cargando favoritos:", e);
    return [];
  }
}

function FavoritesContextProvider({ children }) {
  const [favoriteMealIds, setFavoriteMealIds] = useState([]);

  useEffect(() => {
    (async () => {
      const ids = await loadFavorites();
      setFavoriteMealIds(ids);
    })();
  }, []);

  useEffect(() => {
    saveFavorites(favoriteMealIds);
  }, [favoriteMealIds]);

  function addFavorite(id) {
    setFavoriteMealIds((currentFavIds) =>
      currentFavIds.includes(id) ? currentFavIds : [...currentFavIds, id]
    );
  }

  function removeFavorite(id) {
    setFavoriteMealIds((currentFavIds) =>
      currentFavIds.filter((mealId) => mealId !== id)
    );
  }

  const value = {
    ids: favoriteMealIds,
    addFavorite,
    removeFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export default FavoritesContextProvider;
