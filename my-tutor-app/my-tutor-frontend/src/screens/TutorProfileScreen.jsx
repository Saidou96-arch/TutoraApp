import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image, ActivityIndicator, Alert } from 'react-native';
import { Feather, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getTutorDetails, getReviews } from '../api/api';

const fallbackAvatar = require('../../assets/profile.avif');

// --- COMPOSANT PRINCIPAL ---

export default function TeacherProfileScreen({ navigation, route }) {
    const insets = useSafeAreaInsets();
    const { tutorId } = route.params;

    const [tutor, setTutor] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const loadTutor = async () => {
            try {
                const [tutorRes, reviewsRes] = await Promise.all([
                    getTutorDetails(tutorId),
                    getReviews(tutorId),
                ]);
                if (isMounted) {
                    setTutor(tutorRes.data);
                    setReviews(reviewsRes.data);
                }
            } catch (error) {
                Alert.alert('Erreur', "Impossible de charger ce profil de tuteur.");
                navigation.goBack();
            } finally {
                if (isMounted) setLoading(false);
            }
        };
        loadTutor();
        return () => { isMounted = false; };
    }, [tutorId]);

    const goToDemo = () => {
        navigation.navigate('RequestDemo', {
            tutorId: tutor.id,
        });
    };

    if (loading || !tutor) {
        return (
            <SafeAreaView style={[styles.safeArea, styles.centered]}>
                <ActivityIndicator size="large" color="#2196F3" />
            </SafeAreaView>
        );
    }

    const teacherImage = tutor.profile_picture ? { uri: tutor.profile_picture } : fallbackAvatar;
    const subjectsLabel = tutor.subjects.length ? tutor.subjects.map(s => s.name).join(', ') : 'Aucune matière renseignée';

    return (
        <SafeAreaView style={[styles.safeArea, { paddingTop: insets.top }]}>
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Feather name="arrow-left" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Teacher profile</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContainer}>

                {/* IMAGE DE PROFIL EN HAUT */}
                <View style={styles.imageContainer}>
                    <Image
                        source={teacherImage}
                        style={styles.profileImage}
                        resizeMode="cover"
                    />
                </View>

                {/* INFOS CLÉS ET PRIX */}
                <View style={styles.infoContainer}>
                    <View style={styles.infoRow}>
                        <MaterialIcons name="work" size={20} color="#777" style={styles.infoIcon} />
                        <Text style={styles.infoText}>{tutor.user.username}</Text>
                        <View style={styles.ratingContainer}>
                            <Text style={styles.ratingText}>{tutor.rating}</Text>
                            <FontAwesome name="star" size={12} color="#FFC300" style={{ marginLeft: 3 }}/>
                        </View>
                    </View>

                    <View style={styles.infoRow}>
                        <Feather name="book-open" size={20} color="#777" style={styles.infoIcon} />
                        <Text style={styles.infoText}>{subjectsLabel}</Text>
                        {tutor.hourly_rate && (
                            <Text style={styles.priceText}>Hourly <Text style={styles.priceValue}>{tutor.hourly_rate}€/h</Text></Text>
                        )}
                    </View>
                </View>

                {/* ABOUT TEACHER */}
                <Text style={styles.sectionTitle}>About teacher</Text>
                <Text style={styles.bioText}>{tutor.bio || 'Ce tuteur n\'a pas encore renseigné de biographie.'}</Text>

                {/* COMMENTS */}
                <Text style={styles.sectionTitle}>Comments</Text>
                {reviews.length === 0 && (
                    <Text style={styles.bioText}>Aucun avis pour le moment.</Text>
                )}
                {reviews.map((review) => (
                    <View key={review.id} style={styles.commentContainer}>
                        <Image source={fallbackAvatar} style={styles.commentImage} />
                        <View style={styles.commentDetails}>
                            <Text style={styles.commentUser}>{review.student.username} · {'⭐'.repeat(review.rating)}</Text>
                            <Text style={styles.commentText}>{review.comment}</Text>
                        </View>
                        <Feather name="message-square" size={20} color="#777" />
                    </View>
                ))}

            </ScrollView>

            {/* FOOTER BUTTONS */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + 10 }]}>
                <TouchableOpacity style={styles.demoButton} onPress={goToDemo}>
                    <Text style={styles.demoButtonText}>Request Demo</Text>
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
    centered: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },

    // --- Header ---
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: '#FFFFFF',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },

    // --- Profile Image ---
    imageContainer: {
        width: '100%',
        height: 200,
        overflow: 'hidden',
        borderBottomLeftRadius: 50,
        borderBottomRightRadius: 50,
        marginBottom: 20,
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },

    // --- Info Keys ---
    infoContainer: {
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    infoIcon: {
        marginRight: 10,
    },
    infoText: {
        fontSize: 15,
        color: '#333',
        flex: 1,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0F0F0',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 5,
    },
    ratingText: {
        fontSize: 14,
        color: '#333',
        fontWeight: 'bold',
    },
    priceText: {
        fontSize: 14,
        color: '#777',
    },
    priceValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2196F3',
    },

    // --- Details Sections ---
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 15,
        marginBottom: 10,
    },
    bioText: {
        fontSize: 15,
        color: '#555',
        lineHeight: 22,
        marginBottom: 10,
    },

    // --- Comments ---
    commentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#FFF',
        borderRadius: 10,
        marginBottom: 10,
    },
    commentImage: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 10,
    },
    commentDetails: {
        flex: 1,
    },
    commentUser: {
        fontWeight: 'bold',
        color: '#333',
    },
    commentText: {
        color: '#555',
    },

    // --- Footer Buttons ---
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 10,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderColor: '#E0E0E0',
    },
    demoButton: {
        flex: 1,
        backgroundColor: '#2196F3',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    demoButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
