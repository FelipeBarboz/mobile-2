import { Text, View, StyleSheet, Image } from 'react-native';
import HomePage from './components/pages/page';


export default function AssetExample() {
  return (
    <View style={styles.container}>
      <HomePage />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
});
