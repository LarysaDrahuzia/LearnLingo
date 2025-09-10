export const Heart = ({
  filled = false,
  color = '#f4c550',
  className = '',
  ...svgProps
}) => (
  <svg
    viewBox="0 0 32 32"
    width="23"
    height="20"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    {...svgProps}
  >
    {filled ? (
      // ЗАПОВНЕНЕ серце (один контур)
      <path
        d="M16 29s-13-8.35-13-17a7.5 7.5 0 0 1 13-4 7.5 7.5 0 0 1 13 4c0 8.65-13 17-13 17z"
        fill={color}
      />
    ) : (
      // КОНТУРНЕ серце (той самий контур)
      <path
        d="M16 29s-13-8.35-13-17a7.5 7.5 0 0 1 13-4 7.5 7.5 0 0 1 13 4c0 8.65-13 17-13 17z"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )}
  </svg>
);

export const Eye = () => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 16 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.74039 3.93179C4.15584 3.93179 1.25 7.39772 1.25 8.27838C1.25 9.15905 4.15584 12.625 7.74039 12.625C11.3249 12.625 14.2308 9.15905 14.2308 8.27838C14.2308 7.39772 11.3249 3.93179 7.74039 3.93179ZM7.74039 3.93179C6.16319 3.93179 4.88464 5.19099 4.88464 6.74429C4.88464 8.29759 6.16322 9.55679 7.74041 9.55679C9.31761 9.55679 10.5962 8.29759 10.5962 6.74429C10.5962 5.19099 9.31758 3.93179 7.74039 3.93179ZM14.75 3.93182C12.7731 2.30753 10.4652 1.375 8 1.375C5.53482 1.375 3.22688 2.30753 1.25 3.93182"
        stroke="black"
        strokeLinecap="round"
      />
    </svg>
  );
};
export const EyeCrossed = () => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 16 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.4107 12.9874C9.59629 13.3656 8.69232 13.6118 7.74049 13.6118C4.15598 13.6118 1.25017 10.1207 1.25017 9.23366C1.25017 8.73085 2.18382 7.39135 3.6455 6.32525M13.452 10.6368C13.9487 10.0392 14.2308 9.51003 14.2308 9.23366C14.2308 8.3466 11.325 4.85553 7.74049 4.85553C9.31767 4.85553 10.5962 6.12387 10.5962 7.68844M7.74046 10.5213C6.16328 10.5213 4.88472 9.25301 4.88472 7.68844M14.75 4.85561C12.7732 3.21954 10.4653 2.28024 8.0001 2.28024C7.11158 2.28024 6.2435 2.40227 5.40397 2.63496M1.25017 4.85561C1.43341 4.70396 1.6195 4.55829 1.8083 4.4188M1.25 1.25004L13.7856 13.9062"
        stroke="black"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const Book = () => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeMiterlimit="4"
        strokeWidth="3"
        d="M29.333 8.267c0-1.493 0-2.24-0.291-2.811-0.256-0.502-0.664-0.91-1.165-1.165-0.571-0.291-1.317-0.291-2.811-0.291h-0.533c-2.987 0-4.48 0-5.621 0.581-1.004 0.511-1.819 1.327-2.331 2.331-0.581 1.141-0.581 2.634-0.581 5.621v15.467l0.133-0.2c0.926-1.389 1.389-2.084 2.001-2.587 0.542-0.445 1.166-0.779 1.837-0.983 0.758-0.23 1.593-0.23 3.262-0.23h1.833c1.494 0 2.24 0 2.811-0.291 0.502-0.256 0.91-0.664 1.165-1.165 0.291-0.57 0.291-1.317 0.291-2.811v-11.467z"
      ></path>
      <path
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeMiterlimit="4"
        strokeWidth="3"
        d="M2.667 8.267c0-1.493 0-2.24 0.291-2.811 0.256-0.502 0.664-0.91 1.165-1.165 0.57-0.291 1.317-0.291 2.811-0.291h0.533c2.987 0 4.48 0 5.621 0.581 1.004 0.511 1.819 1.327 2.331 2.331 0.581 1.141 0.581 2.634 0.581 5.621v15.467l-0.133-0.2c-0.926-1.389-1.389-2.084-2.001-2.587-0.542-0.445-1.166-0.779-1.837-0.983-0.758-0.23-1.593-0.23-3.262-0.23h-1.833c-1.493 0-2.24 0-2.811-0.291-0.502-0.256-0.91-0.664-1.165-1.165-0.291-0.57-0.291-1.317-0.291-2.811v-11.467z"
      ></path>
    </svg>
  );
};

