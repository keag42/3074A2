import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';
import { TextInput } from 'react-native';


const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
    const [hoursWorked, setHoursWorked] = useState('');
    const [hourlyRate, setHourlyRate] = useState('');
    const [taxRate, setTaxRate] = useState('');
    let pay = 0
    let overtimePay =0
    let totalPay = 0
    let tax = 0

    let hoursWorkedNum = Number(hoursWorked)
    let hourlyRateNum = Number(hourlyRate)
    let taxRateNum = Number(taxRate)

    if (hoursWorkedNum <= 40) {
        pay = hoursWorkedNum * hourlyRateNum
    }
    else{
        pay = 40*hourlyRateNum
        overtimePay = (hoursWorkedNum-40)*hourlyRateNum*1.5
    }
    totalPay = pay+overtimePay
    tax = pay*taxRateNum

  return (
    <View style={styles.center}>
      <Text>Number of hours Worked</Text>
        <TextInput
            value={hoursWorked}
            onChangeText={setHoursWorked}
            placeholder="enter hours worked"
            style={{ borderWidth: 1, padding: 8 }}
        />
      <Text>Hourly Rate</Text>
        <TextInput
              value={hourlyRate}
              onChangeText={setHourlyRate}
              placeholder="enter hourly rate"
              style={{ borderWidth: 1, padding: 8 }}
          />
      <Text>Tax Rate</Text>
        <TextInput
            value={taxRate}
            onChangeText={setTaxRate}
            placeholder="enter tax rate as decimal"
            style={{ borderWidth: 1, padding: 8 }}
        />


        <Text>Pay: ${pay}</Text>
        <Text>Overtime Pay: ${overtimePay}</Text>
        <Text>Total Pay: ${totalPay}</Text>
        <Text>Tax: ${tax}</Text>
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
