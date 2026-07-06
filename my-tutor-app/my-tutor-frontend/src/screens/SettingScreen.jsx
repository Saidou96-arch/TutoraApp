import React, { useContext } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';

const SettingItem = ({ icon, label, onPress, isToggle = false, toggleValue, onToggle }) => (
    <TouchableOpacity style={styles.settingRow} onPress={onPress} disabled={isToggle}>
        <Feather name={icon} size={20} color="#2196F3" style={styles.settingIcon} />
        <Text style={styles.settingLabel}>{label}</Text>
        {isToggle ? (
            <Switch
                trackColor={{ false: "#E0E0E0", true: "#81b0ff" }}
                thumbColor={toggleValue ? "#2196F3" : "#f4f3f4"}
                onValueChange={onToggle}
                value={toggleValue}
            />
        ) : (
            <Feather name="chevron-right" size={20} color="#777" />
        )}
    </TouchableOpacity>
);

export default function SettingsScreen({ navigation }) {
    const { logout } = useContext(AuthContext);
    const [isNotificationsEnabled, setIsNotificationsEnabled] = React.useState(true);
    const [isDarkModeEnabled, setIsDarkModeEnabled] = React.useState(false);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.profileScrollContainer}>
                
                {/* General Settings */}
                <Text style={styles.sectionTitle}>General</Text>
                <View style={styles.optionsContainer}>
                    <SettingItem 
                        icon="bell" 
                        label="Notifications" 
                        isToggle={true} 
                        toggleValue={isNotificationsEnabled} 
                        onToggle={setIsNotificationsEnabled} 
                    />
                    <SettingItem 
                        icon="moon" 
                        label="Dark Mode" 
                        isToggle={true} 
                        toggleValue={isDarkModeEnabled} 
                        onToggle={setIsDarkModeEnabled} 
                    />
                    <SettingItem icon="globe" label="Language" onPress={() => console.log('Change Language')} />
                </View>

                {/* Account & Security */}
                <Text style={styles.sectionTitle}>Account & Security</Text>
                <View style={styles.optionsContainer}>
                    <SettingItem icon="lock" label="Privacy Policy" onPress={() => console.log('View Privacy Policy')} />
                    <SettingItem icon="info" label="About App" onPress={() => console.log('View App Info')} />
                </View>

                {/* Support */}
                <Text style={styles.sectionTitle}>Support</Text>
                <View style={styles.optionsContainer}>
                    <SettingItem icon="mail" label="Contact Us" onPress={() => console.log('Contact Us')} />
                    <SettingItem icon="log-out" label="Logout" onPress={logout} />
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

// --- STYLES COMMUNS ET SPÉCIFIQUES ---

const cardBase = {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F9F9F9', // Couleur de fond claire
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    profileScrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    
    // --- Header ---
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderColor: '#E0E0E0',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
        textAlign: 'center',
    },
    headerIcon: {
        width: 24, // Pour maintenir l'alignement
        alignItems: 'flex-end',
    },
    
    // --- Sections Titles ---
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#555',
        marginTop: 20,
        marginBottom: 10,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderColor: '#F0F0F0',
    },
    settingIcon: {
        width: 30,
    },
    settingLabel: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
});