export const Star = () => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#ffc531"
        stroke="#ffc531"
        strokeLinejoin="miter"
        strokeLinecap="butt"
        strokeMiterlimit="4"
        strokeWidth="2.4"
        d="M19.6 10.395c0.318 0.603 0.898 1.024 1.57 1.141l7.6 1.313-5.375 5.535c-0.475 0.489-0.697 1.171-0.6 1.846l1.098 7.635-6.922-3.402-0.234-0.1c-0.476-0.169-0.996-0.169-1.473 0l-0.234 0.1-6.924 3.402 1.1-7.635c0.097-0.675-0.125-1.357-0.6-1.846l-5.377-5.535 7.602-1.313c0.672-0.116 1.252-0.538 1.57-1.141l3.6-6.822 3.6 6.822z"
      ></path>
    </svg>
  );
};

export const Logout = () => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="none"
        stroke="#121417"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeMiterlimit="4"
        strokeWidth="3.2"
        d="M20 4h1.6c2.24 0 3.36 0 4.216 0.436 0.753 0.383 1.364 0.995 1.748 1.748 0.436 0.856 0.436 1.976 0.436 4.216v11.2c0 2.24 0 3.36-0.436 4.216-0.384 0.753-0.995 1.364-1.748 1.748-0.856 0.436-1.976 0.436-4.216 0.436h-1.6"
      ></path>
      <path
        fill="none"
        stroke="#121417"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeMiterlimit="4"
        strokeWidth="3.2"
        d="M13.333 9.333l6.667 6.667M20 16l-6.667 6.667M20 16h-16"
      ></path>
    </svg>
  );
};

export const RadioButton = () => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinejoin="miter"
        strokeLinecap="butt"
        strokeMiterlimit="4"
        strokeWidth="2.67"
        d="M16 4c6.627 0 12 5.373 12 12s-5.373 12-12 12c-6.627 0-12-5.373-12-12s5.373-12 12-12z"
      ></path>
    </svg>
  );
};

export const RadioButtonOn = () => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="none"
        stroke="#f4c550"
        strokeLinejoin="miter"
        strokeLinecap="butt"
        strokeMiterlimit="4"
        strokeWidth="2.67"
        d="M16 4c6.627 0 12 5.373 12 12s-5.373 12-12 12c-6.627 0-12-5.373-12-12s5.373-12 12-12z"
      ></path>
      <path
        fill="#f4c550"
        d="M16 9.333c3.682 0 6.667 2.985 6.667 6.667s-2.985 6.667-6.667 6.667c-3.682 0-6.667-2.985-6.667-6.667s2.985-6.667 6.667-6.667z"
      ></path>
    </svg>
  );
};

export const Ukraine = () => {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#ffda44"
        d="M16 32c8.837 0 16-7.163 16-16s-7.163-16-16-16c-8.837 0-16 7.163-16 16s7.163 16 16 16z"
      ></path>
      <path
        fill="#338af3"
        d="M0 16c0-8.836 7.163-16 16-16s16 7.163 16 16z"
      ></path>
    </svg>
  );
};

export const Close = () => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeMiterlimit="4"
        strokeWidth="2.5"
        d="M24 8l-16 16"
      ></path>
      <path
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeMiterlimit="4"
        strokeWidth="2.5"
        d="M8 8l16 16"
      ></path>
    </svg>
  );
};

export const Group = () => {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#fff"
        style="fill: var(--color1, #fff)"
        d="M32 16c0 8.837-7.163 16-16 16s-16-7.163-16-16c0-8.837 7.163-16 16-16s16 7.163 16 16z"
      ></path>
      <path
        fill="#38cd3e"
        style="fill: var(--color2, #38cd3e)"
        d="M26.667 16c0 5.891-4.776 10.667-10.667 10.667s-10.667-4.776-10.667-10.667c0-5.891 4.776-10.667 10.667-10.667s10.667 4.776 10.667 10.667z"
      ></path>
    </svg>
  );
};
