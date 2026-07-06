import { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
const { width } = Dimensions.get('window');
import { onboardingData } from '../utils/MetaData';

// ---------------------------------------------------------------------------------
// Composant de la Page d'Onboarding
// ---------------------------------------------------------------------------------
const OnboardingPage = ({ item, isLast, onSelectRole }) => (
  <View style={styles.pageContainer}>
    {/* Image Illustration */}
    <Image 
      source={ item.image } 
      style={styles.image} 
      resizeMode="contain" 
    />

    {/* Contenu Texte */}
    <View style={styles.textContainer}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>

      {/* Boutons de sélection du rôle (UNIQUEMENT sur la dernière page) */}
      {isLast && (
        <View style={styles.roleSelection}>
          <Text style={styles.rolePrompt}>Je suis un(e)</Text>
          <View style={styles.roleButtonsContainer}>
            <TouchableOpacity
              style={styles.roleButton(true)}
              onPress={() => onSelectRole('Student')}
            >
              <Text style={styles.roleButtonText(true)}>Étudiant</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.roleButton(false)} 
              onPress={() => onSelectRole('Teacher')}
            >
              <Text style={styles.roleButtonText(false)}>Tuteur</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  </View>
);

// ---------------------------------------------------------------------------------
// Composant Principal de l'Écran d'Onboarding
// ---------------------------------------------------------------------------------
export default function OnboardingScreen({ navigation }) {
  const [currentPage, setCurrentPage] = useState(0);

  const handleNext = () => {
    if (currentPage < onboardingData.length - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      navigation.navigate('Login'); 
    }
  };

  const handleSkip = () => {
    navigation.navigate('Login'); 
  };
  
  const handleSelectRole = (role) => {
    console.log("Rôle sélectionné :", role);
    handleNext();
  };


  const currentItem = onboardingData[currentPage];
  const isLastPage = currentPage === onboardingData.length - 1;

  return (
    <View style={styles.mainContainer}>
      
      {/* En-tête : Flèche de retour et Skip */}
      <View style={styles.header}>
        {currentPage > 0 && (
          <TouchableOpacity onPress={() => setCurrentPage(currentPage - 1)} style={styles.headerButton}>
            <Text style={styles.iconBack}>←</Text> 
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={handleSkip} style={styles.headerButton}>
          <Text style={styles.skipText}>Passer</Text>
        </TouchableOpacity>
      </View>
      
      {/* Contenu de la Page Actuelle */}
      <OnboardingPage 
        item={currentItem} 
        isLast={isLastPage} 
        onSelectRole={handleSelectRole} 
      />
      
      {/* Footer : Bouton Next */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Suivant</Text>
        </TouchableOpacity>
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: -40,
  },
  
  // --- Header ---
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50, 
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  headerButton: {
    padding: 10,
  },
  iconBack: {
    fontSize: 24,
    color: '#333',
  },
  skipText: {
    fontSize: 16,
    color: '#777',
  },
  
  // --- Page Content ---
  pageContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: width - 40, 
    alignSelf: 'center',
  },
  image: {
    width: '100%',
    height: Dimensions.get('window').height * 0.3, 
    marginBottom: 0,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 15,
  },
  
  // --- Role Selection---
  roleSelection: {
    marginTop: 40,
    alignItems: 'center',
  },
  rolePrompt: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
  roleButtonsContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#2196F3',
    borderRadius: 8,
  },
  roleButton: (isActive) => ({
    paddingVertical: 10,
    paddingHorizontal: 30,
    backgroundColor: isActive ? '#2196F3' : '#FFFFFF',
    borderRadius: 7,
    margin: 2, // Pour donner un peu d'espace à la bordure
  }),
  roleButtonText: (isActive) => ({
    color: isActive ? '#FFFFFF' : '#2196F3',
    fontWeight: '600',
    fontSize: 16,
  }),

  // --- Footer ---
  footer: {
    paddingBottom: 100,
  },
  nextButton: {
    width: '100%',
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});