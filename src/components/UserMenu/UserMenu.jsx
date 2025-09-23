import { useState } from 'react';
import css from './UserMenu.module.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../../redux/auth/selectors';
import { logOut } from '../../redux/auth/operations';
import { Logout } from '../Icons/Icons.jsx';
import ModalWindow from '../ModalWindow/ModalWindow.jsx';
import toast from 'react-hot-toast';

const UserMenu = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const userName = user?.name || 'userName';

  const handleLogoutClick = () => {
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleLogoutConfirm = async () => {
    try {
      await dispatch(logOut()).unwrap();
      navigate('/');
    } catch (error) {
      console.error(error.message);
      toast.error(error?.message || 'Logout failed');
    }
  };

  //! charAt(0) повертає першу літеру рядка
  const firstLetterName = name => name?.trim()?.charAt(0).toUpperCase() || '';
  return (
    <div className={css.container}>
      <NavLink className={css.link} to="/favorites">
        Favorites Teachers
      </NavLink>

      <div className={css.firstLetter}>{firstLetterName(userName)}</div>
      <p className={css.userName}>{userName}</p>

      <button
        className={css.buttonUserMenu}
        aria-label="Log out"
        onClick={handleLogoutClick}
      >
        <Logout />
      </button>
      {isModalOpen && (
        <ModalWindow
          type="logout"
          // type="unauthorised"
          // type="success"
          onClose={handleCloseModal}
          onConfirm={handleLogoutConfirm}
          onCancel={handleCloseModal}
        />
      )}
    </div>
  );
};

export default UserMenu;
