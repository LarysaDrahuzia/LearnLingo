import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Button from '../Button/Button.jsx';
import { Eye, EyeCrossed } from '../Icons/Icons.jsx';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { loginUser } from '../../redux/auth/operations.js';

import css from './LoginForm.module.css';

// Схема валідації
const schema = yup.object({
  email: yup.string().trim().email('Incorrect email').required('Enter email'),
  password: yup.string().required('Enter password'),
});

const LoginForm = ({ onClose }) => {
  const [showPwd, setShowPwd] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register: rhfRegister,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async ({ email, password }) => {
    try {
      await dispatch(loginUser({ email, password })).unwrap();
      toast.success('Logged in!');
      reset();
      if (onClose) {
        onClose(); // закриє модалку (navigate(-1))
      } else {
        navigate('/'); // fallback, якщо форма не в модалці
      }
    } catch (error) {
      const msg =
        typeof error === 'string' ? error : error?.message || 'Login failed';
      setError('email', { type: 'server', message: msg });
      toast.error(msg);
    }
  };

  return (
    <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className={css.title}>Log In</h2>
      <p className={css.note}>
        Welcome back! Please enter your credentials to access your account and
        continue your search for an teacher.
      </p>

      <div className={css.formList}>
        {/* Email */}

        <input
          className={`${css.input} ${errors.email ? css.inputError : ''}`}
          type="email"
          placeholder="Email"
          autoComplete="email"
          {...rhfRegister('email')}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <span id="email-error" className={css.error}>
            {errors.email.message}
          </span>
        )}

        {/* Password */}

        <div className={css.passwordWrap}>
          <input
            className={`${css.input} ${errors.password ? css.inputError : ''}`}
            type={showPwd ? 'text' : 'password'}
            placeholder="Password"
            autoComplete="new-password"
            {...rhfRegister('password')}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          <button
            type="button"
            className={css.eyeBtn}
            onClick={() => setShowPwd(v => !v)}
            aria-label={showPwd ? 'Hide password' : 'Show password'}
            aria-pressed={showPwd}
          >
            {showPwd ? <Eye /> : <EyeCrossed />}
          </button>
        </div>
        {errors.password && (
          <span id="password-error" className={css.error}>
            {errors.password.message}
          </span>
        )}
      </div>

      <Button
        className={css.submit}
        type="submit"
        disabled={!isValid || isSubmitting}
      >
        {isSubmitting ? 'Logging in...' : 'Log in'}
      </Button>
    </form>
  );
};

export default LoginForm;
