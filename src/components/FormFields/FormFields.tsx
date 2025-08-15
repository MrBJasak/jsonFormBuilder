import { FormField } from '../FormField/FormField';
import type { FormField as FormFieldType, FormData } from '../../types/form.types';
import './FormFields.css';

interface FormFieldsProps {
  fields: FormFieldType[];
  formData: FormData;
  onFieldChange: (fieldName: string, value: string | number | boolean | Date) => void;
}

export const FormFields = ({ fields, formData, onFieldChange }: FormFieldsProps) => {
  if (!fields || fields.length === 0) {
    return (
      <div className="no-fields-message">
        <p>No fields configured for this form.</p>
      </div>
    );
  }

  return (
    <div className="form-fields">
      {fields.map((field, index) => (
        <FormField
          key={`${field.name}-${index}`}
          field={field}
          value={formData[field.name] || ''}
          onChange={(value) => onFieldChange(field.name, value)}
        />
      ))}
    </div>
  );
};
