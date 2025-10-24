import React from 'react';
import styled from 'styled-components';
import TeamImageSrc from '../assets/Test.png';

const HomeContainer = styled.div`
  text-align: center;
`;

const TeamImage = styled.img`
  max-width: 100%;
  height: auto;
  margin: 20px 0;
`;

const Home: React.FC = () => {
  return (
    <HomeContainer>
      <h2>Bienvenidos a Sinergia Digital</h2>
      <p>
        Somos un equipo de dos apasionados por la tecnología, creando soluciones digitales innovadoras para empresas. 
        Nuestro portafolio muestra trabajos que inspiran y resuelven problemas reales. ¡Explora y contáctanos para colaborar!
      </p>
      <TeamImage src={TeamImageSrc} alt="Equipo de Sinergia Digital mostrando aprobación" />
    </HomeContainer>
  );
};

export default Home;