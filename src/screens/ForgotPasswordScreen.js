import {
    View,
    Text,
    SafeAreaView,
    TouchableOpacity,
    Image,
    TextInput,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Modal,
} from 'react-native';
import React, { useState } from 'react';
import { ArrowLeftIcon } from 'react-native-heroicons/outline';
import { useNavigation } from '@react-navigation/native';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../firebase/firebase';

export default function ForgotPasswordScreen() {
    const navigation = useNavigation();

    const [email, setEmail] = useState('');
    const [sentEmail, setSentEmail] = useState(''); // <-- to store email sent
    const [focusedInput, setFocusedInput] = useState(null);
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const handleSubmit = async () => {
        if (!email) {
            alert('Please enter your email');
            return;
        }

        try {
            await sendPasswordResetEmail(auth, email)
        } catch (error) {
            console.log("ERROR", error)
        }

        setLoading(true);

        setTimeout(() => {
            setLoading(false);
            setSentEmail(email);  // Save current email before clearing
            setModalVisible(true);
            setEmail('');  // Clear input
        }, 1500);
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
                <View className="flex-[1.5] relative">
                    {/* Back Button */}
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        className="absolute top-10 left-4 z-10 bg-amber-400 p-3 rounded-tr-3xl rounded-bl-3xl shadow-lg"
                    >
                        <ArrowLeftIcon size={24} color="white" />
                    </TouchableOpacity>

                    <Image
                        source={require('../../assets/forgotPasswordImage.jpg')} // Replace with your image
                        style={{
                            width: '100%',
                            height: '100%',
                            resizeMode: 'cover',
                        }}
                    />
                </View>

                {/* Bottom Half - Form */}
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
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

                    {/* Submit Button */}
                    <TouchableOpacity
                        onPress={handleSubmit}
                        className="py-5 bg-amber-400 rounded-2xl shadow-md active:bg-amber-300 mt-1 mb-6"
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator size="small" color="#fff" />
                        ) : (
                            <Text className="text-lg font-bold text-center text-white">
                                Send Reset Link
                            </Text>
                        )}
                    </TouchableOpacity>
                </KeyboardAvoidingView>

                {/* Modal Popup */}
                <Modal
                    animationType="fade"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => setModalVisible(false)}
                >
                    <View className="flex-1 justify-center items-center px-8">
                        <View className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">
                            <Text className="text-lg font-semibold mb-4 text-center">
                                Reset Link Sent!
                            </Text>
                            <Text className="text-center mb-6 text-gray-700">
                                A password reset link has been sent to:
                            </Text>
                            <Text className="text-center text-amber-500 font-semibold mb-6">
                                {sentEmail || '(your email)'}
                            </Text>
                            <TouchableOpacity
                                onPress={() => setModalVisible(false)}
                                className="bg-amber-400 py-3 rounded-xl"
                            >
                                <Text className="text-center text-white font-semibold text-lg">
                                    Close
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </View>
    );
}
