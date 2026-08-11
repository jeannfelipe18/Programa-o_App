import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      {/* Primeira linha */}
      <View style={styles.linha}>

        <View style={[styles.quadrado, styles.vermelho]}>
          <Text style={styles.texto}>Pessoa</Text>
        </View>

        <View style={[styles.quadrado, styles.laranja]}>
          <Text style={styles.texto}>Mapa</Text>
        </View>

      </View>

      {/* Segunda linha */}
      <View style={styles.linha}>

        <View style={[styles.quadrado, styles.verde]}>
          <Text style={styles.texto}>Coração</Text>
        </View>

        <View style={[styles.quadrado, styles.amarelo]}>
          <Text style={styles.texto}>Mundo</Text>
        </View>

      </View>

      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  linha: {
    flex: 1,
    flexDirection: 'row',
  },

  quadrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  vermelho: {
    backgroundColor: '#f3030',
  },

  laranja: {
    backgroundColor: '#ff8525',
  },

  verde: {
    backgroundColor: '#00c65a',
  },

  amarelo: {
    backgroundColor: '#ffc533',
  },

  texto: {
    fontSize: 14,
    color: '#000',
  },

});
