import React, { useState } from 'react';
import {
    View,
    Text,
    SafeAreaView,
    FlatList,
    TouchableOpacity,
    Modal,
} from 'react-native';
import { BellIcon, ArrowLeftIcon } from 'react-native-heroicons/outline';
import { useNavigation } from '@react-navigation/native';

const notifications = [
    {
        id: '1',
        title: 'Order Confirmed',
        message: 'Your order #12345 has been confirmed and is being prepared.',
        time: '2 hours ago',
    },
    {
        id: '2',
        title: 'Discount Offer',
        message: 'Get 20% off on your next order! Use code YUMMY20.',
        time: '1 day ago',
    },
    {
        id: '3',
        title: 'Delivery Update',
        message: 'Your delivery is arriving in 30 minutes. Get ready!',
        time: '30 mins ago',
    },
    {
        id: '4',
        title: 'New Menu Item',
        message: 'Try our new spicy paneer burger, now available!',
        time: '3 days ago',
    },
];

export default function NotificationScreen() {
    const navigation = useNavigation();
    const [modalVisible, setModalVisible] = useState(false);

    const renderNotification = ({ item }) => (
        <View className="bg-white rounded-xl p-4 mb-4 shadow-md">
            <View className="flex-row items-center mb-2">
                <BellIcon size={20} color="#F59E0B" />
                <Text className="text-amber-500 font-semibold text-lg ml-2">{item.title}</Text>
            </View>
            <Text className="text-gray-700 mb-2">{item.message}</Text>
            <Text className="text-gray-400 text-sm">{item.time}</Text>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50 px-6 pt-12">
            {/* Header with Back Button and Title */}
            <View className="flex-row items-center mb-6">
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    className="p-2 bg-amber-400 rounded-tr-3xl rounded-bl-3xl shadow-lg"
                >
                    <ArrowLeftIcon size={24} color="white" />
                </TouchableOpacity>

                <View className="flex-row items-center ml-4">
                    <BellIcon size={28} color="#F59E0B" />
                    <Text className="text-2xl font-bold text-amber-500 ml-3">Notifications</Text>
                </View>
            </View>

            {notifications.length === 0 ? (
                <View className="flex-1 justify-center items-center">
                    <Text className="text-gray-400 text-lg">No notifications available.</Text>
                </View>
            ) : (
                <FlatList
                    data={notifications}
                    keyExtractor={(item) => item.id}
                    renderItem={renderNotification}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}

            <TouchableOpacity
                className="absolute bottom-6 right-6 bg-amber-400 p-4 rounded-full shadow-lg"
                onPress={() => setModalVisible(true)}
            >
                <Text className="text-white font-semibold">Mark All Read</Text>
            </TouchableOpacity>

            {/* Modal Popup */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View className="flex-1 justify-center items-center px-8">
                    <View className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">
                        <Text className="text-lg font-semibold mb-4 text-center">Mark All Read</Text>
                        <Text className="text-center mb-6 text-gray-700">
                            All notifications have been marked as read. (Functionality coming soon)
                        </Text>
                        <TouchableOpacity
                            onPress={() => setModalVisible(false)}
                            className="bg-amber-400 py-3 rounded-xl"
                        >
                            <Text className="text-center text-white font-semibold text-lg">Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

        </SafeAreaView>
    );
}
