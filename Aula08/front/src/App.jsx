
import { useState, useEffect } from 'react';

import {
  Box,
  Button,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';

import api from '../service/api.jsx';

export default function App() {
  
  const [listUser, setListUser] = useState([]);
  const [nome, setNome] = useState('');
  const [paginacao, setPaginacao] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  const consultarUsuarios = async () => {
    

    try {
      console.log("executou backend", nome);
      const response = await api.post('/users/findByName', {
        params: {
          page: paginacao.page,
          limit: paginacao.limit,
          nome: nome
        }
      });
      
      setListUser(response.data.users || []);
      setPaginacao({
        page: response.data.page || 1,
        limit: response.data.limit || 10,
        total: response.data.total || 0 ,
        totalPages: response.data.totalPages || 0
      });

    } catch (error) {
      console.error('Error fetching users:', error);
    }

  }

  useEffect(() => {
    console.log("Fetching users from API...");
    api.get('/users').then((response) => {
      setListUser(response.data.users || []);
      setPaginacao({
        page: response.data.page || 1,
        limit: response.data.limit || 10,
        total: response.data.total || 0 ,
        totalPages: response.data.totalPages || 0
      });
    }).catch((error) => {

      console.error('Error fetching users:', error);
    }); 


  }, []);



  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Cadastro de Usuários
      </Typography>

      <TextField
        label="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <Button
        variant="contained"
        sx={{ ml: 2 }}
        onClick={() => consultarUsuarios()}
      >
        Pesquisar
      </Button>

      <TableContainer component={Paper} sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nome</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {listUser.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.id}</TableCell>
                <TableCell>{user.nome}</TableCell>
              </TableRow>))}           
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
