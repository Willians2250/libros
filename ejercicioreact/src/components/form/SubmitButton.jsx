import './SubmitButton.css';

const SubmitButton = ({ isSubmitting = false, disabled = false, label = "Enviar Solicitud" }) => {
  return (
    <button
      type="submit"
      className="submit-button"
      disabled={isSubmitting || disabled}
    >
      {isSubmitting ? "Enviando..." : label}
    </button>
  );
};



export default SubmitButton;
