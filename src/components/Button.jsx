function Button({
  children,
  onClick = () => {},
  styling = "",
  disabled = false,
}) {
  return (
    <button
      className={`cursor-pointer ${styling} rounded-3xl px-2 py-1 text-sm sm:px-3 sm:py-2 sm:text-base`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
