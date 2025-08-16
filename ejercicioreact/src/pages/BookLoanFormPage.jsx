import { useState } from 'react';
import PersonalInfoForm from '../components/form/PersonalInfoForm';
import BookInfoForm from '../components/form/BookInfoForm';
import SubmitButton from '../components/form/SubmitButton';

const BookLoanFormPage = () => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', phone: '', email: '', whatsapp: '',
    address: '', province: '',
    category: '', authors: '', edition: '', publicationYear: ''
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log("Formulario enviado:", formData);
    // Aquí iría lógica para enviar a una API, etc.
  };

  return (
    <div>
      <h1>Solicitud de Préstamo de Libros</h1>
      <form onSubmit={handleSubmit}>
        <PersonalInfoForm formData={formData} handleChange={handleChange} />
        <BookInfoForm formData={formData} handleChange={handleChange} />
         <SubmitButton isSubmitting={false} />
    </form>
    </div>
  );
};

export default BookLoanFormPage;
