import type { FormButton, FormData } from '../../types/form.types';
import './FormButtons.css';

interface FormButtonsProps {
  buttons?: FormButton[];
  formData: FormData;
  onButtonClick: (buttonText: string, buttonType: string) => void;
}

export const FormButtons = ({ buttons, formData, onButtonClick }: FormButtonsProps) => {
  if (!buttons || buttons.length === 0) {
    return null;
  }

  const handleButtonClick = (button: FormButton) => {
    if (button.type === 'submit') {
      alert(`Form submitted! ${JSON.stringify(formData, null, 2)}`); 
    }
      
    onButtonClick(button.text, button.type || 'button');
  };

  return (
    <div className="form-buttons">
      {buttons.map((button, index) => (
        <button
          key={index}
          type={button.type || 'button'}
          className={`form-button ${button.variant || 'secondary'}`}
          onClick={() => handleButtonClick(button)}
        >
          {button.text}
        </button>
      ))}
    </div>
  );
};
