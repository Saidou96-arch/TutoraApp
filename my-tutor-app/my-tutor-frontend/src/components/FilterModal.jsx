import { Modal } from 'react-native'; 
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import Feather from '@expo/vector-icons/Feather';

export const FilterModal = ({ visible, onClose, options, currentValue, onSelect, label }) => {
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <TouchableOpacity 
                style={modalStyles.centeredView} 
                activeOpacity={1} 
                onPress={onClose} // Ferme le modal si on clique à l'extérieur
            >
                <View style={modalStyles.modalView}>
                    <Text style={modalStyles.modalTitle}>Select {label}</Text>
                    
                    {options.map((option, index) => (
                        <TouchableOpacity
                            key={index}
                            style={modalStyles.option}
                            onPress={() => {
                                onSelect(option);
                                onClose();
                            }}
                        >
                            <Text style={modalStyles.optionText}>
                                {option}
                            </Text>
                            {option === currentValue && (
                                <Feather name="check-circle" size={20} color="#2196F3" />
                            )}
                        </TouchableOpacity>
                    ))}
                    
                    <TouchableOpacity style={modalStyles.closeButton} onPress={onClose}>
                        <Text style={modalStyles.closeButtonText}>Close</Text>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        </Modal>
    );
};

// Styles pour le modal
const modalStyles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalView: {
        width: '80%',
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
    option: {
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    optionText: {
        fontSize: 16,
        color: '#555',
    },
    closeButton: {
        marginTop: 20,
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