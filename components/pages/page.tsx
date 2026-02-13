import { Text, View, StyleSheet } from 'react-native';
import TextInputValues from '../textInput';

export default function HomePage(){
  <View>
      <Text style={styles.title}>
        Teste de titulo
      </Text>
      <TextInputValues/>       
  </View>  
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  paragraph: {
    margin: 24,
    marginTop: 0,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logo: {
    height: 128,
    width: 128,
  },
  title: {
  fontSize: 22, 
  fontWeight: "700",
  marginBottom: 12, 
  textAlign: "center", 
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  }
});