// Componente Formulário da Tela de login

import React from 'react';

const InputCustomizado = ({ label, type, value, onChange, placeholder }) => {
    return (
        <div className="form-floating mb-3">
            <input 
                type={type} 
                className="form-control bg-transparent" 
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required
            />
            <label className="text-secondary">{label}</label>
        </div>
    );
};

export default InputCustomizado;