import React from 'react';
import { useFormData } from '../../hooks/useFormData';
import type { FormConfig } from '../../types/form.types';
import { FormButtons } from '../FormButtons/FormButtons';
import { FormContainer } from '../FormContainer/FormContainer';
import { FormFields } from '../FormFields/FormFields';
import { FormTitle } from '../FormTitle/FormTitle';
import { NoConfigMessage } from '../NoConfigMessage/NoConfigMessage';
import './ResultTab.css';

interface ResultTabProps {
  config: FormConfig | null;
}

export const ResultTab = ({ config }: ResultTabProps) => {
  const { formData, handleFieldChange, resetFormData } = useFormData(config);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted with data:', formData);
  };

  const handleButtonClick = (buttonText: string, buttonType: string) => {
    if (buttonType === 'submit') {
      return;
    }

    console.log(`Button clicked: ${buttonText}`);

    if (buttonText.toLowerCase().includes('cancel')) {
      resetFormData();
    }

    alert(`${buttonText} button clicked!`);
  };

  if (!config) {
    return (
      <div className="result-tab">
        <NoConfigMessage />
      </div>
    );
  }

  return (
    <div className="result-tab">
      <FormContainer onSubmit={handleSubmit}>
        <FormTitle title={config.title} />
        <FormFields 
          fields={config.fields} 
          formData={formData} 
          onFieldChange={handleFieldChange} 
        />
        <FormButtons 
          buttons={config.buttons} 
          formData={formData}
          onButtonClick={handleButtonClick} 
        />
      </FormContainer>
    </div>
  );
};
