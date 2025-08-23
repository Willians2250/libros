// src/components/CompleteForm.jsx

import { useState } from 'react';
import PersonalInfoForm from './PersonalInfoForm';
import BookInfoForm from './BookInfoForm';
import SubmitButton from './SubmitButton';

const CompleteForm = () => {
  const [formData, setFormData] = useState({
    // Persona
    idPerson: '',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    whatsapp: '',
    address: '',
    province: '',
    // Libro
    idBook: '',
    nameBook: '',
    category: '',
    authors: '',
    edition: '',
    publicationYear: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Enviar datos de persona
      const personaResponse = await fetch('http://127.0.0.1:3306/api/persona', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      // Enviar datos de libro
      const libroResponse = await fetch('http://127.0.0.1:3306/api/libro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const personaResult = await personaResponse.json();
      const libroResult = await libroResponse.json();

      if (!personaResponse.ok || !libroResponse.ok) {
        throw new Error(personaResult.message || libroResult.message || 'Error en el servidor');
      }

      alert('Datos guardados correctamente');

      // Opcional: reiniciar formulario
      setFormData({
        idPerson: '',
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        whatsapp: '',
        address: '',
        province: '',
        idBook: '',
        nameBook: '',
        category: '',
        authors: '',
        edition: '',
        publicationYear: ''
      });
    } catch (error) {
      console.error('Error al guardar datos:', error);
      alert('Ocurrió un error al guardar los datos');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <PersonalInfoForm formData={formData} handleChange={handleChange} />
      <BookInfoForm formData={formData} handleChange={handleChange} />
      <SubmitButton isSubmitting={isSubmitting} />
    </form>
  );
};

export default CompleteForm;
