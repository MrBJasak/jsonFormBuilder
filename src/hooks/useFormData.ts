import { useEffect, useState } from 'react';
import type { FormConfig, FormData } from '../types/form.types';

export const useFormData = (config: FormConfig | null) => {
  const [formData, setFormData] = useState<FormData>({});

  useEffect(() => {
    if (config) {
      const initialData: FormData = {};
      config.fields.forEach(field => {
        switch (field.type) {
          case 'checkbox':
            initialData[field.name] = field.defaultValue || false;
            break;
          case 'number':
            initialData[field.name] = field.defaultValue || 0;
            break;
          case 'radio':
            initialData[field.name] = field.defaultValue || (field.options?.[0] || '');
            break;
          default:
            initialData[field.name] = field.defaultValue || '';
        }
      });
      setFormData(initialData);
    }
  }, [config]);

  const handleFieldChange = (fieldName: string, value: string | number | boolean | Date) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const resetFormData = () => {
    if (config) {
      const initialData: FormData = {};
      config.fields.forEach(field => {
        switch (field.type) {
          case 'checkbox':
            initialData[field.name] = false;
            break;
          case 'number':
            initialData[field.name] = 0;
            break;
          case 'radio':
            initialData[field.name] = field.options?.[0] || '';
            break;
          default:
            initialData[field.name] = '';
        }
      });
      setFormData(initialData);
    }
  };

  return {
    formData,
    handleFieldChange,
    resetFormData
  };
};
