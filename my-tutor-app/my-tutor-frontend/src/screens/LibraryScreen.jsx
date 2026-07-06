import React, { useCallback, useContext, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput, Linking, ActivityIndicator, Modal, Alert } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';

import { getResources, createResource, getSubjects } from '../api/api';
import { AuthContext } from '../context/AuthContext';

// Composant de Carte de Ressource
const MaterialCard = ({ resource }) => (
    <View style={styles.materialCard}>
        <View style={styles.cardLeft}>
            <Ionicons name="document-text-outline" size={36} color="#2196F3" />
        </View>
        <View style={styles.cardRight}>
            <Text style={styles.materialTitle} numberOfLines={2}>{resource.title}</Text>

            <View style={styles.infoRow}>
                <Ionicons name="folder-outline" size={14} color="#777" />
                <Text style={styles.infoText}>{resource.subject_detail?.name || 'N/A'}</Text>
            </View>

            <Text style={styles.descriptionText} numberOfLines={2}>{resource.description}</Text>

            <View style={styles.footerRow}>
                <TouchableOpacity style={styles.downloadButton} onPress={() => Linking.openURL(resource.file_url)}>
                    <Feather name="external-link" size={16} color="#2196F3" />
                    <Text style={styles.downloadButtonText}>Ouvrir</Text>
                </TouchableOpacity>
            </View>
        </View>
    </View>
);

// Formulaire d'ajout (tuteurs uniquement)
const AddResourceModal = ({ visible, onClose, onCreated }) => {
    const [subjects, setSubjects] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [fileUrl, setFileUrl] = useState('');
    const [subjectId, setSubjectId] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useFocusEffect(useCallback(() => {
        if (visible) {
            getSubjects().then((res) => {
                setSubjects(res.data);
                if (res.data.length && !subjectId) setSubjectId(res.data[0].id);
            }).catch(() => setSubjects([]));
        }
    }, [visible]));

    const handleSubmit = async () => {
        if (!title || !fileUrl || !subjectId) {
            Alert.alert('Erreur', 'Merci de renseigner au moins le titre, le lien et la matière.');
            return;
        }
        setIsSubmitting(true);
        try {
            await createResource({ title, description, file_url: fileUrl, subject: subjectId });
            setTitle(''); setDescription(''); setFileUrl('');
            onCreated();
            onClose();
        } catch (error) {
            Alert.alert('Erreur', "Impossible d'ajouter cette ressource.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
            <View style={styles.modalOverlay}>
                <View style={styles.modalCard}>
                    <Text style={styles.modalTitle}>Ajouter une ressource</Text>
                    <TextInput style={styles.modalInput} placeholder="Titre" value={title} onChangeText={setTitle} />
                    <TextInput style={styles.modalInput} placeholder="Description" value={description} onChangeText={setDescription} multiline />
                    <TextInput style={styles.modalInput} placeholder="Lien (URL)" value={fileUrl} onChangeText={setFileUrl} autoCapitalize="none" />
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 15 }}>
                        {subjects.map((s) => (
                            <TouchableOpacity
                                key={s.id}
                                style={[styles.categoryPill, subjectId === s.id && styles.categoryPillActive]}
                                onPress={() => setSubjectId(s.id)}
                            >
                                <Text style={[styles.categoryText, subjectId === s.id && styles.categoryTextActive]}>{s.name}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                    <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting ? <ActivityIndicator color="#FFF" /> : <Text style={styles.submitButtonText}>Ajouter</Text>}
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.modalCloseButton} onPress={onClose}>
                        <Text style={styles.modalCloseButtonText}>Annuler</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

// --- COMPOSANT PRINCIPAL ---

export default function LibraryScreen({ navigation }) {
    const insets = useSafeAreaInsets();
    const { user } = useContext(AuthContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAddVisible, setIsAddVisible] = useState(false);

    const loadResources = useCallback(async () => {
        setLoading(true);
        try {
            const response = await getResources();
            setResources(response.data);
        } catch (error) {
            setResources([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useFocusEffect(useCallback(() => { loadResources(); }, [loadResources]));

    const categories = ['All', ...new Set(resources.map(r => r.subject_detail?.name).filter(Boolean))];

    const filteredMaterials = resources.filter(resource => {
        const matchesCategory = selectedCategory === 'All' || resource.subject_detail?.name === selectedCategory;
        const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <SafeAreaView style={[styles.safeArea, { paddingTop: insets.top }]}>

            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Feather name="arrow-left" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Study Materials</Text>
                {user?.is_tutor ? (
                    <TouchableOpacity onPress={() => setIsAddVisible(true)}>
                        <Feather name="plus-circle" size={24} color="#333" />
                    </TouchableOpacity>
                ) : <View style={{ width: 24 }} />}
            </View>

            {/* SEARCH BAR */}
            <View style={styles.searchContainer}>
                <Feather name="search" size={20} color="#777" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search for books, documents or notes..."
                    value={searchTerm}
                    onChangeText={setSearchTerm}
                />
            </View>

            {/* CATEGORIES TABS */}
            <View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
                    {categories.map(category => (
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

            {/* MATERIAL LIST */}
            {loading ? (
                <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 40 }} />
            ) : (
                <ScrollView contentContainerStyle={styles.scrollContainer}>
                    <Text style={styles.sectionTitle}>{selectedCategory} Materials ({filteredMaterials.length})</Text>

                    {filteredMaterials.length > 0 ? (
                        filteredMaterials.map(resource => (
                            <MaterialCard key={resource.id} resource={resource} />
                        ))
                    ) : (
                        <Text style={styles.emptyText}>No materials found for this category or search term.</Text>
                    )}
                </ScrollView>
            )}

            <AddResourceModal visible={isAddVisible} onClose={() => setIsAddVisible(false)} onCreated={loadResources} />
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
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },

    // --- Search ---
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 8,
        marginHorizontal: 20,
        marginVertical: 10,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    searchInput: {
        flex: 1,
        height: 45,
        marginLeft: 10,
        fontSize: 15,
        color: '#333',
    },

    // --- Categories ---
    categoryScroll: {
        paddingHorizontal: 20,
        paddingVertical: 10,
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

    // --- Material List ---
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 15,
        marginBottom: 10,
    },

    materialCard: {
        flexDirection: 'row',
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
    cardLeft: {
        width: 60,
        marginRight: 15,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F0F5FF',
        borderRadius: 8,
    },
    cardRight: {
        flex: 1,
        justifyContent: 'space-between',
    },
    materialTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 3,
    },
    infoText: {
        fontSize: 13,
        color: '#777',
        marginLeft: 5,
    },
    descriptionText: {
        fontSize: 13,
        color: '#555',
        marginTop: 3,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginTop: 10,
    },
    downloadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#2196F3',
    },
    downloadButtonText: {
        color: '#2196F3',
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 5,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#777',
    },

    // --- Add Resource Modal ---
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalCard: {
        width: '85%',
        backgroundColor: '#FFF',
        borderRadius: 10,
        padding: 20,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
    },
    modalInput: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 12,
        fontSize: 15,
    },
    submitButton: {
        backgroundColor: '#2196F3',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 5,
    },
    submitButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    modalCloseButton: {
        padding: 12,
        alignItems: 'center',
        marginTop: 5,
    },
    modalCloseButtonText: {
        color: '#777',
        fontWeight: 'bold',
    },
});
