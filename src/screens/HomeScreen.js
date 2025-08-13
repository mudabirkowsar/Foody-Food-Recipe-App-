import { View, Text, ScrollView, Image, TextInput, TouchableOpacity, Modal } from 'react-native'
import React, { useEffect, useState } from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { StatusBar } from 'expo-status-bar'
import { BellIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline'
import Categories from '../components/Categories';
import axios from 'axios'
import Recipes from '../components/Recipes';
import { useNavigation } from '@react-navigation/native';
import useAuth from '../../hooks/useAuth';

const HomeScreen = () => {
  const [activeCategory, setActiveCategory] = useState('Beef');
  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  
  // modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const navigation = useNavigation();
  const { username } = useAuth();

  useEffect(() => {
    getCategories();
    getRecipes();
  }, []);

  const handleChangeCategory = category => {
    setSearchQuery("");
    getRecipes(category);
    setActiveCategory(category);
  };

  const getCategories = async () => {
    try {
      const response = await axios.get("https://themealdb.com/api/json/v1/1/categories.php");
      if (response?.data) {
        setCategories(response.data.categories);
      }
    } catch (error) {
      console.log("Error ", error.message);
    }
  };

  const getRecipes = async (category = "Beef") => {
    try {
      const response = await axios.get(`https://themealdb.com/api/json/v1/1/filter.php?c=${category}`);
      if (response?.data) {
        setMeals(response.data.meals);
      }
    } catch (error) {
      console.log("Error ", error.message);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      getRecipes(activeCategory);
      return;
    }
    try {
      const response = await axios.get(`https://themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
      if (response?.data?.meals) {
        setMeals(response.data.meals);
      } else {
        setMeals([]);
        setModalMessage("No results found. Try searching for another recipe.");
        setModalVisible(true); // show modal
      }
    } catch (error) {
      console.log("Error ", error.message);
      setModalMessage("Something went wrong while searching.");
      setModalVisible(true);
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar style='dark' />

      {/* Modal for messages */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/40">
          <View className="bg-white w-80 rounded-2xl p-6 items-center">
            <Text className="text-lg font-semibold mb-3">Search Info</Text>
            <Text className="text-center text-gray-600 mb-5">{modalMessage}</Text>
            <TouchableOpacity
              className="bg-amber-400 px-6 py-2 rounded-full"
              onPress={() => setModalVisible(false)}
            >
              <Text className="text-white font-semibold">OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
        className="space-y-6 pt-14"
      >
        {/* Avatar and bell icon */}
        <View className='mx-4 flex-row justify-between items-center mb-6'>
          <TouchableOpacity onPress={() => navigation.navigate("UserProfile")}>
            <Image
              source={require('../../assets/avatar.png')}
              style={{ height: hp(5), width: hp(5.5) }}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate("Notification")}>
            <BellIcon size={hp(4)} color='gray' />
          </TouchableOpacity>
        </View>

        {/* greeting and punchline */}
        <View className="mx-4 space-y-2 mb-6">
          <Text className='text-neutral-600' style={{ fontSize: hp(2) }}>Hello, {username}</Text>
          <View>
            <Text style={{ fontSize: hp(3.8) }} className='font-semibold text-neutral-600'>Make your own food</Text>
          </View>
          <Text style={{ fontSize: hp(3.8) }} className='font-semibold text-neutral-600'>
            stay at <Text className='text-amber-400'>Home</Text>
          </Text>
        </View>

        {/* Search bar */}
        <View className='mx-4 flex-row items-center rounded-full bg-black/5 p-[6px] mb-6'>
          <TextInput
            placeholder='Search any recipe'
            placeholderTextColor={'gray'}
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={{ fontSize: hp(1.7) }}
            className='flex-1 text-base mb-1 pl-3 tracking-wider'
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity onPress={handleSearch}>
            <View className='bg-white rounded-full p-3'>
              <MagnifyingGlassIcon size={hp(2.5)} strokeWidth={3} color='gray' />
            </View>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View>
          {categories.length > 0 &&
            <Categories
              categories={categories}
              activeCategory={activeCategory}
              handleChangeCategory={handleChangeCategory}
            />
          }
        </View>

        {/* recipes */}
        <View>
          <Recipes meals={meals} categories={categories} />
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
