import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Button from '../Button/Button.jsx';
import { Eye, EyeCrossed } from '../Icons/Icons.jsx';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { registerUser } from '../../redux/auth/operations.js';

import css from './RegistrationForm.module.css';

// Схема валідації
const schema = yup.object({
  name: yup
    .string()
    .trim()
    .min(3, 'Name must contain at least 3 symbols')
    .max(40, 'Maximum 40 symbols')
    .matches(
      /^[\p{L}\s'’-]+$/u,
      'Only letters, spaces, apostrophes, and hyphens'
    )
    .required('Enter a name'),
  email: yup.string().trim().email('Incorrect email').required('Enter email'),
  password: yup
    .string()
    .min(8, 'Password must contain at least 8 symbols')
    .matches(/[A-ZА-ЯЇІЄҐ]/, 'At least one capital letter')
    .matches(/[a-zа-яїієґ]/, 'At least one lowercase letter')
    .matches(/[0-9]/, 'At least one digit')
    .required('Enter password'),
});

const RegistrationForm = ({ onRegister }) => {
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
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = async values => {
    try {
      await dispatch(registerUser(values)).unwrap();
      toast.success('Registration successful!');
      reset();
      if (onRegister) {
        onRegister(); // закриє модалку (navigate(-1))
      } else {
        navigate('/'); // fallback, якщо форма не в модалці
      }
    } catch (error) {
      const msg =
        typeof error === 'string'
          ? error
          : error?.message || 'Registration failed';
      setError('email', { type: 'server', message: msg });
      toast.error(msg);
    }
  };

  return (
    <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className={css.title}>Registration</h2>
      <p className={css.note}>
        Thank you for your interest in our platform! In order to register, we
        need some information. Please provide us with the following information.
      </p>

      <div className={css.formList}>
        {/* Name */}

        <input
          className={`${css.input} ${errors.name ? css.inputError : ''}`}
          type="text"
          placeholder="Name"
          autoComplete="name"
          {...rhfRegister('name')}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <span id="name-error" className={css.error}>
            {errors.name.message}
          </span>
        )}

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
        {isSubmitting ? 'Signing Up...' : 'Sign Up'}
      </Button>
    </form>
  );
};

export default RegistrationForm;
