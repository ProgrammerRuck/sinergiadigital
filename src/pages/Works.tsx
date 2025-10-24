// src/pages/Works.tsx
import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import { Work } from '../types/Work';
import { AuthContext } from '../context/AuthContext';

const WorksContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
`;

const WorkCard = styled.div`
  border: 1px solid #000;
  padding: 10px;
  text-align: center;
`;

const AdminForm = styled.form`
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Works: React.FC = () => {
  const { role } = useContext(AuthContext); // Obtener el rol desde el contexto
  const [works, setWorks] = useState<Work[]>([
    { id: 1, title: 'Trabajo 1', image: '', description: 'Descripción breve.' },
    { id: 2, title: 'Trabajo 2', image: '', description: 'Otro proyecto inspirador.' },
    { id: 3, title: 'Trabajo 3', image: '', description: 'Innovación digital.' },
    { id: 4, title: 'Trabajo 4', image: '', description: 'Solución creativa.' },
  ]);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newImage, setNewImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const addWork = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle && newDescription && newImage) {
      setWorks([...works, { id: works.length + 1, title: newTitle, image: newImage, description: newDescription }]);
      setNewTitle('');
      setNewDescription('');
      setNewImage(null);
    }
  };

  const removeWork = (id: number) => {
    setWorks(works.filter(work => work.id !== id));
  };

  return (
    <div>
      <h2>Trabajos realizados</h2>
      {role === 'admin' && (
        <AdminForm onSubmit={addWork}>
          <input type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Título" required />
          <input type="text" value={newDescription} onChange={e => setNewDescription(e.target.value)} placeholder="Descripción" required />
          <input type="file" accept="image/*" onChange={handleImageUpload} required />
          <button type="submit">Agregar Trabajo</button>
        </AdminForm>
      )}
      <WorksContainer>
        {works.map(work => (
          <WorkCard key={work.id}>
            <h3>{work.title}</h3>
            {work.image && <img src={work.image} alt={work.title} style={{ maxWidth: '100%' }} />}
            <p>{work.description}</p>
            {role === 'admin' && <button onClick={() => removeWork(work.id)}>Eliminar</button>}
          </WorkCard>
        ))}
      </WorksContainer>
    </div>
  );
};

export default Works;