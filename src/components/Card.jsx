function Card({ children, className = '', ...props }) {
  return (
    <div 
      className={`bg-surface rounded-lg p-6 shadow-card card-hover ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;