import { useEffect } from 'react';
import css from './ModalWindow.module.css';
import Button from '../Button/Button.jsx';
import { Close } from '../Icons/Icons.jsx';

const MODAL_CONFIG = {
  unauthorised: {
    title: 'Error while saving',
    message: 'To save this recipe, you need to\nauthorize first!',
    confirmLabel: 'Log in',
    cancelLabel: 'Register',
    confirmVariant: 'secondary',
    cancelVariant: 'primary',
    confirmClass: 'unauthConfirmBtn',
    cancelClass: 'unauthCancelBtn',
  },
  logout: {
    title: 'Are you sure?',
    message: 'We will miss you!',
    confirmLabel: 'Log out',
    cancelLabel: 'Cancel',
    confirmVariant: 'danger',
    cancelVariant: 'secondary',
    confirmClass: 'logoutBtn',
    cancelClass: 'cancelBtn',
  },
  success: {
    title: 'Done! Recipe saved',
    message: 'You can find recipe in your profile',
    confirmLabel: null,
    cancelLabel: null,
    confirmVariant: 'primary',
    confirmClass: 'successBtn',
  },
  // Можна додати свої типи або лишити порожнім і керувати заголовком через пропси
};

export default function ModalWindow({
  type,
  onConfirm,
  onCancel,
  onClose,
  title, // опціонально перекриває config.title
  message, // опціонально перекриває config.message
  children, // форма чи довільний контент
}) {
  const cfg = MODAL_CONFIG[type] ?? {};
  const hasButtons = Boolean(cfg.confirmLabel || cfg.cancelLabel);
  const finalTitle = title ?? cfg.title;
  const finalMessage = message ?? cfg.message;

  useEffect(() => {
    const handleKeyDown = e => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div className={css.backdrop} onClick={onClose}>
      <div
        className={`${css.modal} ${type ? css[type] : ''}`}
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button className={css.closeBtn} onClick={onClose} aria-label="Close">
          <Close />
        </button>

        {finalTitle && <h2 className={css.title}>{finalTitle}</h2>}
        {finalMessage && <p className={css.message}>{finalMessage}</p>}

        {children}

        {hasButtons && (
          <div className={css.buttons}>
            {cfg.confirmLabel && (
              <Button
                onClick={onConfirm}
                variant={cfg.confirmVariant}
                className={css[cfg.confirmClass] ?? ''}
              >
                {cfg.confirmLabel}
              </Button>
            )}
            {cfg.cancelLabel && (
              <Button
                onClick={onCancel ?? onClose}
                variant={cfg.cancelVariant}
                className={css[cfg.cancelClass] ?? ''}
              >
                {cfg.cancelLabel}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
