import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = "FAVORITE_RECIPES";

export const getFavorites = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(FAVORITES_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.log("Error reading favorites", e);
    return [];
  }
};

export const addFavorite = async (recipe) => {
  try {
    const current = await getFavorites();
    const exists = current.some(item => item.idMeal === recipe.idMeal);
    if (!exists) {
      const updated = [...current, recipe];
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    }
  } catch (e) {
    console.log("Error adding favorite", e);
  }
};

export const removeFavorite = async (idMeal) => {
  try {
    const current = await getFavorites();
    const updated = current.filter(item => item.idMeal !== idMeal);
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  } catch (e) {
    console.log("Error removing favorite", e);
  }
};

export const isFavorite = async (idMeal) => {
  try {
    const current = await getFavorites();
    return current.some(item => item.idMeal === idMeal);
  } catch (e) {
    console.log("Error checking favorite", e);
    return false;
  }
};
