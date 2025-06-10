import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {createDrawerNavigator, DrawerContentScrollView, DrawerItem,} from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { getAuth, signOut } from 'firebase/auth';
import app from '../../firebaseConfig';


import DashboardHome from '../Pages/DASHBOARD/DashboardHome';
import Cafe from '../Pages/DASHBOARD/Cafe';
import PratoPrincipal from '../Pages/DASHBOARD/PratoPrincipal';
import Salada from '../Pages/DASHBOARD/Salada';
import Lanche from '../Pages/DASHBOARD/Lanche';
import Perfil from '../Pages/PERFIL';
import EditarPerfil from '../Pages/EDICAO';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function DashboardStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DashboardHome" component={DashboardHome} />
      <Stack.Screen name="Cafe" component={Cafe} />
      <Stack.Screen name="PratoPrincipal" component={PratoPrincipal} />
      <Stack.Screen name="Salada" component={Salada} />
      <Stack.Screen name="Lanche" component={Lanche} />
    </Stack.Navigator>
  );
}

function PerfilStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PerfilHome" component={Perfil} />
      <Stack.Screen name="EDICAO" component={EditarPerfil} />
    </Stack.Navigator>
  );
}

function CustomDrawerContent(props) {
  const { navigation, state } = props;

  const handleLogout = () => {
    const auth = getAuth(app);
    signOut(auth)
      .then(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'LOGIN' }],
        });
      })
      .catch((error) => {
        alert('Erro ao sair: ' + error.message);
      });
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.headerText}>PAINEL</Text>
      </View>

      <DrawerItem
        label="INÍCIO"
        labelStyle={{ color: '#FFFFFF', fontWeight: 'bold' }}
        icon={({ size }) => <Icon name="home" color="#FFFFFF" size={size} />}
        focused={state.index === 0}
        onPress={() => navigation.navigate('INÍCIO', { screen: 'DashboardHome' })}
      />
      <DrawerItem
        label="PERFIL"
        labelStyle={{ color: '#FFFFFF', fontWeight: 'bold' }}
        icon={({ size }) => <Icon name="person" color="#FFFFFF" size={size} />}
        focused={state.index === 1}
        onPress={() => navigation.navigate('Perfil', { screen: 'PerfilHome' })}
      />
      <DrawerItem
        label="SAIR"
        labelStyle={{ color: '#FFFFFF', fontWeight: 'bold' }}
        icon={({ size }) => <Icon name="logout" color="#FFFFFF" size={size} />}
        onPress={handleLogout}
      />
    </DrawerContentScrollView>
  );
}

export default function MainNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#213435',
          width: 260,
        },
        drawerActiveTintColor: '#FFFFFF',
        drawerInactiveTintColor: '#FFFFFF',
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="INÍCIO" component={DashboardStack} />
      <Drawer.Screen name="Perfil" component={PerfilStack} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  header: {
    justifyContent: 'center',
    paddingLeft: 20,
    marginBottom: 15,
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontFamily: 'Alice',
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 'auto',
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    padding: 15,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#FFFFFF',
  },
});
