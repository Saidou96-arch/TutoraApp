import { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppNavigator from './AppNavigator';   // Contient MainTabs, qui contient 'Accueil'
import AuthNavigator from './AuthNavigator'; // Contient 'Login', 'SignUp'
import { AuthContext } from '../context/AuthContext';

const RootStack = createNativeStackNavigator();

export default function RootNavigator() {
    const { userToken } = useContext(AuthContext);

    return (
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
            {userToken ? (
                <RootStack.Screen name="AppStack" component={AppNavigator} />
            ) : (
                <RootStack.Screen name="AuthFlow" component={AuthNavigator} />
            )}
        </RootStack.Navigator>
    );
}
