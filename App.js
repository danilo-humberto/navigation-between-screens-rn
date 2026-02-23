import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native';
import Login from './Login';
import ListContact from './ListContact';
import { Ionicons } from '@expo/vector-icons';
import RegisterUser from './RegisterUser';
import RegisterContact from './RegisterContact';
import UpdateContact from './UpdateContact';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Login'>
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="List"
          component={ListContact}
          options={({ navigation }) => ({
            headerRight: () => (
              <Ionicons
                name='add'
                size={24}
                color='black'
                style={{ marginRight: 16 }}
                onPress={() => navigation.navigate('RegisterContact')}
              />
            ),
            headerLeft: null
          })}
        />
        <Stack.Screen
          name="RegisterUser"
          component={RegisterUser}
        />
        <Stack.Screen
          name="RegisterContact"
          component={RegisterContact}
        />
        <Stack.Screen
          name="UpdateContact"
          component={UpdateContact}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
