import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Switch} from 'react-native';
import { Feather, FontAwesome } from '@expo/vector-icons';
import { getAuth, signOut } from 'firebase/auth';

export default function Perfil({ navigation }) {
  const [userInfo, setUserInfo] = useState({
    nome: '',
    email: '',
  });
  const [notificacoesAtivas, setNotificacoesAtivas] = useState(true);

  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (user) {
      setUserInfo({
        nome: user.displayName || 'Usuário sem nome',
        email: user.email || 'Email não disponível',
      });
    } else {
      Alert.alert('Erro', 'Nenhum usuário logado');
    }
  }, []);

  const handleLogout = () => {
    const auth = getAuth();
    signOut(auth)
      .then(() => {
        navigation.replace('LOGIN');
      })
      .catch((error) => {
        Alert.alert('Erro ao sair', error.message);
      });
  };

  return (
    <View style={styles.container}>

    <View style={styles.topBar}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Feather name="arrow-left" size={24} color="#fff" />
      </TouchableOpacity>
      <Text style={styles.titulo}>MINHA CONTA</Text>
    </View>

      <View style={styles.card}>
        <FontAwesome name="user-circle" size={120} color="#fff" style={styles.icone} />

        <Text style={styles.label}>NOME: {userInfo.nome.toUpperCase()}</Text>
        <Text style={styles.label}>EMAIL: {userInfo.email}</Text>

        <View style={styles.linhaSeparadora} />

        <Text style={styles.label}>NOTIFICAÇÃO</Text>
        <FontAwesome name="bell" size={24} color="#fff" style={{ marginBottom: 5 }} />
        <Text style={styles.switchLabel}>{notificacoesAtivas ? 'ON' : 'OFF'}</Text>
        <Switch
          value={notificacoesAtivas}
          onValueChange={setNotificacoesAtivas}
          trackColor={{ false: '#ccc', true: '#67D67D' }}
          thumbColor="#fff"
        />

        <TouchableOpacity
          style={styles.botaoEditar}
          onPress={() => navigation.navigate('EDICAO')}
        >
          <Feather name="edit" size={20} color="#ffffff" />
          <Text style={styles.textoBotao}>EDITAR PERFIL</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoSair} onPress={handleLogout}>
          <Text style={styles.textoBotaoSair}>SAIR </Text>
          <Feather name="power" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#001E1D',
    alignItems: 'center',
    paddingTop: 50,
  },
  titulo: {
    color: '#fff',
    fontSize: 30,
    marginBottom: 10,
    fontFamily: 'Alice',
    fontWeight: 'bold',
  },
  card: {
    width: '95%',
    backgroundColor: '#2A4847',
    padding: 100,
    borderRadius: 10,
    alignItems: 'center',
  },
  icone: {
    marginBottom: 15,
    marginTop: 5,
  },
  label: {
    color: '#fff',
    fontSize: 20,

    textAlign: 'center',
  },
  switchLabel: {
    color: '#fff',
    marginBottom: 5,
  },
  linhaSeparadora: {
    borderBottomColor: '#fff',
    borderBottomWidth: 1,
    width: '100%',
    marginVertical: 10,
  },
  botaoEditar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C2E2D',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  textoBotao: {
    color: '#ffffff',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoSair: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#B22222',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 10,
  },
  textoBotaoSair: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 5,
  },
topBar: {
  flexDirection: 'row',
  alignItems: 'center',
  width: '90%',
  marginBottom: 20,
  justifyContent: 'flex-start',
  gap: 24,
},
});
