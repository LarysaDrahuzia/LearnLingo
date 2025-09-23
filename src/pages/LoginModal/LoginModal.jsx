import { useLocation, useNavigate, NavLink } from 'react-router-dom';
import ModalWindow from '../../components/ModalWindow/ModalWindow.jsx';
import LoginForm from '../../components/LoginForm/LoginForm.jsx';
import css from './LoginModal.module.css';

const LoginModal = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const background = location.state?.background || location;

  const onClose = () => {
    if (location.state?.background) navigate(-1);
    else navigate('/', { replace: true });
  };

  return (
    <ModalWindow onClose={onClose}>
      <LoginForm onClose={onClose} />
      <div className={css.wrapLink}>
        <span className={css.span}>You don't have an account?</span>
        <NavLink
          to="/auth/register"
          state={{ background }}
          replace
          className={css.link}
        >
          Register
        </NavLink>
      </div>
    </ModalWindow>
  );
};

export default LoginModal;
