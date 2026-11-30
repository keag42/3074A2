import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';
import { TextInput } from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
    Home: undefined;
    About: undefined;
};



const Stack = createNativeStackNavigator<RootStackParamList>();
type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

function HomeScreen({ navigation } :HomeScreenProps) {
    const [hoursWorked, setHoursWorked] = useState('');
    const [hourlyRate, setHourlyRate] = useState('');
    const [taxRate, setTaxRate] = useState('');
    let pay = 0
    let overtimePay =0
    let totalPay = 0
    let tax = 0

    const handleHoursChange = (text: string) => {


        if (text !== '' && Number.isNaN(Number(text))) {
            alert('Must be numbers');
            return;
        }
        setHoursWorked(text);
    };
    const handleHourlyRateChange = (text: string) => {

        if (text !== '' && Number.isNaN(Number(text))) {
            alert('Must be numbers');
            return;
        }
        setHourlyRate(text);
    };
    const handleTaxRateChange = (text: string) => {
        if (text !== '' && Number.isNaN(Number(text))) {
            alert('Must be numbers');
            return;
        }
        setTaxRate(text);
    };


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
            onChangeText={handleHoursChange}
            placeholder="enter hours worked"
            style={{ borderWidth: 1, padding: 8 }}
        />
      <Text>Hourly Rate</Text>
        <TextInput
              value={hourlyRate}
              onChangeText={handleHourlyRateChange}
              placeholder="enter hourly rate"
              style={{ borderWidth: 1, padding: 8 }}
          />
      <Text>Tax Rate</Text>
        <TextInput
            value={taxRate}
            onChangeText={handleTaxRateChange}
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

function AboutScreen({ navigation }) {

    return (
        <View style={styles.center}>
            <Text>Student : 101543441</Text>
            <Text>Name: Keagan Cameron</Text>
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
          options={({ navigation }) => ({
              title: 'Assignment 2, 3074',
              headerStyle: { backgroundColor: '#6200ee' },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: 'bold' },
              headerRight: () => (
                  <TouchableOpacity onPress={() => navigation.navigate('About')}>
                      <Text style={{ color: '#fff', marginRight: 10 }}>About</Text>
                  </TouchableOpacity>
              ),
          })}
        />

          <Stack.Screen
              name="About"
              component={AboutScreen}
              options={{ title: 'About' }}
          />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
