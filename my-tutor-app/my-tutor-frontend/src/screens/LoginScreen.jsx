import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, ScrollView, SafeAreaView, Alert, ActivityIndicator } from 'react-native';
import { Feather, FontAwesome} from '@expo/vector-icons';
import bookIcon from '../../assets/logo.png';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Merci de renseigner votre email et votre mot de passe.');
      return;
    }
    setIsSubmitting(true);
    try {
      await login(email, password);
      // RootNavigator bascule automatiquement sur AppStack dès que le token est posé.
    } catch (error) {
      Alert.alert('Connexion impossible', "Vérifiez votre email et votre mot de passe.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* Logo/Icône */}
        <Image source={bookIcon} style={styles.logoIcon} />
        <Text style={styles.loginTitle}>Login</Text>

        {/* --- Champs de Saisie --- */}
        <View style={styles.inputContainer}>
          <Feather name="user" size={20} color="#757575" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="lock" size={20} color="#757575" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
            <Feather name={showPassword ? "eye" : "eye-off"} size={20} color="#757575" />
          </TouchableOpacity>
        </View>

        {/* Lien Mot de passe oublié */}
        <TouchableOpacity style={styles.forgotPasswordButton}>
          <Text style={styles.forgotPasswordText}>Forgot password ?</Text>
        </TouchableOpacity>

        {/* Bouton de Connexion */}
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={isSubmitting}>
          {isSubmitting ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.loginButtonText}>LOGIN</Text>
          )}
        </TouchableOpacity>
        
        {/* Séparateur OU */}
        <View style={styles.separatorContainer}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>or</Text>
            <View style={styles.separatorLine} />
        </View>

        {/* Connexion Sociale */}
        <View style={styles.socialButtonsContainer}>
          <TouchableOpacity style={styles.socialButton(styles.googleColor)}>
            <FontAwesome name="google" size={24} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton(styles.linkedinColor)}>
            <FontAwesome name="linkedin" size={24} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton(styles.facebookColor)}>
            <FontAwesome name="facebook" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Lien Inscription */}
        <View style={styles.signUpPrompt}>
          <Text style={styles.signUpPromptText}>Create a new account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.signUpLinkText}> SIGN UP</Text>
          </TouchableOpacity>
        </View>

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
    alignItems: 'center',
    paddingTop: 80,
  },
  logoIcon: {
    width: 60,
    height: 60,
    marginBottom: 20,
    tintColor: '#000', 
  },
  loginTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  
  // --- Inputs ---
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    width: '100%',
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
  },
  eyeIcon: {
    padding: 5,
  },

  // --- Actions ---
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    marginBottom: 30,
  },
  forgotPasswordText: {
    color: '#2196F3',
    fontSize: 14,
  },
  loginButton: {
    width: '100%',
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  
  // --- Séparateur ---
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 30,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  separatorText: {
    color: '#757575',
    marginHorizontal: 10,
    fontSize: 14,
  },

  // --- Social ---
  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '60%',
    marginBottom: 40,
  },
  socialButton: (colorStyle) => ({
    backgroundColor: colorStyle.backgroundColor,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  }),
  googleColor: { backgroundColor: '#DB4437' },
  linkedinColor: { backgroundColor: '#0077B5' },
  facebookColor: { backgroundColor: '#4267B2' },

  // --- Inscription ---
  signUpPrompt: {
    flexDirection: 'row',
  },
  signUpPromptText: {
    fontSize: 16,
    color: '#333',
  },
  signUpLinkText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2196F3',
  },
});