import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image, TextInput, Alert, ActivityIndicator } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getTutorDetails, createSession } from '../api/api';

const fallbackAvatar = require('../../assets/profile.avif');

// Combine 'MM/DD/YYYY' + 'HH:MM' (24h) into a Date instance.
const buildDateTime = (dateStr, timeStr) => {
    const [month, day, year] = dateStr.split('/').map(Number);
    const [hours, minutes] = timeStr.split(':').map(Number);
    return new Date(year, month - 1, day, hours, minutes);
};

// Composant de sélection d'entrée
const StyledInput = ({ label, value, iconName, placeholder, onPress, isTime }) => (
    <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>{label}</Text>
        <TouchableOpacity style={styles.inputContainer} onPress={onPress} disabled={!onPress}>
            <View style={styles.inputContent}>
                <MaterialCommunityIcons name={iconName} size={24} color="#777" />
                <TextInput
                    style={styles.textInput}
                    value={value}
                    placeholder={placeholder}
                    placeholderTextColor="#999"
                    editable={!onPress}
                />
            </View>
            {!isTime && <Feather name="calendar" size={20} color="#333" />}
        </TouchableOpacity>
    </View>
);

// --- COMPOSANT PRINCIPAL ---

export default function RequestDemoScreen({ navigation, route }) {
    const insets = useSafeAreaInsets();
    const { tutorId } = route.params || {};

    const [tutor, setTutor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // États pour la date et l'heure
    const [selectedDate, setSelectedDate] = useState('08/17/2025');
    const [selectedTime, setSelectedTime] = useState('20:00');

    useEffect(() => {
        let isMounted = true;
        getTutorDetails(tutorId)
            .then((res) => { if (isMounted) setTutor(res.data); })
            .catch(() => { if (isMounted) setTutor(null); })
            .finally(() => { if (isMounted) setLoading(false); });
        return () => { isMounted = false; };
    }, [tutorId]);

    if (loading) {
        return (
            <SafeAreaView style={[styles.safeArea, styles.centered]}>
                <ActivityIndicator size="large" color="#2196F3" />
            </SafeAreaView>
        );
    }

    if (!tutor) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <Text style={styles.errorText}>Tuteur non disponible ou ID invalide.</Text>
            </SafeAreaView>
        );
    }

    const handleRequestDemo = async () => {
        if (!selectedDate || !selectedTime) {
            Alert.alert("Erreur", "Veuillez sélectionner une date et une heure.");
            return;
        }
        if (!tutor.subjects.length) {
            Alert.alert("Erreur", "Ce tuteur n'a pas encore renseigné de matière enseignée.");
            return;
        }

        setIsSubmitting(true);
        try {
            const start = buildDateTime(selectedDate, selectedTime);
            const end = new Date(start.getTime() + 60 * 60 * 1000);
            await createSession({
                tutor: tutor.user.id,
                subject: tutor.subjects[0].id,
                start_time: start.toISOString(),
                end_time: end.toISOString(),
            });
            navigation.navigate('DemoConfirmation', {
                tutorId: tutor.id,
                selectedDate,
                selectedTime,
            });
        } catch (error) {
            Alert.alert("Erreur", "Impossible de réserver cette session pour le moment.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Fonctions simulées pour ouvrir les sélecteurs de date/heure
    const openDatePicker = () => {
        Alert.alert("Date Picker", "Date Picker s'ouvre ici. (Simulation)");
    };

    const openTimePicker = () => {
        Alert.alert("Time Picker", "Time Picker s'ouvre ici. (Simulation)");
    };


    return (
        <SafeAreaView style={[styles.safeArea, { paddingTop: insets.top }]}>
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Feather name="arrow-left" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Request demo call</Text>
                {/* Steps indicator (1/2) */}
                <View style={styles.stepsContainer}>
                    <View style={styles.stepActive}><Text style={styles.stepTextActive}>1</Text></View>
                    <View style={styles.stepLine} />
                    <View style={styles.stepInactive}><Text style={styles.stepTextInactive}>2</Text></View>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContainer}>

                <Text style={styles.sectionTitle}>Teacher Info</Text>

                {/* TEACHER CARD (Mini) */}
                <View style={styles.teacherCard}>
                    <Image source={tutor.profile_picture ? { uri: tutor.profile_picture } : fallbackAvatar} style={styles.tutorImage} />
                    <View style={styles.tutorDetails}>
                        <View style={styles.detailRow}>
                            <Feather name="user" size={16} color="#777" />
                            <Text style={styles.detailText}>{tutor.user.username}</Text>
                        </View>
                        <View style={styles.detailRow}>
                            <Feather name="book-open" size={16} color="#777" />
                            <Text style={styles.detailText}>{tutor.subjects.map(s => s.name).join(', ') || 'Aucune matière'}</Text>
                        </View>
                    </View>
                </View>

                {/* DATE & TIME SECTION */}
                <Text style={styles.sectionTitle}>Date & Time</Text>

                <StyledInput
                    label="Date"
                    value={selectedDate}
                    placeholder="MM/DD/YYYY"
                    iconName="calendar"
                    onPress={openDatePicker}
                />

                <Text style={styles.inputLabel}>Enter time</Text>
                <View style={styles.timePickerContainer}>
                    <TouchableOpacity style={styles.timeInputBox} onPress={openTimePicker}>
                        <Text style={styles.timeValue}>{selectedTime.split(':')[0]}</Text>
                    </TouchableOpacity>
                    <Text style={styles.timeSeparator}>:</Text>
                    <TouchableOpacity style={styles.timeInputBox} onPress={openTimePicker}>
                        <Text style={styles.timeValue}>{selectedTime.split(':')[1]}</Text>
                    </TouchableOpacity>
                </View>

                {/* ACTION BUTTON */}
                <TouchableOpacity style={styles.requestButton} onPress={handleRequestDemo} disabled={isSubmitting}>
                    {isSubmitting ? (
                        <ActivityIndicator color="#FFF" />
                    ) : (
                        <Text style={styles.requestButtonText}>REQUEST DEMO</Text>
                    )}
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

// --- STYLES ---

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F9F9F9',
    },
    centered: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    errorText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: 'red',
    },

    // --- Header & Steps ---
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: '#FFFFFF',
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    stepsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    stepActive: {
        width: 25,
        height: 25,
        borderRadius: 12.5,
        backgroundColor: '#2196F3',
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepInactive: {
        width: 25,
        height: 25,
        borderRadius: 12.5,
        backgroundColor: '#DDD',
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepTextActive: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    stepTextInactive: {
        color: '#777',
        fontWeight: 'bold',
        fontSize: 14,
    },
    stepLine: {
        width: 20,
        height: 2,
        backgroundColor: '#2196F3',
        marginHorizontal: 5,
    },

    // --- Teacher Card Mini ---
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 20,
        marginBottom: 15,
    },
    teacherCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    tutorImage: {
        width: 60,
        height: 60,
        borderRadius: 10,
        marginRight: 15,
    },
    tutorDetails: {
        flex: 1,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 3,
    },
    detailText: {
        fontSize: 14,
        color: '#333',
        marginLeft: 5,
    },

    // --- Date & Time Picker ---
    inputGroup: {
        marginBottom: 15,
    },
    inputLabel: {
        fontSize: 14,
        color: '#555',
        marginBottom: 5,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        paddingHorizontal: 15,
        height: 50,
        backgroundColor: '#FFF',
    },
    inputContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    textInput: {
        fontSize: 16,
        color: '#333',
        marginLeft: 10,
        flex: 1,
    },

    // Time Picker styles
    timePickerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
    timeInputBox: {
        width: 55,
        height: 65,
        borderRadius: 8,
        backgroundColor: '#F0F5FF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#2196F3',
    },
    timeValue: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#333',
    },
    timeSeparator: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#333',
        marginHorizontal: 5,
    },

    // --- Footer Button ---
    requestButton: {
        backgroundColor: '#2196F3',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 40,
    },
    requestButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
