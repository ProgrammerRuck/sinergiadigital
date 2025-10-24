import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { AuthContext } from '../context/AuthContext';

const HeaderContainer = styled.header`
  text-align: center;
  border-bottom: 2px solid #000;
  margin-bottom: 20px;
`;

const Title = styled.h1`
  font-size: 2em;
  margin: 10px 0;
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-around;
  border-top: 1px solid #000;
  border-bottom: 1px solid #000;
  padding: 10px 0;
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: #000;
  font-weight: bold;
  &:hover {
    color: #007bff;
  }
`;

const LogoutButton = styled.button`
  background: none;
  border: none;
  color: #ff0000;
  cursor: pointer;
  font-weight: bold;
`;

const Header: React.FC = () => {
  const { role, logout } = useContext(AuthContext);

  return (
    <HeaderContainer>
      <Title>Sinergia Digital</Title>
      <Nav>
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/trabajos">Trabajos</NavLink>
        <NavLink to="/contacto">Contacto</NavLink>
        {role === 'admin' ? (
          <LogoutButton onClick={logout}>Cerrar sesión</LogoutButton>
        ) : (
          <NavLink to="/login">Modo Administrador</NavLink>
        )}
      </Nav>
    </HeaderContainer>
  );
};

export default Header;