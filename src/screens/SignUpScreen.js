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
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../../firebase/firebase';

export default function SignupScreen() {
  const navigation = useNavigation();

  const [showPassword, setShowPassword] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // <-- New loading state


  const handleSubmit = async () => {
    if (name && email && password) {
      setLoading(true);
      try {
        // Create user with email & password
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);

        // Update user profile with displayName (name)
        await updateProfile(userCredential.user, {
          displayName: name,
        });

        console.log("User created with name:", userCredential.user.displayName);

        // Optional: navigate to home or reset form here
      } catch (error) {
        console.log("Error", error.message);
      } finally {
        setLoading(false);
      }
    } else {
      alert("Please enter all fields");
    }
  };


  const inputStyle = (inputName) => ({
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#1F2937',
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: focusedInput === inputName ? 0.2 : 0,
    shadowRadius: focusedInput === inputName ? 4 : 0,
    elevation: focusedInput === inputName ? 3 : 0,
    borderWidth: focusedInput === inputName ? 2 : 0,
    borderColor: focusedInput === inputName ? '#F59E0B' : 'transparent',
  });

  return (
    <View className="flex-1 bg-white">
      <SafeAreaView className="flex-1">
        {/* Top Image */}
        <View className="flex-[0.5] relative">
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
              borderBottomLeftRadius: 40,
              borderBottomRightRadius: 40,
            }}
          />
        </View>

        {/* Form */}
        <View
          className="flex-[0.6] bg-white px-8 pt-6"
          style={{
            borderTopLeftRadius: 40,
            borderTopRightRadius: 40,
            marginTop: -50,
          }}
        >
          {/* Name */}
          <View className="mb-4">
            <Text className="text-gray-600 mb-1 font-semibold text-lg">Name</Text>
            <TextInput
              placeholder="Enter your name"
              placeholderTextColor="#9CA3AF"
              style={inputStyle('name')}
              onFocus={() => setFocusedInput('name')}
              onBlur={() => setFocusedInput(null)}
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Email */}
          <View className="mb-4">
            <Text className="text-gray-600 mb-1 font-semibold text-lg">Email</Text>
            <TextInput
              placeholder="Enter your email"
              keyboardType="email-address"
              placeholderTextColor="#9CA3AF"
              style={inputStyle('email')}
              onFocus={() => setFocusedInput('email')}
              onBlur={() => setFocusedInput(null)}
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Password */}
          <View className="mb-4">
            <Text className="text-gray-600 mb-1 font-semibold text-lg">Password</Text>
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
                  paddingVertical: 12,
                  color: '#1F2937',
                  fontSize: 16,
                }}
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
                value={password}
                onChangeText={setPassword}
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

          {/* Signup Button */}
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={loading}
            className={`py-4 rounded-2xl shadow-md mt-1 mb-5 ${loading ? 'bg-amber-300' : 'bg-amber-400'
              }`}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-lg font-bold text-center text-white">
                Sign Up
              </Text>
            )}
          </TouchableOpacity>

          {/* Login Link */}
          <View className="flex-row justify-center mb-5">
            <Text className="text-gray-600 font-medium text-base">
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text className="font-semibold text-amber-500 text-base">
                Login
              </Text>
            </TouchableOpacity>
          </View>

          {/* Social Logins */}
          <View className="flex-row justify-center gap-5 mb-8">
            <TouchableOpacity className="bg-gray-100 p-3 rounded-full shadow-md">
              <Image
                source={require('../../assets/google.png')}
                style={{ width: 28, height: 28 }}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity className="bg-gray-100 p-3 rounded-full shadow-md">
              <Image
                source={require('../../assets/apple.png')}
                style={{ width: 28, height: 28 }}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity className="bg-gray-100 p-3 rounded-full shadow-md">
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
