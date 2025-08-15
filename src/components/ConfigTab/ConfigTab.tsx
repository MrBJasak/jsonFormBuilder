import { useState } from 'react';
import type { FormConfig } from '../../types/form.types';
import './ConfigTab.css';

interface ConfigTabProps {
  onConfigChange: (config: FormConfig | null) => void;
}

const defaultConfig: FormConfig = {
  title: "User Registration Form",
  fields: [
    {
      name: "name",
      type: "text",
      label: "Full Name",
      required: true,
      placeholder: "Enter your full name"
    },
    {
      name: "age",
      type: "number",
      label: "Age",
      required: true,
      min: 0,
      max: 150
    },
    {
      name: "bio",
      type: "textarea",
      label: "Bio",
      placeholder: "Tell us about yourself",
      rows: 4,
      maxLength: 500
    },
    {
      name: "subscribe",
      type: "checkbox",
      label: "Subscribe to newsletter"
    },
    {
      name: "birthdate",
      type: "date",
      label: "Birth Date"
    },
    {
      name: "gender",
      type: "radio",
      label: "Gender",
      options: ["Male", "Female", "Other"]
    }
  ],
  buttons: [
    {
      text: "Cancel",
      type: "button",
      variant: "secondary"
    },
    {
      text: "Submit",
      type: "submit",
      variant: "primary"
    }
  ]
};

export const ConfigTab = ({ onConfigChange }:ConfigTabProps) => {
  const [jsonInput, setJsonInput] = useState(JSON.stringify(defaultConfig, null, 2));
  const [error, setError] = useState<string | null>(null);

  const handleApply = () => {
    try {
      const config = JSON.parse(jsonInput) as FormConfig;
      
      for (const field of config.fields) {
        if (!field.name || !field.type || !field.label) {
          throw new Error(`Invalid field: name, type, and label are required`);
        }
        
        if (!['text', 'number', 'textarea', 'checkbox', 'date', 'radio'].includes(field.type)) {
          throw new Error(`Invalid field type: ${field.type}`);
        }

        if (field.type === 'radio' && (!field.options || !Array.isArray(field.options))) {
          throw new Error(`Radio field "${field.name}" must have options array`);
        }
      }

      if (config.buttons && Array.isArray(config.buttons)) {
        for (const button of config.buttons) {
          if (!button.text) {
            throw new Error('Button must have text property');
          }
        }
      }

      setError(null);
      onConfigChange(config);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid JSON');
      onConfigChange(null);
    }
  };

  const handleInputChange = (value: string) => {
    setJsonInput(value);
    setError(null);
  };

  return (
    <div className="config-tab">
      <div className="config-editor">
        <label htmlFor="json-input">Form Configuration (JSON):</label>
        <textarea
          id="json-input"
          value={jsonInput}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="Enter your form configuration in JSON format"
          rows={20}
        />
        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}
      </div>
      <div className="config-actions">
        <button 
          className="apply-button"
          onClick={handleApply}
        >
          Apply Configuration
        </button>
      </div>
    </div>
  );
};
