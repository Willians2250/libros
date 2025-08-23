import InputField from '../ui/InputField';

const PersonalInfoForm = ({ formData, handleChange }) => (
  <div>
    <h2>Datos Personales</h2>
    <InputField label="Id Persona" name="idPerson" value={formData.idPerson} onChange={handleChange}/>
    <InputField label="Nombres: " name="firstName" value={formData.firstName} onChange={handleChange} />
    <InputField label="Apellidos: " name="lastName" value={formData.lastName} onChange={handleChange} />
    <InputField label="Teléfono: " name="phone" value={formData.phone} onChange={handleChange} />
    <InputField label="Correo: " name="email" value={formData.email} onChange={handleChange} type="email" />
    <InputField label="WhatsApp: " name="whatsapp" value={formData.whatsapp} onChange={handleChange} />
    <InputField label="Dirección: " name="address" value={formData.address} onChange={handleChange} />
    <InputField label="Provincia: " name="province" value={formData.province} onChange={handleChange} />
  </div>
);

export default PersonalInfoForm;
