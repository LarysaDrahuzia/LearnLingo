import css from './Avatar.module.css';

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() || '')
    .join('');

const stringToColor = (str = '') => {
  let hash = 0;
  for (let i = 0; i < str.length; i++)
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  // генеруємо м’який колір
  const h = Math.abs(hash) % 360;
  return `hsl(${h} 70% 75%)`;
};

export default function Avatar({ name, src, size = 40, className = '' }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        className={`${css.avatar} ${className}`}
        onError={e => {
          e.currentTarget.src = '';
        }} // якщо URL битий — повертаємось до ініціалів
      />
    );
  }

  return (
    <div
      className={`${css.avatar} ${css.fallback} ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: stringToColor(name),
      }}
      aria-label={name}
      role="img"
    >
      {getInitials(name)}
    </div>
  );
}
