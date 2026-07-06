import { useState } from 'react';
import { Modal, TouchableOpacity, View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import Feather from '@expo/vector-icons/Feather';

import { countries } from '../utils/countries';

export const CountryPickerModal = ({ visible, onClose, onSelect, currentIso2 }) => {
    const [query, setQuery] = useState('');

    const filtered = countries.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase()) || c.dialCode.includes(query)
    );

    return (
        <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
            <TouchableOpacity style={styles.centeredView} activeOpacity={1} onPress={onClose}>
                <TouchableOpacity style={styles.modalView} activeOpacity={1} onPress={(e) => e.stopPropagation()}>
                    <Text style={styles.modalTitle}>Select country</Text>

                    <View style={styles.searchContainer}>
                        <Feather name="search" size={18} color="#777" />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search country..."
                            value={query}
                            onChangeText={setQuery}
                        />
                    </View>

                    <FlatList
                        data={filtered}
                        keyExtractor={(item) => item.iso2}
                        style={styles.list}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.option}
                                onPress={() => { onSelect(item); onClose(); }}
                            >
                                <Text style={styles.optionText}>{item.flag} {item.name} ({item.dialCode})</Text>
                                {item.iso2 === currentIso2 && (
                                    <Feather name="check-circle" size={20} color="#2196F3" />
                                )}
                            </TouchableOpacity>
                        )}
                        ListEmptyComponent={<Text style={styles.emptyText}>No country found.</Text>}
                    />

                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <Text style={styles.closeButtonText}>Close</Text>
                    </TouchableOpacity>
                </TouchableOpacity>
            </TouchableOpacity>
        </Modal>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalView: {
        width: '85%',
        maxHeight: '70%',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 10,
    },
    searchInput: {
        flex: 1,
        height: 40,
        marginLeft: 8,
        fontSize: 15,
    },
    list: {
        maxHeight: 300,
    },
    option: {
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    optionText: {
        fontSize: 15,
        color: '#555',
        flex: 1,
    },
    emptyText: {
        textAlign: 'center',
        color: '#777',
        paddingVertical: 20,
    },
    closeButton: {
        marginTop: 15,
        backgroundColor: '#F0F0F0',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    closeButtonText: {
        fontSize: 16,
        color: '#333',
        fontWeight: 'bold',
    },
});
