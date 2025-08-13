import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import React, { useState } from 'react';
import {
  ArrowLeftIcon,
  EyeIcon,
  EyeSlashIcon,
} from 'react-native-heroicons/outline';
import { useNavigation } from '@react-navigation/native';
import { auth } from '../../firebase/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginScreen() {
  const navigation = useNavigation();

  const [showPassword, setShowPassword] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (email && password) {
      try {
        setLoading(true);
        await signInWithEmailAndPassword(auth, email, password);
      } catch (error) {
        console.log('Error', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const inputStyle = (inputName) => ({
    backgroundColor: '#F3F4F6', // gray-100
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: '#1F2937', // gray-800
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: focusedInput === inputName ? 0.2 : 0,
    shadowRadius: focusedInput === inputName ? 4 : 0,
    elevation: focusedInput === inputName ? 3 : 0,
    borderWidth: focusedInput === inputName ? 2 : 0,
    borderColor: focusedInput === inputName ? '#F59E0B' : 'transparent', // amber border on focus
  });

  return (
    <View className="flex-1 bg-white">
      <SafeAreaView className="flex-1">
        {/* Top Half - Image */}
        <View className="flex-[0.5] relative">
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="absolute top-10 left-4 z-10 bg-amber-400 p-3 rounded-tr-3xl rounded-bl-3xl shadow-lg"
          >
            <ArrowLeftIcon size={24} color="white" />
          </TouchableOpacity>

          <Image
            source={require('../../assets/loginImage.jpg')}
            style={{
              width: '100%',
              height: '100%',
              resizeMode: 'cover',
            }}
          />
        </View>

        {/* Bottom Half - Form */}
        <View
          className="flex-[0.5] bg-white px-8 pt-8"
          style={{
            borderTopLeftRadius: 40,
            borderTopRightRadius: 40,
            marginTop: -50,
          }}
        >
          {/* Email Input */}
          <View className="mb-6">
            <Text className="text-gray-600 mb-2 font-semibold text-lg">Email</Text>
            <TextInput
              placeholder="Enter your email"
              keyboardType="email-address"
              placeholderTextColor="#9CA3AF"
              style={inputStyle('email')}
              onFocus={() => setFocusedInput('email')}
              onBlur={() => setFocusedInput(null)}
              autoCapitalize="none"
              value={email}
              onChangeText={(value) => setEmail(value)}
            />
          </View>

          {/* Password Input */}
          <View className="mb-1">
            <Text className="text-gray-600 mb-2 font-semibold text-lg">Password</Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#F3F4F6',
                borderRadius: 16,
                paddingHorizontal: 16,
                borderWidth: focusedInput === 'password' ? 2 : 0,
                borderColor:
                  focusedInput === 'password' ? '#F59E0B' : 'transparent',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: focusedInput === 'password' ? 0.2 : 0,
                shadowRadius: focusedInput === 'password' ? 4 : 0,
                elevation: focusedInput === 'password' ? 3 : 0,
              }}
            >
              <TextInput
                placeholder="Enter your password"
                secureTextEntry={!showPassword}
                placeholderTextColor="#9CA3AF"
                style={{
                  flex: 1,
                  paddingVertical: 14,
                  color: '#1F2937',
                  fontSize: 16,
                }}
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
                value={password}
                onChangeText={(value) => setPassword(value)}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeSlashIcon size={24} color="gray" />
                ) : (
                  <EyeIcon size={24} color="gray" />
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Forgot Password Link */}
          <View className="flex-row justify-end mb-6">
            <TouchableOpacity
              onPress={() => navigation.navigate('ForgotPassword')}
            >
              <Text className="text-amber-500 font-semibold text-base">
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>

          {/* Login Button */}
          <TouchableOpacity
            onPress={handleSubmit}
            className="py-5 bg-amber-400 rounded-2xl shadow-md active:bg-amber-300 mt-1 mb-6"
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text className="text-lg font-bold text-center text-white">
                Login
              </Text>
            )}
          </TouchableOpacity>

          {/* Signup Link */}
          <View className="flex-row justify-center mb-6">
            <Text className="text-gray-600 font-medium text-base">
              Don’t have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
              <Text className="font-semibold text-amber-500 text-base">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

          {/* Social Login Buttons */}
          <View className="flex-row justify-center gap-5">
            <TouchableOpacity
              className="bg-gray-100 p-3 rounded-full shadow-md"
              onPress={() => console.log('Google login')}
            >
              <Image
                source={require('../../assets/google.png')}
                style={{ width: 28, height: 28 }}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-gray-100 p-3 rounded-full shadow-md"
              onPress={() => console.log('Apple login')}
            >
              <Image
                source={require('../../assets/apple.png')}
                style={{ width: 28, height: 28 }}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-gray-100 p-3 rounded-full shadow-md"
              onPress={() => console.log('Facebook login')}
            >
              <Image
                source={require('../../assets/facebook.png')}
                style={{ width: 28, height: 28 }}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
