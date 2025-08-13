import { View, Text, SafeAreaView, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

export default function LoginWelcomeScreen() {
    const navigation = useNavigation()
    return (
        <SafeAreaView className="flex-1 bg-amber-300">
            <StatusBar style='light'/>
            {/* Top Image Section */}
            <View className="flex-[2.0]">
                <Image
                    source={require('../../assets/started.jpg')}
                    style={{
                        width: '100%',
                        height: '100%',
                        resizeMode: 'cover',
                    }}
                />
            </View>

            {/* Bottom Section with Rounded Top */}
            <View className="flex-[0.9] bg-white rounded-t-3xl p-6 shadow-lg -mt-10">
                {/* Title */}
                <Text className="text-3xl font-extrabold text-center text-amber-500 mb-4">
                    Let's Get Started!
                </Text>

                <Text className="text-center text-gray-500 mb-8">
                    Sign up or login to explore amazing features.
                </Text>

                {/* Buttons */}
                <TouchableOpacity onPress={()=> navigation.navigate("Signup")} className="py-5 bg-amber-400 rounded-xl mb-6 shadow-md active:bg-amber-300">
                    <Text className="text-lg font-bold text-center text-white">
                        Sign Up
                    </Text>
                </TouchableOpacity>

                <View className="flex-row justify-center mt-2">
                    <Text className="text-gray-600 font-medium">
                        Already have an account?{' '}
                    </Text>
                    <TouchableOpacity onPress={()=> navigation.navigate("Login")}>
                        <Text className="font-semibold text-amber-500">
                            Login
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
