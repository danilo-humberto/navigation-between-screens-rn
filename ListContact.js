import { EvilIcons } from '@expo/vector-icons';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

const contacts = [
  {
    id: 1,
    nome: 'Marcos Andrade',
    email: 'marcos@gmail.com',
    numero: 81988553424
  },
  {
    id: 2,
    nome: 'Patrícia Tavares',
    email: 'patricia@gmail.com',
    numero: 81998765332
  },
  {
    id: 3,
    nome: 'Rodrigo Antunes',
    email: 'rodrigo@gmail.com',
    numero: 81987765525
  }
]

export default function ListContact({navigation}) {
  return (
    <FlatList
        data={contacts}
        renderItem={({item}) => (
          <Pressable style={styles.div} onPress={() => navigation.navigate('UpdateContact', {username: item.nome, email: item.email, telefone: item.numero})}>
            <EvilIcons 
              name='user'
              size={50}
            />
            <View>
              <Text>{item.nome}</Text>
              <Text>{item.numero}</Text>
            </View>
          </Pressable>
        )}
        keyExtractor={item => item.id}
        style={styles.container}
      />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: '1rem',
  },
  div: {
    flexDirection: 'row',
    gap: '5px',
    padding: '10px',
    alignItems: 'center',
    borderWidth: '1px',
    marginBottom: '5px',
    borderRadius: '10px'
  }
});
