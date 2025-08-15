import './FormTitle.css';

interface FormTitleProps {
  title?: string;
}

export const FormTitle = ({ title }: FormTitleProps) => {
  if (!title) return null;

  return (
    <h2 className="form-title">{title}</h2>
  );
};
