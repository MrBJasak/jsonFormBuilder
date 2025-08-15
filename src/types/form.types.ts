// Bazowy interfejs dla wszystkich pól
interface BaseFormField {
  name: string;
  label: string;
  required?: boolean;
}

// Interfejs dla pola tekstowego
interface TextFormField extends BaseFormField {
  type: 'text';
  placeholder?: string;
  defaultValue?: string;
  maxLength?: number;
  minLength?: number;
}

// Interfejs dla pola liczbowego
interface NumberFormField extends BaseFormField {
  type: 'number';
  placeholder?: string;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
}

// Interfejs dla pola textarea
interface TextareaFormField extends BaseFormField {
  type: 'textarea';
  placeholder?: string;
  defaultValue?: string;
  rows?: number;
  cols?: number;
  maxLength?: number;
  minLength?: number;
  resize?: 'none' | 'both' | 'horizontal' | 'vertical';
}

// Interfejs dla pola checkbox
interface CheckboxFormField extends BaseFormField {
  type: 'checkbox';
  defaultValue?: boolean;
}

// Interfejs dla pola daty
interface DateFormField extends BaseFormField {
  type: 'date';
  defaultValue?: string;
  min?: string;
  max?: string;
}

// Interfejs dla pola radio
interface RadioFormField extends BaseFormField {
  type: 'radio';
  options: string[];
  defaultValue?: string;
}

export type FormField = 
  | TextFormField 
  | NumberFormField 
  | TextareaFormField 
  | CheckboxFormField 
  | DateFormField 
  | RadioFormField;

export interface FormButton {
  text: string;
  type?: FormButtonTypes;
  variant?: FormButtonVariants;
}

export interface FormConfig {
  title?: string;
  fields: FormField[];
  buttons: FormButton[];
}

export interface FormData {
  [key: string]: string | number | boolean | Date;
}

export type FormFieldTypes = 'text' | 'number' | 'textarea' | 'checkbox' | 'date' | 'radio';

export type FormButtonTypes = 'button' | 'submit' | 'reset';

export type FormButtonVariants = 'primary' | 'secondary' | 'danger';
