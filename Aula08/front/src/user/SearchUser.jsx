
import { useState, useEffect } from 'react';
import { useNavigate} from 'react-router-dom';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import EditUser from './EditUser.jsx';
import Menu from '../Menu.jsx';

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
  Paper,
  
} from '@mui/material';

import api from '../../service/api.jsx';

export default function SearchUser() {
  const navigate = useNavigate();
  const [listUser, setListUser] = useState([]);
  const [nome, setNome] = useState('');
  const [paginacao, setPaginacao] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

 
  const editUser = (userId) => {
    // Implement the logic to edit the user with the given userId
    console.log(`Edit user with ID: ${userId}`);
    navigate(`/edit-user/${userId}`); // Navigate to the edit user page
    return EditUser(userId)
  };

  const handleRemoveUser = async (userId) => {
    try {
      if (confirm('Tem certeza que deseja remover este usuário?')){
        await api.delete(`/users/${userId}`);
        await consultarUsuarios(); // Refresh the user list after deletion
      }
    } catch (error) {
      console.error('Error removing user:', error);
    }
  };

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
    <div style={{ display:"flex"}}>
    <Menu page={"Users"} />
    
    <div>
    <Box sx={{ p: 3 }} >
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

        <Button
        variant="contained"
        sx={{ ml: 2 }}
        onClick={() => {
          navigate('/new-user'); // Navigate to the new user page
        }}
      >
        Novo
      </Button>

      <TableContainer component={Paper} sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nome</TableCell>
              <TableCell>Editar</TableCell>
              <TableCell>Excluir</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {listUser.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.id}</TableCell>
                <TableCell>{user.nome}</TableCell>
                <TableCell>
                  <Button variant="outlined" color="primary" onClick={()=>editUser(user.id)}>
                    Editar
                  </Button>
                </TableCell>
                <TableCell>
                  <Button variant="outlined" color="secondary" onClick={() => handleRemoveUser(user.id)}>
                    Excluir
                    <i class="fa-regular fa-trash"></i>
                  </Button>
                </TableCell>
              </TableRow>))}           
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
    </div>
    </div>
  );
}
