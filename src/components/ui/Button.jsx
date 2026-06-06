const variants = {
  primary: 'bg-secondary hover:bg-secondary-light text-white shadow-md shadow-secondary/20',
  secondary: 'bg-primary hover:bg-primary-light text-white shadow-md shadow-primary/20',
  accent: 'bg-accent hover:bg-accent-light text-gray-900 shadow-md shadow-accent/20',
  outline: 'border-2 border-secondary text-secondary hover:bg-secondary hover:text-white',
  'outline-white': 'border-2 border-white text-white hover:bg-white hover:text-primary',
  danger: 'bg-danger hover:bg-red-600 text-white',
  ghost: 'text-gray-600 hover:bg-gray-100',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-base
        ${variants[variant]} ${sizes[size]}
        ${disabled || loading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}
        ${className}`}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin-slow" />
      )}
      {children}
    </button>
  );
}
