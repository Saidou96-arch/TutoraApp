import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image, FlatList } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { conversations } from '../utils/MetaData';

const ChatItem = ({ item }) => (
    <TouchableOpacity style={styles.chatCard}>
        <Image source={item.image} style={styles.chatImage} />
        <View style={styles.chatDetails}>
            <Text style={styles.chatName}>{item.name}</Text>
            <Text style={styles.lastMessage} numberOfLines={1}>{item.lastMessage}</Text>
        </View>
        <View style={styles.chatMeta}>
            <Text style={styles.chatTime}>{item.time}</Text>
            {item.unread > 0 && (
                <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unread}</Text>
                </View>
            )}
        </View>
    </TouchableOpacity>
);

export default function ChatScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Chat</Text>
                <TouchableOpacity style={styles.headerIcon}>
                    <Feather name="search" size={24} color="#333" />
                </TouchableOpacity>
            </View>
            
            <FlatList
                data={conversations}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <ChatItem item={item} />}
                contentContainerStyle={styles.listContainer}
            />
        </SafeAreaView>
    );
}

// --- STYLES COMMUNS ET SPÉCIFIQUES ---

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
    profileScrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    
    // --- Header ---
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
    headerIcon: {
        width: 24, 
        alignItems: 'flex-end',
    },
    
    // --- Sections Titles ---
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#555',
        marginTop: 20,
        marginBottom: 10,
    },
    
    chatCard: {
        ...cardBase,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
    },
    chatImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 15,
    },
    chatDetails: {
        flex: 1,
        justifyContent: 'center',
    },
    chatName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    lastMessage: {
        fontSize: 14,
        color: '#777',
        marginTop: 2,
    },
    chatMeta: {
        alignItems: 'flex-end',
    },
    chatTime: {
        fontSize: 12,
        color: '#999',
        marginBottom: 5,
    },
    unreadBadge: {
        backgroundColor: '#2196F3',
        borderRadius: 10,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    unreadText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
});