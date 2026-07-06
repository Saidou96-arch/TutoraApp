import React, { useCallback, useContext, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

import { getMyProfile } from '../api/api';
import { AuthContext } from '../context/AuthContext';

const fallbackAvatar = require('../../assets/profile.avif');

const ProfileOption = ({ icon, label, onPress }) => (
    <TouchableOpacity style={styles.optionRow} onPress={onPress}>
        <Feather name={icon} size={20} color="#2196F3" style={styles.optionIcon} />
        <Text style={styles.optionLabel}>{label}</Text>
        <Feather name="chevron-right" size={20} color="#777" />
    </TouchableOpacity>
);

export default function UserProfileScreen({ navigation }) {
    const { user, logout } = useContext(AuthContext);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useFocusEffect(useCallback(() => {
        let isMounted = true;
        setLoading(true);
        getMyProfile()
            .then((res) => { if (isMounted) setProfile(res.data); })
            .catch(() => { if (isMounted) setProfile(null); })
            .finally(() => { if (isMounted) setLoading(false); });
        return () => { isMounted = false; };
    }, [user.id]));

    const roleLabel = user.is_tutor ? 'Tutor' : 'Student';

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Profile</Text>
                <View style={styles.headerIcon} />
            </View>

            <ScrollView contentContainerStyle={styles.profileScrollContainer}>

                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <Image source={profile?.profile_picture ? { uri: profile.profile_picture } : fallbackAvatar} style={styles.profileImageLarge} />
                    <Text style={styles.profileNameLarge}>{user.first_name || user.username}</Text>
                    <View style={styles.roleBadge}>
                        <Text style={styles.roleText}>{roleLabel}</Text>
                    </View>
                    {loading ? (
                        <ActivityIndicator color="#2196F3" style={{ marginTop: 15 }} />
                    ) : (
                        <>
                            {profile?.bio ? <Text style={styles.bioText}>{profile.bio}</Text> : null}
                            {user.is_tutor && profile?.hourly_rate ? (
                                <Text style={styles.rateText}>{profile.hourly_rate}€/h · ⭐ {profile.rating}</Text>
                            ) : null}
                            {profile?.subjects?.length ? (
                                <Text style={styles.subjectsText}>{profile.subjects.map(s => s.name).join(', ')}</Text>
                            ) : null}
                        </>
                    )}
                </View>

                {/* Account Settings */}
                <Text style={styles.sectionTitle}>Account Settings</Text>
                <View style={styles.optionsContainer}>
                    <ProfileOption icon="user" label="Personal Info" onPress={() => navigation.navigate('Settings')} />
                </View>

                {/* Logout */}
                <TouchableOpacity style={styles.logoutButton} onPress={logout}>
                    <Text style={styles.logoutButtonText}>LOGOUT</Text>
                </TouchableOpacity>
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
        backgroundColor: '#F9F9F9',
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
        width: 24,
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
    profileCard: {
        ...cardBase,
        alignItems: 'center',
        paddingVertical: 30,
        marginTop: 10,
    },
    profileImageLarge: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 10,
    },
    profileNameLarge: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    roleBadge: {
        backgroundColor: '#E3F2FD',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#2196F3',
    },
    roleText: {
        color: '#2196F3',
        fontSize: 14,
        fontWeight: 'bold',
    },
    bioText: {
        marginTop: 15,
        fontSize: 14,
        color: '#555',
        textAlign: 'center',
        paddingHorizontal: 10,
    },
    rateText: {
        marginTop: 8,
        fontSize: 14,
        fontWeight: 'bold',
        color: '#2196F3',
    },
    subjectsText: {
        marginTop: 5,
        fontSize: 13,
        color: '#777',
    },
    optionsContainer: {
        ...cardBase,
        marginBottom: 20,
        padding: 0,
    },
    optionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderColor: '#F0F0F0',
    },
    optionIcon: {
        width: 30,
    },
    optionLabel: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
    logoutButton: {
        backgroundColor: '#E04040',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    logoutButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
