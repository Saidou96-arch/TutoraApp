import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setAuthToken, login as apiLogin, register as apiRegister } from '../api/api';
import SplashScreen from '../screens/SplashScreen';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const [token, storedUser] = await Promise.all([
          AsyncStorage.getItem('userToken'),
          AsyncStorage.getItem('user'),
        ]);
        if (token) {
          setAuthToken(token);
          setUserToken(token);
          setUser(storedUser ? JSON.parse(storedUser) : null);
        }
      } catch (e) {
        // Restoring session failed
      }
      setIsLoading(false);
    };

    bootstrapAsync();
  }, []);

  const persistSession = async (token, sessionUser) => {
    setUserToken(token);
    setUser(sessionUser);
    setAuthToken(token);
    await AsyncStorage.multiSet([
      ['userToken', token],
      ['user', JSON.stringify(sessionUser)],
    ]);
  };

  const authContext = {
    userToken,
    user,
    login: async (username, password) => {
      const response = await apiLogin(username, password);
      const { token, user: sessionUser } = response.data;
      await persistSession(token, sessionUser);
    },
    register: async (userData) => {
      const response = await apiRegister(userData);
      const { token, user: sessionUser } = response.data;
      await persistSession(token, sessionUser);
    },
    logout: async () => {
      setUserToken(null);
      setUser(null);
      setAuthToken(null);
      await AsyncStorage.multiRemove(['userToken', 'user']);
    },
  };

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <AuthContext.Provider value={authContext}>
      {children}
    </AuthContext.Provider>
  );
};
