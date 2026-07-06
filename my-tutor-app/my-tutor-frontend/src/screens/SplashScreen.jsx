import { View, Text, Image, StyleSheet, StatusBar } from 'react-native';

import bookIcon from '../../assets/logo.png'; 

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#215ae5" /> 
      
      
      <Image source={bookIcon} style={styles.icon} />
      
      <Text style={styles.logoText}>TutorApp</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#215ae5', 
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  icon: {
    width: 100, 
    height: 100, 
    marginBottom: 20, 
    tintColor: '#FFFFFF', 
  },
  logoText: {
    fontSize: 40, 
    fontWeight: 'bold', 
    color: '#FFFFFF', 
  },
});

export default SplashScreen;