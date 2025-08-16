import InputField from '../ui/InputField';

const BookInfoForm = ({ formData, handleChange }) => (
  <div>
    <h2>Datos del Libro</h2>
    <InputField label="Nombre del libro: " name="name" value={formData.category} onChange={handleChange} />
    <InputField label="Categoría: " name="category" value={formData.category} onChange={handleChange} />
    <InputField label="Autor(es): " name="authors" value={formData.authors} onChange={handleChange} />
    <InputField label="Edición: " name="edition" value={formData.edition} onChange={handleChange} />
    <InputField label="Año de Publicación: " name="publicationYear" value={formData.publicationYear} onChange={handleChange} type="number" />
  </div>
);

export default BookInfoForm;
