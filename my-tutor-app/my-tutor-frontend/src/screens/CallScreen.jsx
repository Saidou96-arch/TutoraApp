import React, { useCallback, useContext, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, Linking, ActivityIndicator } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

import { getSessions } from '../api/api';
import { AuthContext } from '../context/AuthContext';

const formatDateTime = (iso) => {
    const date = new Date(iso);
    return date.toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
};

const CallItem = ({ item, isTutor }) => {
    const counterpart = isTutor ? item.student_detail : item.tutor_detail;
    const canJoin = item.status === 'CONFIRMED' && !!item.meeting_url;

    return (
        <View style={styles.callCard}>
            <View style={styles.avatarPlaceholder}>
                <MaterialCommunityIcons name="account" size={28} color="#2196F3" />
            </View>
            <View style={styles.callDetails}>
                <Text style={styles.callName}>{counterpart?.username || 'N/A'} · {item.subject_detail?.name}</Text>
                <View style={styles.callStatus}>
                    <Feather name="clock" size={14} color="#777" style={{ marginRight: 5 }} />
                    <Text style={styles.callTimeText}>{formatDateTime(item.start_time)}</Text>
                </View>
            </View>
            <TouchableOpacity
                style={[styles.callButton, !canJoin && styles.callButtonDisabled]}
                disabled={!canJoin}
                onPress={() => Linking.openURL(item.meeting_url)}
            >
                <Feather name="video" size={22} color={canJoin ? '#2196F3' : '#AAA'} />
            </TouchableOpacity>
        </View>
    );
};

export default function CallsScreen({ navigation }) {
    const { user } = useContext(AuthContext);
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadSessions = useCallback(async () => {
        setLoading(true);
        try {
            const response = await getSessions();
            const relevant = response.data.filter(s => ['CONFIRMED', 'COMPLETED'].includes(s.status));
            setSessions(relevant);
        } catch (error) {
            setSessions([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useFocusEffect(useCallback(() => { loadSessions(); }, [loadSessions]));

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Calls</Text>
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 40 }} />
            ) : (
                <FlatList
                    data={sessions}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => <CallItem item={item} isTutor={!!user?.is_tutor} />}
                    contentContainerStyle={styles.listContainer}
                    ListEmptyComponent={<Text style={styles.emptyText}>Aucune session confirmée pour le moment.</Text>}
                />
            )}
        </SafeAreaView>
    );
}

// --- STYLES ---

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
    emptyText: {
        textAlign: 'center',
        color: '#777',
        marginTop: 40,
    },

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

    callCard: {
        ...cardBase,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
    },
    avatarPlaceholder: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 15,
        backgroundColor: '#E3F2FD',
        justifyContent: 'center',
        alignItems: 'center',
    },
    callDetails: {
        flex: 1,
        justifyContent: 'center',
    },
    callName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    callStatus: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    callTimeText: {
        fontSize: 14,
        color: '#777',
    },
    callButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: '#E3F2FD',
    },
    callButtonDisabled: {
        backgroundColor: '#F0F0F0',
    },
});
