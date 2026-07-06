import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { Feather, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getTutorDetails } from '../api/api';


export default function DemoConfirmationScreen({ navigation, route }) {
    const insets = useSafeAreaInsets();

    const { tutorId, selectedDate, selectedTime } = route.params || {};
    const [tutor, setTutor] = useState(null);
    const [loading, setLoading] = useState(true);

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
            <SafeAreaView style={[styles.safeArea, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color="#2196F3" />
            </SafeAreaView>
        );
    }

    if (!tutor) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <Text style={styles.errorText}>Information de confirmation manquante.</Text>
            </SafeAreaView>
        );
    }

    const handleBackToHome = () => {
        navigation.navigate('AppFlow'); 
    };

    return (
        <SafeAreaView style={[styles.safeArea, { paddingTop: insets.top }]}>
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Feather name="arrow-left" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Request demo call</Text>
                <View style={styles.stepsContainer}>
                    <View style={styles.stepComplete}><Text style={styles.stepTextComplete}>1</Text></View>
                    <View style={styles.stepLineComplete} />
                    <View style={styles.stepActive}><Text style={styles.stepTextActive}>2</Text></View>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContainer}>

                <View style={styles.confirmationCard}>
                    
                    {/* Symbole de coche */}
                    <View style={styles.checkCircle}>
                        <Feather name="check" size={50} color="#FFF" />
                    </View>

                    <Text style={styles.thanksText}>Thanks for confirmation</Text>

                    {/* DÉTAILS DE LA CONFIRMATION */}
                    <View style={styles.detailsContainer}>
                        
                        {/* 1. Tuteur */}
                        <View style={styles.detailRow}>
                            <FontAwesome5 name="chalkboard-teacher" size={16} color="#333" style={styles.detailIcon} />
                            <Text style={styles.detailText}>{tutor.user.username}</Text>
                        </View>

                        {/* 2. Sujet */}
                        <View style={styles.detailRow}>
                            <MaterialCommunityIcons name="book-open-page-variant" size={16} color="#333" style={styles.detailIcon} />
                            <Text style={styles.detailText}>{tutor.subjects.map(s => s.name).join(', ') || 'N/A'}</Text>
                        </View>

                        {/* 3. Date et Heure */}
                        <View style={styles.detailRow}>
                            <Feather name="calendar" size={16} color="#333" style={styles.detailIcon} />
                            <Text style={styles.detailText}>{selectedDate || 'N/A'}</Text>
                            
                            <Feather name="clock" size={16} color="#333" style={[styles.detailIcon, { marginLeft: 20 }]} />
                            <Text style={styles.detailText}>{selectedTime || 'N/A'}</Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
            
            {/* FOOTER BUTTON */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + 10 }]}>
                <TouchableOpacity style={styles.homeButton} onPress={handleBackToHome}>
                    <Text style={styles.homeButtonText}>BACK TO HOME</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

// --- STYLES ---

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F9F9F9',
    },
    scrollContainer: {
        paddingHorizontal: 20,
        alignItems: 'center', 
        paddingTop: 30,
    },
    errorText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: 'red',
    },
    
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
        backgroundColor: '#7CB342', 
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepTextActive: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    stepComplete: { 
        width: 25,
        height: 25,
        borderRadius: 12.5,
        backgroundColor: '#7CB342', 
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepTextComplete: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 14,
    },
    stepLineComplete: {
        width: 20,
        height: 2,
        backgroundColor: '#7CB342',
        marginHorizontal: 5,
    },

    // --- Confirmation Card ---
    confirmationCard: {
        width: '100%',
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
        marginTop: 10,
    },
    checkCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#7CB342', 
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        marginTop: -60, 
        borderWidth: 5,
        borderColor: '#F9F9F9', 
    },
    thanksText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 25,
        textAlign: 'center',
    },
    
    // --- Details ---
    detailsContainer: {
        width: '100%',
        paddingHorizontal: 10,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    detailIcon: {
        width: 25,
        textAlign: 'center',
        marginRight: 10,
    },
    detailText: {
        fontSize: 15,
        color: '#555',
    },

    // --- Footer Button ---
    footer: {
        paddingHorizontal: 20,
        paddingTop: 10,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderColor: '#E0E0E0',
    },
    homeButton: {
        backgroundColor: '#2196F3',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    homeButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});