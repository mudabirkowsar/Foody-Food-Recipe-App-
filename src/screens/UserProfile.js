import { signOut } from "firebase/auth";
import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Switch,
    Modal,
    Pressable,
} from "react-native";
import {
    MoonIcon,
    ArrowRightOnRectangleIcon,
    UserCircleIcon,
    QuestionMarkCircleIcon,
    BookmarkIcon,
    ClipboardDocumentListIcon,
    ChevronLeftIcon,
} from "react-native-heroicons/outline";
import { auth } from "../../firebase/firebase";
import useAuth from "../../hooks/useAuth";

export default function UserProfile({ navigation }) {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const { user, username } = useAuth()

    const handleLogout = async () => {
        setModalVisible(false);
        await signOut(auth);
    };

    return (
        <View style={styles.container}>
            {/* Top Bar with Back Button */}
            <View style={styles.topBar}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation?.goBack()}>
                    <ChevronLeftIcon size={28} strokeWidth={3} color="#fbbf24" />
                </TouchableOpacity>
            </View>

            {/* User Info */}
            <View style={styles.profileContainer}>
                <Image
                    source={require('../../assets/avatar.png')}
                    style={styles.avatar}
                />
                <Text style={styles.name}>{username}</Text>
                {/* <Text style={styles.email}>{user.email}</Text> */}
            </View>

            {/* Change Theme Switch */}
            <View style={styles.optionRow}>
                <MoonIcon size={24} color="#000" />
                <Text style={styles.optionText}>Change Theme</Text>
                <Switch
                    value={isDarkMode}
                    onValueChange={(val) => setIsDarkMode(val)}
                />
            </View>

            {/* Recipe Related Options */}
            <TouchableOpacity style={styles.optionRow}
                onPress={() => navigation.navigate("SavedRecipe")}
            >
                <BookmarkIcon size={24} color="#000" />
                <Text style={styles.optionText}>Saved Recipes</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionRow}>
                <ClipboardDocumentListIcon size={24} color="#000" />
                <Text style={styles.optionText}>My Recipes</Text>
            </TouchableOpacity>

            {/* General Options */}
            <TouchableOpacity style={styles.optionRow}>
                <UserCircleIcon size={24} color="#000" />
                <Text style={styles.optionText}>Edit Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionRow}>
                <QuestionMarkCircleIcon size={24} color="#000" />
                <Text style={styles.optionText}>Help & Support</Text>
            </TouchableOpacity>

            {/* Logout */}
            <TouchableOpacity
                onPress={() => setModalVisible(true)}
                style={[styles.optionRow, { borderTopWidth: 1, borderTopColor: "#ddd" }]}
            >
                <ArrowRightOnRectangleIcon size={24} color="red" />
                <Text style={[styles.optionText, { color: "red" }]}>Logout</Text>
            </TouchableOpacity>

            {/* Modal for Logout Confirmation */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>Confirm Logout</Text>
                        <Text style={styles.modalMessage}>
                            Are you sure you want to logout?
                        </Text>
                        <View style={styles.modalButtons}>
                            <Pressable
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </Pressable>
                            <Pressable
                                style={[styles.modalButton, styles.confirmButton]}
                                onPress={handleLogout}
                            >
                                <Text style={styles.confirmButtonText}>Confirm</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 50,
        backgroundColor: "#fff",
    },
    topBar: {
        position: "absolute",
        top: 50,
        left: 20,
        zIndex: 10,
    },
    backButton: {
        padding: 8,
        borderRadius: 50,
        backgroundColor: "#fff",
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
    },
    profileContainer: {
        alignItems: "center",
        marginBottom: 30,
        marginTop: 60,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 10,
    },
    name: {
        fontSize: 20,
        fontWeight: "bold",
    },
    email: {
        fontSize: 14,
        color: "#666",
    },
    optionRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
    },
    optionText: {
        marginLeft: 10,
        fontSize: 16,
        flex: 1,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContainer: {
        width: 300,
        backgroundColor: "#fff",
        borderRadius: 20,
        padding: 20,
        alignItems: "center",
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 10,
    },
    modalMessage: {
        fontSize: 16,
        marginBottom: 20,
        textAlign: "center",
    },
    modalButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
    },
    modalButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 10,
        marginHorizontal: 5,
        alignItems: "center",
    },
    cancelButton: {
        backgroundColor: "#ddd",
    },
    cancelButtonText: {
        fontSize: 16,
        color: "#333",
    },
    confirmButton: {
        backgroundColor: "#fbbf24",
    },
    confirmButtonText: {
        fontSize: 16,
        color: "#fff",
        fontWeight: "bold",
    },
});
