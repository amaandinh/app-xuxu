import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { Entypo, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import app from '../../firebaseConfig';

const Registro = ({ navigation }) => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const [modalVisivel, setModalVisivel] = useState(false);
  const [mensagemModal, setMensagemModal] = useState('');

  const mostrarModal = (msg) => {
    setMensagemModal(msg);
    setModalVisivel(true);
  };

  const salvarRegistro = async () => {
    console.log('Cliquei no botão SALVAR');

    if (!nome || !email || !senha) {
      mostrarModal('Por favor, preencha todos os campos.');
      return;
    }

    const auth = getAuth(app);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: nome,
      });

      console.log('Usuário criado:', user);
      mostrarModal('Usuário registrado com sucesso!');

    } catch (error) {
      console.error('Erro ao registrar:', error);
      mostrarModal('Erro ao registrar: ' + error.message);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.voltar} onPress={() => navigation.goBack()}>
        <Entypo name="chevron-left" size={30} color="#B2BEB5" />
      </TouchableOpacity>

      <Text style={styles.titulo}>REGISTRAR</Text>

      <View style={styles.inputContainer}>
        <FontAwesome name="user" size={20} color="black" style={styles.icone} />
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          placeholderTextColor="#000"
          value={nome}
          onChangeText={setNome}
        />
      </View>

      <View style={styles.inputContainer}>
        <MaterialIcons name="email" size={20} color="black" style={styles.icone} />
        <TextInput
          style={styles.input}
          placeholder="Digite seu email"
          placeholderTextColor="#000"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
      </View>

      <View style={styles.inputContainer}>
        <Entypo
          name={mostrarSenha ? 'eye' : 'eye-with-line'}
          size={20}
          color="black"
          style={styles.icone}
          onPress={() => setMostrarSenha(!mostrarSenha)}
        />
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#000"
          secureTextEntry={!mostrarSenha}
          value={senha}
          onChangeText={setSenha}
        />
      </View>

      <TouchableOpacity style={styles.botao} onPress={salvarRegistro}>
        <Text style={styles.botaoTexto}>SALVAR</Text>
      </TouchableOpacity>

      <Modal
        transparent={true}
        visible={modalVisivel}
        animationType="fade"
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalFundo}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTexto}>{mensagemModal}</Text>
            <TouchableOpacity
              style={styles.modalBotao}
              onPress={() => {
                setModalVisivel(false);
  
                if (mensagemModal === 'Usuário registrado com sucesso!') {
                  navigation.goBack();
                }
              }}
            >
              <Text style={styles.modalBotaoTexto}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#001E1D',
    padding: 30,
    justifyContent: 'center',
  },
  voltar: {
    position: 'absolute',
    top: 50,
    left: 20,
  },
  titulo: {
    fontSize: 30,
    color: '#fff',
    marginBottom: 40,
    fontFamily: 'Baskerville Old Face',
    textAlign: 'center',
  },
  inputContainer: {
    backgroundColor: '#D9D9D9',
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  icone: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    color: '#000',
  },
  botao: {
    backgroundColor: '#4C6B58',
    paddingVertical: 15,
    borderRadius: 5,
    marginTop: 10,
  },
  botaoTexto: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontFamily: 'Baskerville Old Face',
  },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTexto: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    color: '#000',
  },
  modalBotao: {
    backgroundColor: '#4C6B58',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  modalBotaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Registro;
