import { View, Text, Button, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';

const DetailScreen = () => {
  const options = useRoute<any>();
  const navigation = useNavigation<any>();

  const { name, body } = options.params ?? {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.body}>{body}</Text>

      <Button title="Geri" onPress={() => navigation.goBack()} />
      <View style={{ height: 10 }} />
      <Button
        title="Ana səhifəyə qayıt"
        onPress={() => navigation.navigate('Home')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  body: { fontSize: 14, color: '#444', marginBottom: 20 },
});

export default DetailScreen;