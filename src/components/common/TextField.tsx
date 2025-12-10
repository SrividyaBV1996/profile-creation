import { TextField, Typography } from "@mui/material";
import { FormikErrors, FormikTouched } from "formik";

interface TextFieldComponentProps<T = any> {
  name: keyof T & string;
  label: string;
  placeholder: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  touched: FormikTouched<T>;
  errors: FormikErrors<T>;
  multiline?: boolean;
  minRows?: number;
  maxRows?: number;
  colSpan?: string;
  type?: string;
  disabled?: boolean;
  id?: string;
}

const TextFieldComponent = <T,>({
  name,
  label,
  placeholder,
  required = false,
  value,
  onChange,
  touched,
  errors,
  multiline = false,
  minRows,
  maxRows,
  colSpan = "col-span-6",
  type = "text",
  disabled = false,
  id,
}: TextFieldComponentProps<T>) => {
  const fieldId = id || name;
  const hasError = touched[name] && Boolean(errors[name]);
  const errorMessage = touched[name] && errors[name];

  return (
    <div className={`${colSpan} text-start`}>
      <Typography 
        variant="subtitle1" 
        className="mb-1 block" 
        component="label" 
        htmlFor={fieldId}
      >
        {label}
        {required && <span className="!text-red">*</span>}
      </Typography>
      <TextField
        fullWidth
        id={fieldId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        error={hasError}
        helperText={errorMessage as string}
        placeholder={placeholder}
        multiline={multiline}
        minRows={minRows}
        maxRows={maxRows}
        disabled={disabled}
        slotProps={{
          formHelperText: {
            sx: { marginLeft: 0 },
          },
        }}
      />
    </div>
  );
};

export default TextFieldComponent;