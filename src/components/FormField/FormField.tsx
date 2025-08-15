import React from 'react';
import type { FormField as FormFieldType } from '../../types/form.types';
import './FormField.css';

interface FormFieldProps {
  field: FormFieldType;
  value: string | number | boolean | Date;
  onChange: (value: string | number | boolean | Date) => void;
}

export const FormField = ({ field, value, onChange }:FormFieldProps) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { checked, value: inputValue } = event.target as HTMLInputElement;
    
    switch (field.type) {
      case 'checkbox':
        onChange(checked);
        break;
      case 'number':
        onChange(Number(inputValue) || 0);
        break;
      case 'date':
        onChange(inputValue);
        break;
      default:
        onChange(inputValue);
    }
  };

  const renderField = () => {
    switch (field.type) {
      case 'text':
        return (
          <input
            type="text"
            id={field.name}
            value={value as string}
            onChange={handleChange}
            placeholder={field.placeholder}
            required={field.required}
            maxLength={field.maxLength}
            minLength={field.minLength}
            className="form-input"
          />
        );

      case 'number':
        return (
          <input
            type="number"
            id={field.name}
            value={value as number}
            onChange={handleChange}
            placeholder={field.placeholder}
            required={field.required}
            min={field.min}
            max={field.max}
            step={field.step}
            className="form-input"
          />
        );

      case 'textarea':
        return (
          <textarea
            id={field.name}
            value={value as string}
            onChange={handleChange}
            placeholder={field.placeholder}
            required={field.required}
            className="form-textarea"
            rows={field.rows || 4}
            cols={field.cols}
            maxLength={field.maxLength}
            minLength={field.minLength}
            style={{ resize: field.resize || 'vertical' }}
          />
        );

      case 'checkbox':
        return (
          <div className="checkbox-wrapper">
            <input
              type="checkbox"
              id={field.name}
              checked={value as boolean}
              onChange={handleChange}
              required={field.required}
              className="form-checkbox"
            />
            <label htmlFor={field.name} className="checkbox-label">
              {field.label}
            </label>
          </div>
        );

      case 'date':
        return (
          <input
            type="date"
            id={field.name}
            value={value as string}
            onChange={handleChange}
            required={field.required}
            min={field.min}
            max={field.max}
            className="form-input"
          />
        );

      case 'radio':
        return (
          <div className="radio-group">
            {field.options?.map((option, index) => (
              <div key={index} className="radio-option">
                <input
                  type="radio"
                  id={`${field.name}_${index}`}
                  name={field.name}
                  value={option}
                  checked={value === option}
                  onChange={handleChange}
                  required={field.required}
                  className="form-radio"
                />
                <label htmlFor={`${field.name}_${index}`} className="radio-label">
                  {option}
                </label>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="form-field">
      {field.type !== 'checkbox' && (
        <label htmlFor={field.name} className="field-label">
          {field.label}
          {field.required && <span className="required-asterisk">*</span>}
        </label>
      )}
      {renderField()}
    </div>
  );
};
