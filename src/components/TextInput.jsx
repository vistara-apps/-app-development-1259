function TextInput({ 
  label, 
  placeholder, 
  value, 
  onChange, 
  type = 'text',
  variant = 'default',
  className = '',
  ...props 
}) {
  const Component = variant === 'textarea' ? 'textarea' : 'input';
  
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-text">
          {label}
        </label>
      )}
      <Component
        type={variant === 'textarea' ? undefined : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors ${
          variant === 'textarea' ? 'resize-none h-32' : ''
        }`}
        {...props}
      />
    </div>
  );
}

export default TextInput;