import React, { useEffect, useState } from 'react';
import { Layout, Menu, Button } from 'antd';
import { useNavigate,Link } from 'react-router-dom';
import {auth} from '../config';
import { signOut } from 'firebase/auth';
import useUserStore from '../store/userStore';
const { Header } = Layout;

const NavBar = () => {
const [isLoggedIn, setIsLoggedIn] = useState(false);
const navigate = useNavigate();
const logout = useUserStore((state) => state.logout);

const menuItems = [
  { key: '/', label: <Link to="/">Home</Link> },
  { key: 'blog', label: <Link to="/blog">Blog</Link> },
];

useEffect(()=>(
    auth.onAuthStateChanged((user)=>{
        if(user){
            setIsLoggedIn(true);
        }else{
            setIsLoggedIn(false);
        }
    })
), []);

const handleLogin = () =>{
    navigate('/login')
}

const handleLogOut = () =>{
    logout();
    signOut(auth);
}
  return (
      <Header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff' }}>
        {/* Logo on the left */}
        <div style={{ display: 'flex', alignItems: 'center', width: '20dvw'}}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 120" style={{ width: '100%', height: '100%' }}>
            <text 
            x="160" 
            y="73" 
            textAnchor="middle" 
            fontFamily="Georgia, serif" 
            fontSize="35" 
            fontWeight="bold" 
            letterSpacing="4" 
            fill="#000"
            >
            RAJA
            </text>
            <path d="M108 82 H210" stroke="#000" strokeWidth="1.5" />
        </svg>
        </div>

        {/* Nav links and login button on the right */}
        <div style={{ display: 'flex', alignItems: 'center',justifyContent:'center', minWidth:'250px'}}>
          <Menu mode="horizontal" selectable={false} style={{ lineHeight: '64px', marginRight: 20, width:'100%' }}  items={menuItems}></Menu>
          {isLoggedIn ? <Button type="primary" style={{background: '#0958d9'}} onClick={handleLogOut}>LogOut</Button> : 
          <Button type="primary" style={{background: '#0958d9'}} onClick={handleLogin}>Login</Button>}
        </div>

      </Header>
  );
};

export default NavBar;