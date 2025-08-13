import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { CachedImage } from '../helper/image';

export default function Categories({ categories, activeCategory, handleChangeCategory }) {
    return (
        <Animated.View entering={FadeInDown.duration(500).springify()}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className='space-x-4'
                contentContainerStyle={{ paddingHorizontal: 15 }}
            >
                {
                    categories.map((cat, index) => {
                        const isActive = cat.strCategory === activeCategory;

                        // Conditional classes
                        const activeButtonClass = isActive
                            ? 'bg-amber-400'
                            : 'bg-black/10';

                        return (
                            <TouchableOpacity
                                key={index}
                                onPress={() => handleChangeCategory(cat.strCategory)}
                                className='flex items-center space-y-1'
                            >
                                <View className={`rounded-full mr-3 p-2 ${activeButtonClass}`}>
                                    <Image
                                        source={{ uri: cat.strCategoryThumb }}
                                        style={{ width: hp(8), height: hp(8) }}
                                        className='rounded-full'
                                    />

                                    {/* <CachedImage
                                        uri= {cat.strCategoryThumb}
                                        style={{ width: hp(8), height: hp(8) }}
                                        className='rounded-full'
                                    /> */}
                                </View>
                                <Text className='text-neutral-600' style={{ fontSize: hp(1.6) }}>
                                    {cat.strCategory}
                                </Text>
                            </TouchableOpacity>
                        );
                    })
                }
            </ScrollView>
        </Animated.View>
    );
}
