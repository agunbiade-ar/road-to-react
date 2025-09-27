import React from 'react';

const Button = ({ action, className, children }) => {
  return (
    <div>
      <button type='button' onClick={action} className={className}>
        {children}
      </button>
    </div>
  );
};

export default Button;
