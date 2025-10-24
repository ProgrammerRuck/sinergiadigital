// src/pages/Contact.tsx
import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import emailjs from '@emailjs/browser';
import { AuthContext } from '../context/AuthContext';

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 400px;
  margin: 0 auto;
`;

const ContactTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  th, td {
    border: 1px solid #000;
    padding: 8px;
    text-align: left;
  }
  th {
    background-color: #f2f2f2;
  }
`;

const Contact: React.FC = () => {
  const { role } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [contacts, setContacts] = useState<{ name: string; email: string; message: string; }[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newContact = { name, email, message };
    setContacts([...contacts, newContact]); // Agrega el contacto a la lista local
    setName('');
    setEmail('');
    setMessage('');

    // Enviar notificación por correo (disponible para todos los roles)
    emailjs.send(
      'service_hxga7i2', // Service ID
      'template_zcu9di3', // Template ID
      {
        name: newContact.name,
        email: newContact.email,
        message: newContact.message,
        to_email: 'sinergiadigital2025@gmail.com',
        date: new Date().toLocaleString(), // Fecha actual
      },
      'sJhf3mR6XqGRJRk9R' // User ID
    ).then((result) => {
      console.log('Correo enviado:', result.text);
    }, (error) => {
      console.log('Error al enviar:', error.text);
    });
  };

  return (
    <div>
      <h2>Contacto</h2>
      <ContactForm onSubmit={handleSubmit}>
        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Nombre de la empresa" required />
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Mensaje" required />
        <button type="submit">Enviar</button>
      </ContactForm>
      {role === 'admin' && (
        <>
          <h3>Contactos Recibidos</h3>
          <ContactTable>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Mensaje</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact, index) => (
                <tr key={index}>
                  <td>{contact.name}</td>
                  <td>{contact.email}</td>
                  <td>{contact.message}</td>
                </tr>
              ))}
            </tbody>
          </ContactTable>
        </>
      )}
    </div>
  );
};

export default Contact;