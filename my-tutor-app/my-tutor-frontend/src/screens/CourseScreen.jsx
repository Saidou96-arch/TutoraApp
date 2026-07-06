import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { Feather, FontAwesome5 } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// Données simulées pour les cours
const activeCourses = [
    { id: 'c1', title: 'UI/UX', mentor: 'Dr John Smith', progress: 75, rating: 4.5, type: '90 jours de cours' },
    { id: 'c2', title: 'Développement mobile', mentor: 'CISSE Ousmane', progress: 40, rating: 4.6, type: 'Cours en ligne' },
];

const completedCourses = [
    { id: 'c3', title: 'English Grammar Basics', mentor: 'Mr Michel', completionDate: 'Oct 2025', certificate: true },
    { id: 'c4', title: 'Introduction Grammaire', mentor: 'Mlle Fanta', completionDate: 'Sept 2025', certificate: false },
];

// Composant pour afficher une barre de progression
const ProgressBar = ({ progress }) => (
    <View style={styles.progressBarContainer}>
        <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
    </View>
);

// Composant de Carte de Cours (Actif)
const ActiveCourseCard = ({ course }) => (
    <View style={styles.courseCard}>
        <View style={styles.cardHeader}>
            <Text style={styles.courseTitle}>{course.title}</Text>
            <View style={styles.tagContainer}>
                <Text style={styles.tagText}>{course.type}</Text>
            </View>
        </View>

        <Text style={styles.mentorText}>Mentor: {course.mentor}</Text>
        
        {/* Progress */}
        <View style={styles.progressSection}>
            <Text style={styles.progressLabel}>Progress</Text>
            <Text style={styles.progressValue}>{course.progress}%</Text>
        </View>
        <ProgressBar progress={course.progress} />
        
        <TouchableOpacity style={styles.continueButton}>
            <Text style={styles.continueButtonText}>Continue Learning</Text>
        </TouchableOpacity>
    </View>
);

// Composant de Carte de Cours (Complété)
const CompletedCourseCard = ({ course }) => (
    <View style={styles.courseCard}>
        <View style={styles.cardHeader}>
            <Text style={styles.courseTitle}>{course.title}</Text>
            {course.certificate && (
                <FontAwesome5 name="medal" size={20} color="#7CB342" />
            )}
        </View>

        <Text style={styles.mentorText}>Mentor: {course.mentor}</Text>
        <Text style={styles.completionText}>Completed on: {course.completionDate}</Text>
        
        <TouchableOpacity style={styles.viewCertificateButton}>
            <Text style={styles.viewCertificateButtonText}>
                {course.certificate ? 'View Certificate' : 'Review Course'}
            </Text>
        </TouchableOpacity>
    </View>
);

// --- COMPOSANT PRINCIPAL ---

export default function MyCoursesScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const [activeTab, setActiveTab] = useState('Active'); // 'Active' ou 'Completed'

    const renderContent = () => {
        if (activeTab === 'Active') {
            return (
                <View style={styles.contentContainer}>
                    {activeCourses.map(course => (
                        <ActiveCourseCard key={course.id} course={course} />
                    ))}
                    {activeCourses.length === 0 && <Text style={styles.emptyText}>You currently have no active courses.</Text>}
                </View>
            );
        } else {
            return (
                <View style={styles.contentContainer}>
                    {completedCourses.map(course => (
                        <CompletedCourseCard key={course.id} course={course} />
                    ))}
                    {completedCourses.length === 0 && <Text style={styles.emptyText}>No courses have been completed yet.</Text>}
                </View>
            );
        }
    };

    return (
        <SafeAreaView style={[styles.safeArea, { paddingTop: insets.top }]}>
            
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Feather name="arrow-left" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Courses</Text>
                <View style={styles.backButton} /> 
            </View>

            {/* TAB BAR */}
            <View style={styles.tabBar}>
                <TouchableOpacity 
                    style={[styles.tabButton, activeTab === 'Active' && styles.tabButtonActive]}
                    onPress={() => setActiveTab('Active')}
                >
                    <Text style={[styles.tabText, activeTab === 'Active' && styles.tabTextActive]}>Active Courses</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.tabButton, activeTab === 'Completed' && styles.tabButtonActive]}
                    onPress={() => setActiveTab('Completed')}
                >
                    <Text style={[styles.tabText, activeTab === 'Completed' && styles.tabTextActive]}>Completed</Text>
                </TouchableOpacity>
            </View>

            {/* COURSE LIST */}
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                {renderContent()}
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
    scrollContainer: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 40,
    },
    
    // --- Header ---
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
    backButton: {
        width: 30, // Pour maintenir l'espacement
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },

    // --- Tab Bar ---
    tabBar: {
        flexDirection: 'row',
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderColor: '#E0E0E0',
    },
    tabButton: {
        flex: 1,
        paddingVertical: 15,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderColor: 'transparent',
    },
    tabButtonActive: {
        borderColor: '#2196F3',
    },
    tabText: {
        fontSize: 15,
        color: '#777',
        fontWeight: '600',
    },
    tabTextActive: {
        color: '#2196F3',
    },

    // --- Content ---
    contentContainer: {
        marginTop: 10,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#777',
    },
    
    // --- Course Card Base ---
    courseCard: {
        backgroundColor: '#FFF',
        borderRadius: 10,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    courseTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    tagContainer: {
        backgroundColor: '#E3F2FD', 
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 5,
        marginLeft: 10,
    },
    tagText: {
        color: '#2196F3',
        fontSize: 12,
        fontWeight: 'bold',
    },
    mentorText: {
        fontSize: 14,
        color: '#777',
        marginBottom: 15,
    },
    
    // --- Active Course Specifics ---
    progressSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    progressLabel: {
        fontSize: 14,
        color: '#555',
        fontWeight: '600',
    },
    progressValue: {
        fontSize: 14,
        color: '#2196F3',
        fontWeight: 'bold',
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        marginBottom: 15,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#7CB342', 
        borderRadius: 4,
    },
    continueButton: {
        backgroundColor: '#2196F3',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 5,
    },
    continueButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    
    // --- Completed Course Specifics ---
    completionText: {
        fontSize: 14,
        color: '#777',
        marginBottom: 15,
    },
    viewCertificateButton: {
        backgroundColor: '#F0F5FF', 
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 5,
        borderWidth: 1,
        borderColor: '#2196F3',
    },
    viewCertificateButtonText: {
        color: '#2196F3',
        fontSize: 16,
        fontWeight: 'bold',
    },
});