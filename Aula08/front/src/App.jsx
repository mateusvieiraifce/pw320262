import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SearchUser from './user/SearchUser';
import EditUser from './user/EditUser';
import Menu from './Menu';
import Dashboard from './Dash';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<Dashboard />} />
        <Route path="/user/search" element={<SearchUser />} />
        <Route path="/edit-user/:userId" element={<EditUser />} />
        <Route path="/new-user" element={<EditUser />} />
      </Routes>
    </BrowserRouter>
  );
  
 
}
