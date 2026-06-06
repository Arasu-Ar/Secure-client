import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, id, type = 'text', className = '', ...props }, ref) => {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1.5">
          {label}
        </label>
      )}
      {type === 'textarea' ? (
        <textarea
          ref={ref}
          id={id}
          rows={4}
          className={`w-full px-4 py-2.5 border rounded-lg text-sm transition-base focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary
            ${error ? 'border-danger' : 'border-gray-300'}`}
          {...props}
        />
      ) : type === 'select' ? (
        <select
          ref={ref}
          id={id}
          className={`w-full px-4 py-2.5 border rounded-lg text-sm transition-base focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary bg-white
            ${error ? 'border-danger' : 'border-gray-300'}`}
          {...props}
        />
      ) : (
        <input
          ref={ref}
          id={id}
          type={type}
          className={`w-full px-4 py-2.5 border rounded-lg text-sm transition-base focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary
            ${error ? 'border-danger' : 'border-gray-300'}`}
          {...props}
        />
      )}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
