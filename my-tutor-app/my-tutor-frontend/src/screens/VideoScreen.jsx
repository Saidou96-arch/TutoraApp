import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// Données simulées pour les vidéos
const videoCategories = ['Featured', 'Mathematics', 'Coding', 'Design', 'Language', 'History'];
const educationalVideos = [
    { id: 'v1', title: 'Apprendre javascript de A à Z', duration: '10:30', views: '1.2K', mentor: 'Mr CISSE', category: 'Coding', thumbnail: require('../../assets/video_coding.jpg') }, // Image simulée
    { id: 'v2', title: 'Apprendre l\'anglais en 7h', duration: '7:45', views: '5.8K', mentor: 'Mlle Fanta', category: 'Language', thumbnail: require('../../assets/video_english.jpg') }, 
    { id: 'v3', title: 'Apprendre le design graphique', duration: '08:15', views: '900', mentor: 'Mr Guiguemde', category: 'Design', thumbnail: require('../../assets/video_design.webp') },
    { id: 'v4', title: 'Dévenir Mathematicien', duration: '18:00', views: '2.5K', mentor: 'Dr Json Smith', category: 'Math', thumbnail: require('../../assets/video_maths.webp') },
];

// Composant de Carte Vidéo
const VideoCard = ({ video, navigation }) => (
    <TouchableOpacity 
        style={styles.videoCard}
        onPress={() => console.log(`Playing video: ${video.title}`)} // Action de lecture de la vidéo
    >
        <View style={styles.thumbnailContainer}>
            <Image 
                source={video.thumbnail} 
                style={styles.thumbnail} 
                resizeMode="cover" 
            />
            {/* Overlay pour la durée */}
            <View style={styles.durationOverlay}>
                <Text style={styles.durationText}>{video.duration}</Text>
            </View>
        </View>

        <View style={styles.videoDetails}>
            <Text style={styles.videoTitle} numberOfLines={2}>{video.title}</Text>
            
            <View style={styles.videoMeta}>
                <View style={styles.metaItem}>
                    <Feather name="user" size={14} color="#777" />
                    <Text style={styles.metaText}>{video.mentor}</Text>
                </View>
                <View style={styles.metaItem}>
                    <Feather name="eye" size={14} color="#777" />
                    <Text style={styles.metaText}>{video.views} vues</Text>
                </View>
            </View>
        </View>
    </TouchableOpacity>
);

// --- COMPOSANT PRINCIPAL ---

export default function VideoScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const [selectedCategory, setSelectedCategory] = useState('Featured');

    const filteredVideos = educationalVideos.filter(video => 
        selectedCategory === 'Featured' || video.category === selectedCategory
    );

    return (
        <SafeAreaView style={[styles.safeArea, { paddingTop: insets.top }]}>
            
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Feather name="arrow-left" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Video Library</Text>
                <TouchableOpacity onPress={() => console.log('Open Search/Filter')}>
                    <Feather name="search" size={24} color="#333" />
                </TouchableOpacity>
            </View>

            {/* CATEGORIES TABS */}
            <View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
                    {videoCategories.map(category => (
                        <TouchableOpacity 
                            key={category}
                            style={[styles.categoryPill, selectedCategory === category && styles.categoryPillActive]}
                            onPress={() => setSelectedCategory(category)}
                        >
                            <Text style={[styles.categoryText, selectedCategory === category && styles.categoryTextActive]}>{category}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* VIDEO LIST */}
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Text style={styles.sectionTitle}>
                    {selectedCategory} Videos ({filteredVideos.length})
                </Text>
                
                {filteredVideos.length > 0 ? (
                    filteredVideos.map(video => (
                        <VideoCard key={video.id} video={video} navigation={navigation} />
                    ))
                ) : (
                    <Text style={styles.emptyText}>No videos found in this category.</Text>
                )}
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
        paddingBottom: 40,
    },
    
    // --- Header (Réutilisé) ---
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

    // --- Categories (Réutilisé de LibraryScreen) ---
    categoryScroll: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderColor: '#F0F0F0',
    },
    categoryPill: {
        backgroundColor: '#E0E0E0',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 20,
        marginRight: 10,
    },
    categoryPillActive: {
        backgroundColor: '#2196F3',
    },
    categoryText: {
        color: '#555',
        fontWeight: '600',
    },
    categoryTextActive: {
        color: '#FFF',
    },

    // --- Video List ---
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 15,
        marginBottom: 10,
    },
    
    videoCard: {
        backgroundColor: '#FFF',
        borderRadius: 10,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
        overflow: 'hidden', 
    },
    thumbnailContainer: {
        width: '100%',
        height: width * 0.5, 
        position: 'relative',
    },
    thumbnail: {
        width: '100%',
        height: '100%',
    },
    durationOverlay: {
        position: 'absolute',
        bottom: 10,
        right: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    durationText: {
        color: '#FFF',
        fontSize: 13,
        fontWeight: 'bold',
    },
    
    videoDetails: {
        padding: 15,
    },
    videoTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    
    videoMeta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 5,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaText: {
        fontSize: 14,
        color: '#777',
        marginLeft: 5,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#777',
    },
});