import React, { useCallback, useContext, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Alert, ActivityIndicator, Linking } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import { getSessions, confirmSession, cancelSession } from '../api/api';
import { AuthContext } from '../context/AuthContext';

const STATUS_LABELS = {
    PENDING: 'En attente',
    CONFIRMED: 'Confirmée',
    COMPLETED: 'Terminée',
    CANCELED: 'Annulée',
};

const formatDateTime = (iso) => {
    const date = new Date(iso);
    return date.toLocaleString('fr-FR', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
};

// Composant de Carte de Session
const SessionCard = ({ session, isTutor, onConfirm, onCancel, busy }) => {
    const counterpart = isTutor ? session.student_detail : session.tutor_detail;

    return (
        <View style={styles.sessionCard}>
            <View style={styles.sessionIconContainer}>
                <MaterialCommunityIcons name="google-classroom" size={24} color="#2196F3" />
            </View>
            <View style={styles.sessionDetails}>
                <Text style={styles.sessionTitle}>{session.subject_detail?.name || 'Session'}</Text>
                <Text style={styles.sessionMentor}>{isTutor ? 'Élève' : 'Tuteur'}: {counterpart?.username || 'N/A'}</Text>
                <View style={styles.sessionMeta}>
                    <Feather name="calendar" size={14} color="#777" style={{ marginRight: 5 }} />
                    <Text style={styles.sessionMetaText}>{formatDateTime(session.start_time)}</Text>
                </View>
                <Text style={styles.statusBadge}>{STATUS_LABELS[session.status] || session.status}</Text>
            </View>
            <View style={styles.actionsColumn}>
                {session.status === 'PENDING' && isTutor && (
                    <TouchableOpacity style={styles.confirmButton} onPress={() => onConfirm(session)} disabled={busy}>
                        <Text style={styles.confirmButtonText}>Confirmer</Text>
                    </TouchableOpacity>
                )}
                {session.status === 'CONFIRMED' && session.meeting_url ? (
                    <TouchableOpacity style={styles.joinButtonSmall} onPress={() => Linking.openURL(session.meeting_url)}>
                        <Text style={styles.joinButtonSmallText}>Rejoindre</Text>
                    </TouchableOpacity>
                ) : null}
                {['PENDING', 'CONFIRMED'].includes(session.status) && (
                    <TouchableOpacity style={styles.cancelButton} onPress={() => onCancel(session)} disabled={busy}>
                        <Text style={styles.cancelButtonText}>Annuler</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

// --- COMPOSANT PRINCIPAL ---

export default function ClassroomScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const { user } = useContext(AuthContext);
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busyId, setBusyId] = useState(null);

    const loadSessions = useCallback(async () => {
        setLoading(true);
        try {
            const response = await getSessions();
            setSessions(response.data);
        } catch (error) {
            setSessions([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useFocusEffect(useCallback(() => { loadSessions(); }, [loadSessions]));

    const handleConfirm = async (session) => {
        setBusyId(session.id);
        try {
            await confirmSession(session.id);
            loadSessions();
        } catch (error) {
            Alert.alert('Erreur', "Impossible de confirmer cette session.");
        } finally {
            setBusyId(null);
        }
    };

    const handleCancel = async (session) => {
        setBusyId(session.id);
        try {
            await cancelSession(session.id);
            loadSessions();
        } catch (error) {
            Alert.alert('Erreur', "Impossible d'annuler cette session.");
        } finally {
            setBusyId(null);
        }
    };

    return (
        <SafeAreaView style={[styles.safeArea, { paddingTop: insets.top }]}>

            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Feather name="arrow-left" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Sessions</Text>
                <View style={{ width: 24 }} />
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 40 }} />
            ) : (
                <ScrollView contentContainerStyle={styles.scrollContainer}>
                    {sessions.length === 0 && (
                        <Text style={styles.emptyText}>Aucune session pour le moment.</Text>
                    )}
                    <View style={styles.scheduledList}>
                        {sessions.map(session => (
                            <SessionCard
                                key={session.id}
                                session={session}
                                isTutor={!!user?.is_tutor}
                                onConfirm={handleConfirm}
                                onCancel={handleCancel}
                                busy={busyId === session.id}
                            />
                        ))}
                    </View>
                </ScrollView>
            )}
        </SafeAreaView>
    );
}

// --- STYLES ---

const cardBase = {
    backgroundColor: '#FFF',
    borderRadius: 10,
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
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
    },

    emptyText: {
        textAlign: 'center',
        color: '#777',
        marginTop: 40,
    },

    scheduledList: {
        marginTop: 15,
    },
    sessionCard: {
        ...cardBase,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        marginBottom: 10,
    },
    sessionIconContainer: {
        padding: 10,
        borderRadius: 8,
        backgroundColor: '#E3F2FD',
        marginRight: 15,
    },
    sessionDetails: {
        flex: 1,
    },
    sessionTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333',
    },
    sessionMentor: {
        fontSize: 13,
        color: '#777',
        marginBottom: 3,
    },
    sessionMeta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sessionMetaText: {
        fontSize: 12,
        color: '#555',
    },
    statusBadge: {
        marginTop: 5,
        fontSize: 11,
        fontWeight: 'bold',
        color: '#2196F3',
    },
    actionsColumn: {
        alignItems: 'flex-end',
    },
    confirmButton: {
        backgroundColor: '#7CB342',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        marginBottom: 6,
    },
    confirmButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 12,
    },
    joinButtonSmall: {
        backgroundColor: '#F0F5FF',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2196F3',
        marginBottom: 6,
    },
    joinButtonSmallText: {
        color: '#2196F3',
        fontWeight: 'bold',
        fontSize: 12,
    },
    cancelButton: {
        backgroundColor: '#FFF0F0',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E04040',
    },
    cancelButtonText: {
        color: '#E04040',
        fontWeight: 'bold',
        fontSize: 12,
    },
});
