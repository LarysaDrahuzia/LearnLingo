import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { db, auth } from '../../firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectUser } from '../../redux/auth/selectors.js';
import Button from '../Button/Button.jsx';
import toast from 'react-hot-toast';
import css from './BookingForm.module.css';

const schema = yup.object({
  fullName: yup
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
  phone: yup
    .string()
    .required('phone required')
    .matches(/^\+?[1-9]\d{9,14}$/, 'invalid phone'),
  motivation: yup.string().required('Please select a reason'),
});

const BookingForm = ({
  avatar_url,
  name: teacherName,
  surname: teacherSurname,
  teacherId,
  onClose,
  onSubmit: onSubmitProp,
}) => {
  const user = useSelector(selectUser);
  const {
    register: rhfRegister,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onTouched',
    defaultValues: {
      fullName: user?.name || '',
      email: user?.email || '',
      phone: '',
      motivation: '',
    },
  });

  useEffect(() => {
    reset(prev => ({
      ...prev,
      fullName: user?.name || '',
      email: user?.email || '',
    }));
  }, [user, reset]);

  const onSubmit = async values => {
    try {
      const currentUser = auth.currentUser;

      if (!teacherId) {
        toast.error('No teacherId for booking path');
        return;
      }
      if (!currentUser) {
        toast.error('You must be logged in to book');
        return;
      }

      const payload = {
        student: {
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          userId: currentUser?.uid || null,
        },
        teacher: {
          id: teacherId ?? null,
          name: `${teacherName} ${teacherSurname}`,
          avatar_url: avatar_url || null,
        },
        motivation: values.motivation,
        status: 'new',
        createdAt: serverTimestamp(),
      };

      if (onSubmitProp) {
        await onSubmitProp(payload);
      } else {
        await addDoc(collection(db, `teachers/${teacherId}/bookings`), payload);
      }

      toast.success('Your request was sent!');
      reset();
      onClose?.();
    } catch (error) {
      const msg =
        typeof error === 'string' ? error : error?.message || 'Booking failed';
      setError('email', { type: 'server', message: msg });
      toast.error(msg);
    }
  };

  return (
    <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className={css.title}>Book trial lesson</h2>
      <p className={css.note}>
        Our experienced tutor will assess your current language level, discuss
        your learning goals, and tailor the lesson to your specific needs.
      </p>

      <div className={css.teacherInfo}>
        <div className={css.photo}>
          <img
            src={avatar_url}
            alt={`${teacherName} ${teacherSurname}`}
            className={css.image}
            loading="lazy"
          />
          <span className={css.statusDot} aria-hidden="true" />
        </div>
        <div>
          <p className={css.text}>Your teacher</p>
          <p className={css.name}>{`${teacherName} ${teacherSurname}`}</p>
        </div>
      </div>

      <h3 className={css.subtitle}>
        What is your main reason for learning English?
      </h3>
      <ul className={css.radioList}>
        <li className={css.radioInput}>
          <label className={css.radioLabel}>
            <input
              type="radio"
              {...rhfRegister('motivation')}
              value="career"
              className={css.radio}
            />
            <span>Career and business</span>
          </label>
        </li>
        <li className={css.radioInput}>
          <label className={css.radioLabel}>
            <input
              type="radio"
              {...rhfRegister('motivation')}
              value="kids"
              className={css.radio}
            />
            <span>Lesson for kids</span>
          </label>
        </li>
        <li className={css.radioInput}>
          <label className={css.radioLabel}>
            <input
              type="radio"
              {...rhfRegister('motivation')}
              value="abroad"
              className={css.radio}
            />
            <span>Living abroad</span>
          </label>
        </li>
        <li className={css.radioInput}>
          <label className={css.radioLabel}>
            <input
              type="radio"
              {...rhfRegister('motivation')}
              value="exams"
              className={css.radio}
            />
            <span>Exams and coursework</span>
          </label>
        </li>
        <li className={css.radioInput}>
          <label className={css.radioLabel}>
            <input
              type="radio"
              {...rhfRegister('motivation')}
              value="hobby"
              className={css.radio}
            />
            <span>Culture, travel or hobby</span>
          </label>
        </li>
      </ul>

      <div className={css.formList}>
        {/* Full Name */}
        <input
          className={`${css.input} ${errors.fullName ? css.inputError : ''}`}
          type="text"
          placeholder="Full Name"
          autoComplete="name"
          {...rhfRegister('fullName')}
          readOnly={!!user?.name}
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? 'name-error' : undefined}
        />
        {errors.name && (
          <span id="fullName-error" className={css.error}>
            {errors.fullName.message}
          </span>
        )}

        {/* Email */}
        <input
          className={`${css.input} ${errors.email ? css.inputError : ''}`}
          type="email"
          placeholder="Email"
          autoComplete="email"
          {...rhfRegister('email')}
          readOnly={!!user?.email}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <span id="email-error" className={css.error}>
            {errors.email.message}
          </span>
        )}

        {/* Phone number */}
        <input
          className={`${css.input} ${errors.password ? css.inputError : ''}`}
          type="tel"
          placeholder="+380971234567, 380971234567"
          autoComplete="tel"
          {...rhfRegister('phone')}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
        />

        {errors.phone && (
          <span id="phone-error" className={css.error}>
            {errors.phone.message}
          </span>
        )}
      </div>

      <Button
        className={css.submit}
        type="submit"
        disabled={!isValid || isSubmitting}
      >
        {isSubmitting ? 'Booking...' : 'Book'}
      </Button>
    </form>
  );
};

export default BookingForm;
