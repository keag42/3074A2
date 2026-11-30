import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem, type DrawerContentComponentProps, type DrawerScreenProps } from '@react-navigation/drawer';

type RootDrawerParamList = {
  Home: undefined;
  About: undefined;
};

const Drawer = createDrawerNavigator<RootDrawerParamList>();
type HomeScreenProps = DrawerScreenProps<RootDrawerParamList, 'Home'>;

function HomeScreen({ navigation }: HomeScreenProps) {
  const [hoursWorked, setHoursWorked] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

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

  const hoursWorkedNum = Number(hoursWorked);
  const hourlyRateNum = Number(hourlyRate);
  const taxRateNum = Number(taxRate);

  let pay = 0;
  let overtimePay = 0;
  if (hoursWorkedNum <= 40) {
    pay = hoursWorkedNum * hourlyRateNum;
  } else {
    pay = 40 * hourlyRateNum;
    overtimePay = (hoursWorkedNum - 40) * hourlyRateNum * 1.5;
  }
  const totalPay = pay + overtimePay;
  const tax = pay * taxRateNum;

  return (
    <View style={styles.center}>
      <Text>Number of hours worked</Text>
        <TextInput
            value={hoursWorked}
            onChangeText={handleHoursChange}
            placeholder="Enter hours worked"
            style={styles.input}
        />

      <Text>Hourly rate</Text>
        <TextInput
            value={hourlyRate}
            onChangeText={handleHourlyRateChange}
            placeholder="Enter hourly rate"
            style={styles.input}
        />

      <Text>Tax rate</Text>
        <TextInput
            value={taxRate}
            onChangeText={handleTaxRateChange}
            placeholder="Enter tax rate as decimal"
            style={styles.input}
        />

      <Text>Pay: ${pay}</Text>
      <Text>Overtime Pay: ${overtimePay}</Text>
      <Text>Total Pay: ${totalPay}</Text>
      <Text>Tax: ${tax}</Text>

      <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.button}>
        <Text style={styles.buttonText}>Open menu</Text>
      </TouchableOpacity>
    </View>
  );
}

function AboutScreen() {
  return (
    <View style={styles.center}>
      <Text>Student: 101543441</Text>
      <Text>Name: Keagan Cameron</Text>
    </View>
  );
}

function CustomDrawerContent({ navigation }: DrawerContentComponentProps) {
  const goTo = (screen: 'Home' | 'About') => {
    navigation.navigate(screen);
    navigation.closeDrawer();
  };

  return (
    <DrawerContentScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      <DrawerItem label="Home" onPress={() => goTo('Home')} />
      <DrawerItem label="About" onPress={() => goTo('About')} />
    </DrawerContentScrollView>
  );
}
export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerStyle: { backgroundColor: '#6200ee' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          drawerPosition: 'left',
          drawerType: 'front',
          drawerStyle: { backgroundColor: '#fff', width: 280 },
          drawerContentStyle: { backgroundColor: '#fff' },
          drawerContentContainerStyle: { backgroundColor: '#fff' },
          drawerActiveTintColor: '#6200ee',
          drawerInactiveTintColor: '#333',
          drawerLabelStyle: { fontSize: 16 },
        }}
      >
        <Drawer.Screen name="Home" component={HomeScreen}
                       options={{ title: 'Assignment 2, 3074', drawerLabel: 'Home'
        }} />

        <Drawer.Screen name="About" component={AboutScreen}
                       options={{ title: 'About', drawerLabel: 'About'
        }} />

      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16, gap: 8 },
  input: { borderWidth: 1, padding: 8, minWidth: 220 },
  button: { marginTop: 12, padding: 8 },
  buttonText: { color: '#6200ee', fontWeight: 'bold' },
});




