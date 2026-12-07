import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SearchUser from './user/SearchUser';
import EditUser from './user/EditUser';
import  {Link} from 'react-router-dom';
import {useState} from 'react';
export default function Menu( page_call ) {
  const [page, setPage] = useState(page_call.page);
  return (
      <>
   
      <div className='sidebar' style={{ width:"200px" }}>
        <h2>Menu</h2>
        <Link to="/" className={page === "Dashboard" ? "active" : ""}>Dashboard</Link>
        <Link to="/user/search"  className={page === "Users" ? "active" : ""} >User</Link>
        <Link to="#"  className={page === "Produtos" ? "active" : ""}>Produtos</Link>
      </div>
   
    </>
    
  );
  
 
}
