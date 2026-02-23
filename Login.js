import { EvilIcons } from '@expo/vector-icons';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Login({ navigation }) {
  return (
    <View style={styles.container}>
      <EvilIcons 
        name='user'
        size={120}
        color="#4A90E2"
      />

      <View style={styles.inputContainer}>
        <Text style={styles.label}>E-mail</Text>
        <TextInput 
          keyboardType='email-address'
          style={styles.input}
          placeholder="Digite seu e-mail"
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Senha</Text>
        <TextInput 
          keyboardType='visible-password'
          secureTextEntry
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.divButton}>
        <View style={styles.buttonSpacing}>
          <Button
            title='Login'
            onPress={() => navigation.navigate('List')}
            color="#4A90E2"
          />
        </View>

        <View style={styles.buttonSpacing}>
          <Button
            title='Cadastre-se'
            color='#E74C3C'
            onPress={() => navigation.navigate('RegisterUser')}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    height: 50,
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#DDD',
    fontSize: 16,
  },
  divButton: {
    width: '100%',
    marginTop: 10,
  },
  buttonSpacing: {
    marginBottom: 10,
  },
});