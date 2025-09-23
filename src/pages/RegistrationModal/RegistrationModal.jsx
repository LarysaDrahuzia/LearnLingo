import { useNavigate } from 'react-router-dom';
import ModalWindow from '../../components/ModalWindow/ModalWindow.jsx';
import RegistrationForm from '../../components/RegistrationForm/RegistrationForm.jsx';

const RegistrationModal = () => {
  const navigate = useNavigate();
  const onClose = () => navigate(-1);

  return (
    <ModalWindow onClose={onClose}>
      <RegistrationForm onRegister={onClose} />
    </ModalWindow>
  );
};

export default RegistrationModal;
