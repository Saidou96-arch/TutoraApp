import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getTutors } from '../api/api';
import { FilterModal } from '../components/FilterModal';
import TutorCard from '../components/TutorCard';

/**
 * Composant pour les filtres déroulants (Select Course)
 */
const DropdownFilter = ({ label, value, onPress }) => (
    <View style={styles.filterGroup}>
        <Text style={styles.filterLabel}>{label}</Text>
        <TouchableOpacity
            style={styles.dropdown}
            onPress={onPress}
        >
            <Text style={styles.dropdownText}>{value}</Text>
            <Feather name="chevron-down" size={20} color="#333" />
        </TouchableOpacity>
    </View>
);

const COURSE_OPTIONS = ['Maths', 'Physics', 'Chemistry', 'History', 'IT'];

// --- COMPOSANT PRINCIPAL ---

export default function OurTeacherScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState('Maths');
    const [tutors, setTutors] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (course = selectedCourse) => {
        setLoading(true);
        try {
            const response = await getTutors({ search: course });
            setTutors(response.data);
        } catch (error) {
            setTutors([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        handleSearch();
    }, []);

    const openFilterModal = () => setIsModalVisible(true);

    const handleSelectCourse = (course) => {
        setSelectedCourse(course);
        setIsModalVisible(false);
        handleSearch(course);
    };

    return (
        <SafeAreaView style={[styles.safeArea, { paddingTop: insets.top }]}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>

                <FilterModal
                    visible={isModalVisible}
                    onClose={() => setIsModalVisible(false)}
                    options={COURSE_OPTIONS}
                    currentValue={selectedCourse}
                    onSelect={handleSelectCourse}
                    label="Course"
                />

                {/* HEADER */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Feather name="arrow-left" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Recherche de professeurs</Text>
                    <View style={{ width: 24 }} />
                </View>

                {/* FILTERS SECTION */}
                <View style={styles.filtersContainer}>
                    <DropdownFilter
                        label="Select Course"
                        value={selectedCourse}
                        onPress={openFilterModal}
                    />

                    <TouchableOpacity style={styles.searchButton} onPress={() => handleSearch()}>
                        <Text style={styles.searchButtonText}>SEARCH</Text>
                    </TouchableOpacity>
                </View>

                {/* RESULTS */}
                <Text style={styles.sectionTitle}>Professeurs</Text>
                {loading ? (
                    <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 20 }} />
                ) : (
                    <View style={styles.listContainer}>
                        {tutors.length === 0 && (
                            <Text style={styles.emptyText}>Aucun tuteur trouvé pour "{selectedCourse}".</Text>
                        )}
                        {tutors.map((tutor) => (
                            <TutorCard
                                key={tutor.id}
                                tutor={tutor}
                                onPress={() => navigation.navigate('TutorProfile', { tutorId: tutor.id })}
                            />
                        ))}
                    </View>
                )}

            </ScrollView>
        </SafeAreaView>
    );
}

// --- STYLES ---

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },

    // --- Header ---
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        marginBottom: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },

    // --- Filters ---
    filtersContainer: {
        marginBottom: 30,
        paddingBottom: 10,
    },
    filterGroup: {
        marginBottom: 15,
    },
    filterLabel: {
        fontSize: 14,
        color: '#555',
        marginBottom: 5,
    },
    dropdown: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 2,
        borderColor: '#246bfaff',
        borderRadius: 8,
        paddingHorizontal: 15,
        height: 50,
        backgroundColor: '#F9F9F9',
    },
    dropdownText: {
        fontSize: 16,
        color: '#333',
    },
    searchButton: {
        backgroundColor: '#2196F3',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
    },
    searchButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },

    // --- Results ---
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
        marginTop: 15,
    },
    listContainer: {
        marginBottom: 20,
    },
    emptyText: {
        color: '#777',
        textAlign: 'center',
        marginTop: 20,
    },
});
