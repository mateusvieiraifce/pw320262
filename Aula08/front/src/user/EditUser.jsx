
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import Menu from '../Menu.jsx';
import {
  Box,
  Button,
  TextField,
  Typography,
} from '@mui/material';

import api from '../../service/api.jsx';

export default function EditUser() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const [obj, setObj] = useState([]);
  const [id, setId] = useState('');

  const salvar = async () => {
    try {
      console.log("Saving user with ID:", id, "and data:", obj);
      if (userId) {
        const jsonData = JSON.stringify(obj);
        const response = await api.put(`/users/${id}`, jsonData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });

        console.log("Response from API:", response.data);
        alert("Usuário atualizado com sucesso!");
        navigate('/');
      } else{
         const user = {
          nome: obj.nome,
          login: obj.login,
          password: "12345"
        };
        const jsonData = JSON.stringify(user);
        const response = await api.post('/users', jsonData, {
          headers: {
            'Content-Type': 'application/json'
          }
        });
        console.log("Response from API:", response.data);
        alert("Usuário criado com sucesso!");
        navigate('/');  
      }
    } catch (error) {
      console.error('Error updating user:', error);
      alert("Erro ao atualizar usuário.");
    }
  };
 
  const consultarUsuarios = async (userId) => {
    

    try {
      const response = await api.get(`/users/${userId}`);
      console.log("Response from API:", response.data);
      setObj(response.data);
      setId(userId);
     
    } catch (error) {
      console.error('Error fetching users:', error);
    }

  }

  useEffect(() => {
    console.log("Fetching users from API...");

    //const userId = 12; // Replace with the actual user ID you want to fetch
    if (userId) {
      consultarUsuarios(userId);
    }

  }, []);



  return (
    <div style={{ display: 'flex' }}>
      <Menu page={"Users"} />
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Cadastro de Usuários
      </Typography>


      <TextField
        fullWidth
        label="Nome"
        value={obj.nome || ''}
        onChange={(e) => setObj({...obj, nome: e.target.value})}
        style={{
          marginBottom:20
        }}
      />

       <TextField
        fullWidth
        label="Login"
        value={obj.login || ''}
        onChange={(e) => setObj({...obj, login: e.target.value})}
        style={{
          marginBottom:20
        }}
      />


      <Button
        variant="contained"
        sx={{ ml: 2 }}
        onClick={salvar}
      >
        Salvar
      </Button>

    </Box>
    </div>
  );
}
