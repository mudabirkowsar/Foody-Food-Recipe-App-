import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getFavorites, removeFavorite } from '../../utils/favoritesStorage';
import { ChevronLeftIcon, TrashIcon } from 'react-native-heroicons/outline';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

export default function SavedRecipes() {
  const [favorites, setFavorites] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadFavorites);
    return unsubscribe;
  }, [navigation]);

  const loadFavorites = async () => {
    const favs = await getFavorites();
    setFavorites(favs);
  };

  const handleRemove = async (idMeal) => {
    await removeFavorite(idMeal);
    loadFavorites();
  };

  return (
    <View className="flex-1 bg-white px-4 pt-10">
      
      {/* Header */}
      <View className="flex-row items-center mb-6">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="p-2 bg-gray-100 rounded-full mr-3"
        >
          <ChevronLeftIcon size={hp(3)} color="#fbbf24" strokeWidth={3} />
        </TouchableOpacity>
        <Text className="text-2xl font-bold text-neutral-700">Saved Recipes</Text>
      </View>

      {/* Content */}
      {favorites.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <Text className="text-gray-500 text-lg">No saved recipes yet.</Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.idMeal}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              className="flex-row bg-white rounded-2xl shadow-lg mb-4 overflow-hidden"
              onPress={() => navigation.navigate('RecipeDetail', item)}
              style={{
                elevation: 4,
                shadowColor: '#000',
                shadowOpacity: 0.1,
                shadowOffset: { width: 0, height: 2 },
                shadowRadius: 4,
              }}
            >
              {/* Image */}
              <Image
                source={{ uri: item.strMealThumb }}
                style={{ width: 100, height: 100 }}
              />

              {/* Text Content */}
              <View className="flex-1 p-3 justify-center">
                <Text className="font-bold text-neutral-700 text-lg" numberOfLines={1}>
                  {item.strMeal}
                </Text>
                <Text className="text-neutral-500 text-sm mt-1">Tap to view details</Text>
              </View>

              {/* Remove Button */}
              <TouchableOpacity
                onPress={() => handleRemove(item.idMeal)}
                className="p-3 justify-center"
              >
                <TrashIcon size={hp(3)} color="red" />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}
