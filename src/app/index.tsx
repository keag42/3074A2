import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View style={styles.center}>
      <Text>Home Screen</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'Assignment 2, 3074',
            headerStyle: { backgroundColor: '#6200ee' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
            // Custom left button
            headerLeft: () => (
              <TouchableOpacity onPress={() => alert('Menu pressed')}>
                <Text style={{ color: '#fff', marginRight: 10, marginLeft: 10, }}>Menu</Text>
              </TouchableOpacity>
            ),
            // Custom right button
            headerRight: () => (
              <TouchableOpacity onPress={() => alert('Search pressed')}>
                <Text style={{ color: '#fff', marginRight: 10 }}>Search</Text>
              </TouchableOpacity>
            ),
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
