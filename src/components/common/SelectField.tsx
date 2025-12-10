import { FormHelperText, MenuItem, Select, Typography } from "@mui/material";
import { FormikErrors, FormikTouched } from "formik";

interface SelectOption {
  label: string;
  value: string;
}

interface SelectFieldProps<T = any> {
  name: keyof T & string;
  label: string;
  placeholder: string;
  required?: boolean;
  value: string;
  onChange: (e: any) => void;
  touched: FormikTouched<T>;
  errors: FormikErrors<T>;
  options: SelectOption[];
  colSpan?: string;
  disabled?: boolean;
}

const SelectField = <T,>({
  name,
  label,
  placeholder,
  required = false,
  value,
  onChange,
  touched,
  errors,
  options,
  colSpan = "col-span-6",
  disabled = false,
}: SelectFieldProps<T>) => {
  const hasError = touched[name] && Boolean(errors[name]);
  const errorMessage = touched[name] && errors[name];

  return (
    <div className={`${colSpan} text-start`}>
      <Typography variant="subtitle1" className="mb-1 block">
        {label}
        {required && <span className="!text-red">*</span>}
      </Typography>
      <Select
        name={name}
        value={value || ""}
        onChange={onChange}
        fullWidth
        displayEmpty
        disabled={disabled}
        error={hasError}
        MenuProps={{
          anchorOrigin: { vertical: "bottom", horizontal: "left" },
          transformOrigin: { vertical: "top", horizontal: "left" },
          disablePortal: false,
          marginThreshold: 0,
          PaperProps: {
            style: {
              maxHeight: 300,
              marginTop: "8px",
            },
          },
        }}
      >
        <MenuItem value="" disabled>
          {placeholder}
        </MenuItem>
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {hasError && (
        <FormHelperText className="!ml-0 !text-red-600">
          {errorMessage as string}
        </FormHelperText>
      )}
    </div>
  );
};

export default SelectField;