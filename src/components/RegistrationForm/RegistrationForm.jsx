import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Button from '../Button/Button.jsx';
import { Close, Eye, EyeCrossed } from '../Icons/Icons.jsx';
import { register } from '../../redux/auth/operations.js';
import css from './RegistrationForm.module.css';

// Схема валідації
const schema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, 'Name must contain at least 3 symbols')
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

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = async data => {
    // Тут робите запит на бекенд
    // приклад:
    // await axios.post("/api/auth/register", data);
    if (onRegister) await onRegister(data);
    reset();
  };

  return (
    <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className={css.title}>Registration</h2>
      <p className={css.note}>
        Thank you for your interest in our platform! In order to register, we
        need some information. Please provide us with the following information.
      </p>

      {/* Name */}
      <label className={css.label}>
        <span className={css.labelText}>Name</span>
        <input
          className={`${css.input} ${errors.name ? css.inputError : ''}`}
          type="text"
          placeholder="Name"
          autoComplete="name"
          {...register('name')}
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <span className={css.error}>{errors.name.message}</span>
        )}
      </label>

      {/* Email */}
      <label className={css.label}>
        <span className={css.labelText}>Email</span>
        <input
          className={`${css.input} ${errors.email ? css.inputError : ''}`}
          type="email"
          placeholder="Email"
          autoComplete="email"
          {...register('email')}
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <span className={css.error}>{errors.email.message}</span>
        )}
      </label>

      {/* Password */}
      <label className={css.label}>
        <span className={css.labelText}>Password</span>
        <div className={css.passwordWrap}>
          <input
            className={`${css.input} ${errors.password ? css.inputError : ''}`}
            type={showPwd ? 'text' : 'password'}
            placeholder="Password"
            autoComplete="new-password"
            {...register('password')}
            aria-invalid={!!errors.password}
          />
          <button
            type="button"
            className={css.eyeBtn}
            onClick={handlePasswordClick}
            aria-label={passwordEye ? 'Hide password' : 'Show password'}
            aria-pressed={passwordEye}
          >
            {passwordEye ? <Eye /> : <EyeCrossed />}
          </button>
        </div>
        {errors.password && (
          <span className={css.error}>{errors.password.message}</span>
        )}
      </label>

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
