import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Image, Alert, ActivityIndicator } from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import { CountryPickerModal } from '../components/CountryPickerModal';
import { FilterModal } from '../components/FilterModal';
import { countries } from '../utils/countries';
import { getSubjects } from '../api/api';

// Niveaux d'instruction du système éducatif francophone (LMD).
const EDUCATION_LEVELS = [
  { value: 'BEPC', label: 'BEPC' },
  { value: 'BAC', label: 'BAC' },
  { value: 'LICENCE_1', label: 'Licence 1' },
  { value: 'LICENCE_2', label: 'Licence 2' },
  { value: 'LICENCE_3', label: 'Licence 3' },
  { value: 'MASTER_1', label: 'Master 1' },
  { value: 'MASTER_2', label: 'Master 2' },
  { value: 'DOCTORAT', label: 'Doctorat' },
];

// Importation d'une image de carte factice pour l'étape 2 (Location)
// Assurez-vous que ce chemin est correct :
import mapPlaceholder from '../../assets/mapPlaceholder.png';


export default function SignUpScreen({ navigation }) {
  const { register } = useContext(AuthContext);
  // Nous passons de 3 à 4 étapes pour inclure Location et Details
  const MAX_STEPS = 4;
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // États de l'Étape 1 (Inscription Initiale)
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('student'); // 'student' | 'tutor'
  const [country, setCountry] = useState(countries.find(c => c.iso2 === 'SN'));
  const [isCountryPickerVisible, setIsCountryPickerVisible] = useState(false);

  // États de l'Étape 2 (Location)
  const [location, setLocation] = useState('');

  // États de l'Étape 3 (Détails Personnels)
  const [educationLevel, setEducationLevel] = useState(null); // { value, label }
  const [subjectsList, setSubjectsList] = useState([]); // matières réelles issues du backend
  const [selectedSubject, setSelectedSubject] = useState(null); // { id, name }
  const [format, setFormat] = useState('Online');
  const [additionalInfo, setAdditionalInfo] = useState('');

  // Sélecteur générique (Education Level / Subject)
  const [isPickerVisible, setIsPickerVisible] = useState(false);
  const [pickerLabel, setPickerLabel] = useState('');
  const [pickerOptions, setPickerOptions] = useState([]);
  const [pickerCurrentValue, setPickerCurrentValue] = useState('');
  const [pickerOnSelect, setPickerOnSelect] = useState(() => () => {});

  const openPicker = (label, options, currentValue, onSelect) => {
    setPickerLabel(label);
    setPickerOptions(options);
    setPickerCurrentValue(currentValue);
    setPickerOnSelect(() => onSelect);
    setIsPickerVisible(true);
  };

  // Données factices pour le sélecteur restant (pas encore relié au backend)
  const formats = ['Online', 'In-Person', 'Hybrid'];

  useEffect(() => {
    getSubjects().then((res) => setSubjectsList(res.data)).catch(() => setSubjectsList([]));
  }, []);

  // Recharge la liste à chaque ouverture pour éviter d'afficher une liste figée/obsolète.
  const handleOpenSubjectPicker = async () => {
    let freshSubjects = subjectsList;
    try {
      const res = await getSubjects();
      freshSubjects = res.data;
      setSubjectsList(freshSubjects);
    } catch (error) {
      // On garde la dernière liste connue si le rechargement échoue.
    }
    openPicker(
      'Subject',
      freshSubjects.map(s => s.name),
      selectedSubject?.name || '',
      (name) => setSelectedSubject(freshSubjects.find(s => s.name === name)),
    );
  };

  const handleNext = async () => {
    if (step === 1 && (!fullName || !email || !password)) {
      Alert.alert('Erreur', 'Merci de renseigner votre nom, votre email et votre mot de passe.');
      return;
    }
    if (step < MAX_STEPS) {
      setStep(step + 1);
      return;
    }
    setIsSubmitting(true);
    try {
      await register({
        username: email,
        email,
        first_name: fullName,
        password,
        is_student: role === 'student',
        is_tutor: role === 'tutor',
        country: country?.name || '',
        phone: phone ? `${country?.dialCode || ''}${phone}` : '',
        education_level: educationLevel?.value || '',
        subject_id: selectedSubject?.id || null,
      });
      // RootNavigator bascule automatiquement sur AppStack dès que le token est posé.
    } catch (error) {
      Alert.alert('Inscription impossible', "Cet email est peut-être déjà utilisé, ou le mot de passe est trop court (8 caractères minimum).");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigation.goBack(); // Retour à l'écran précédent (Login)
    }
  };
  
  // Fonction utilitaire pour les Dropdowns (simulés)
  const renderDropdown = (label, value, options, setter) => (
    <View style={styles.fieldGroup} key={label}>
      <Text style={styles.stepTitle}>{label}</Text>
      <TouchableOpacity 
        style={styles.dropdown}
        onPress={() => console.log(`Ouvrir le picker pour ${label}`)} 
      >
        <Text style={styles.dropdownText}>{value}</Text>
        <Feather name="chevron-down" size={20} color="#333" />
      </TouchableOpacity>
    </View>
  );
  
  // --- Rendu du Contenu de l'Étape ---
  const renderStepContent = () => {
    switch (step) {
      case 1: // Écran initial: Email, Phone, Password
        return (
          <View>
            <Text style={styles.stepTitle}>Full name</Text>
            {/* Input Nom complet */}
            <View style={styles.inputContainer}>
              <Feather name="user" size={20} color="#757575" style={styles.inputIcon} />
              <TextInput style={styles.input} placeholder="Enter your full name" value={fullName} onChangeText={setFullName} autoCapitalize="words"/>
            </View>

            <Text style={styles.stepTitle}>Email</Text>
            {/* Input Email */}
            <View style={styles.inputContainer}>
              <Feather name="mail" size={20} color="#757575" style={styles.inputIcon} />
              <TextInput style={styles.input} placeholder="Enter your email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none"/>
            </View>
            
            <Text style={styles.stepTitle}>Phone number</Text>
            {/* Input Téléphone */}
            <View style={styles.inputContainer}>
              <TouchableOpacity style={styles.countrySelector} onPress={() => setIsCountryPickerVisible(true)}>
                <Text style={styles.phonePrefix}>{country?.flag} {country?.dialCode}</Text>
                <Feather name="chevron-down" size={16} color="#757575" />
              </TouchableOpacity>
              <TextInput style={styles.input} placeholder="Enter your phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad"/>
            </View>
            
            <Text style={styles.stepTitle}>Password</Text>
            {/* Input Mot de passe */}
            <View style={styles.inputContainer}>
              <Feather name="lock" size={20} color="#757575" style={styles.inputIcon} />
              <TextInput style={styles.input} placeholder="Enter your password" value={password} onChangeText={setPassword} secureTextEntry={!showPassword}/>
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                <Feather name={showPassword ? "eye" : "eye-off"} size={20} color="#757575" />
              </TouchableOpacity>
            </View>

            <Text style={styles.stepTitle}>I am a...</Text>
            <View style={styles.roleContainer}>
              <TouchableOpacity
                style={[styles.roleButton, role === 'student' && styles.roleButtonActive]}
                onPress={() => setRole('student')}
              >
                <Text style={[styles.roleButtonText, role === 'student' && styles.roleButtonTextActive]}>Student</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.roleButton, role === 'tutor' && styles.roleButtonActive]}
                onPress={() => setRole('tutor')}
              >
                <Text style={[styles.roleButtonText, role === 'tutor' && styles.roleButtonTextActive]}>Tutor</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      case 2:
        return (
          <View>
            <Text style={styles.locationTitle}>Select Location</Text>
            
            <Text style={styles.stepTitle}>Location</Text>
            {/* Input Location */}
            <View style={styles.inputContainer}>
              <MaterialIcons name="send" size={20} color="#757575" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your location"
                value={location}
                onChangeText={setLocation}
              />
            </View>

            {/* Placeholder de la Carte  */}
            <View style={styles.mapContainer}>
              <Image 
                source={mapPlaceholder} 
                style={styles.mapImage}
                resizeMode="cover"
              />
            </View>
          </View>
        );

      case 3:
        return (
          <View>
            <Text style={styles.locationTitle}>Select personal details</Text>

            {/* Dropdown: Education Level (niveaux réels du système francophone) */}
            <View style={styles.fieldGroup}>
              <Text style={styles.stepTitle}>Education Level</Text>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => openPicker(
                  'Education Level',
                  EDUCATION_LEVELS.map(l => l.label),
                  educationLevel?.label || '',
                  (label) => setEducationLevel(EDUCATION_LEVELS.find(l => l.label === label)),
                )}
              >
                <Text style={styles.dropdownText}>{educationLevel?.label || 'Select your level'}</Text>
                <Feather name="chevron-down" size={20} color="#333" />
              </TouchableOpacity>
            </View>

            {/* Dropdown: Subject of Interest (matières réelles du backend) */}
            <View style={styles.fieldGroup}>
              <Text style={styles.stepTitle}>Subject of Interest</Text>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={handleOpenSubjectPicker}
              >
                <Text style={styles.dropdownText}>{selectedSubject?.name || 'Select a subject'}</Text>
                <Feather name="chevron-down" size={20} color="#333" />
              </TouchableOpacity>
            </View>

            {/* Dropdown: Tutor Format */}
            {renderDropdown("Tutor Format", format, formats, setFormat)}
            
            {/* Champ d'Information Additionnelle */}
            <View style={styles.fieldGroup}>
              <Text style={styles.stepTitle}>Additional Information (optional)</Text>
              <TextInput
                style={styles.textArea}
                placeholder="Type your information"
                value={additionalInfo}
                onChangeText={setAdditionalInfo}
                multiline
                numberOfLines={4}
              />
            </View>
          </View>
        );
      
      case 4: 
        return (
          <View>
            <Text style={styles.stepTitle}>Félicitations !</Text>
            <Text style={styles.placeholderText}>Vos informations sont complètes. Appuyez sur FINISH pour terminer l'inscription.</Text>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <CountryPickerModal
        visible={isCountryPickerVisible}
        onClose={() => setIsCountryPickerVisible(false)}
        onSelect={setCountry}
        currentIso2={country?.iso2}
      />
      <FilterModal
        visible={isPickerVisible}
        onClose={() => setIsPickerVisible(false)}
        options={pickerOptions}
        currentValue={pickerCurrentValue}
        label={pickerLabel}
        onSelect={pickerOnSelect}
      />
      <ScrollView contentContainerStyle={styles.container}>

        {/* --- En-tête de l'Écran --- */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color="#333" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.signUpTitle}>{step === 1 ? 'Sign up' : step === 2 ? 'Select Location' : 'Select personal details'}</Text>
        
        {/* --- Indicateur de Progression --- */}
        <View style={styles.progressBarContainer}>
          {/* Le progrès est basé sur les MAX_STEPS */}
          {[1, 2, 3, 4].map((num) => ( 
            <React.Fragment key={num}>
              <View style={styles.stepIndicator(num, step)}>
                <Text style={styles.stepText(num, step)}>{num}</Text>
              </View>
              {num < MAX_STEPS && <View style={styles.stepSeparator(num, step)} />}
            </React.Fragment>
          ))}
        </View>

        {/* --- Contenu de l'Étape Actuelle --- */}
        <View style={styles.contentContainer}>
          {renderStepContent()}
        </View>
        
        {/* Bouton de Validation/Passage à l'étape Suivante */}
        <TouchableOpacity style={styles.signUpButton} onPress={handleNext} disabled={isSubmitting}>
          {isSubmitting ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.signUpButtonText}>{step === MAX_STEPS ? 'FINISH' : step === 2 ? 'SELECT YOUR LOCATION' : 'CONFIRM'}</Text>
          )}
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  container: {
    padding: 30,
    alignItems: 'flex-start', 
    paddingBottom: 60,
  },
  
  // --- Header ---
  header: {
    width: '100%',
    marginBottom: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  backText: {
    marginLeft: 5,
    fontSize: 16,
    color: '#333',
  },
  signUpTitle: { // Utilisé pour le titre général de l'écran
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  // --- Progress Bar ---
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '85%', 
    alignSelf: 'center',
    marginBottom: 40,
  },
  stepIndicator: (num, current) => ({
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: num <= current ? '#2196F3' : '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  }),
  stepText: (num, current) => ({
    color: num <= current ? '#FFF' : '#757575',
    fontWeight: 'bold',
  }),
  stepSeparator: (num, current) => ({
    flex: 1,
    height: 2,
    backgroundColor: num < current ? '#2196F3' : '#E0E0E0',
    marginHorizontal: 5,
  }),

  // --- Content & Inputs ---
  contentContainer: {
    width: '100%',
    marginBottom: 40,
  },
  stepTitle: { 
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  locationTitle: { 
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    alignSelf: 'flex-start',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    width: '100%',
    marginBottom: 20,
    paddingHorizontal: 15,
    height: 50,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: '#E0E0E0',
  },
  phonePrefix: {
    fontSize: 16,
    color: '#333',
    marginRight: 5,
  },
  eyeIcon: {
    padding: 5,
  },
  roleContainer: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 10,
  },
  roleButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 10,
  },
  roleButtonActive: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  roleButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  roleButtonTextActive: {
    color: '#FFF',
  },
  placeholderText: {
    marginTop: 20,
    color: '#555',
    fontStyle: 'italic',
  },
  
  // --- Map Styles (Étape 2) ---
  mapContainer: {
    width: '100%',
    height: 200, 
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },

  // --- Dropdown/TextArea Styles (Étape 3) ---
  fieldGroup: {
    width: '100%',
    marginBottom: 20,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    width: '100%',
    height: 50,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    width: '100%',
    minHeight: 100,
    padding: 15,
    fontSize: 16,
    textAlignVertical: 'top',
  },

  // --- Footer Button ---
  signUpButton: {
    width: '100%',
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  signUpButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});