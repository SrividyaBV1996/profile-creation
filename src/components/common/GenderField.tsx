import { FormControlLabel, FormHelperText, Radio, RadioGroup } from "@mui/material";
import { FormikErrors, FormikTouched } from "formik";
import { BasicInformationValues } from "../../validations";

interface GenderFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  touched: FormikTouched<BasicInformationValues>;
  errors: FormikErrors<BasicInformationValues>;
}

const GenderField = ({ value, onChange, onBlur, touched, errors }: GenderFieldProps) => (
  <div className="col-span-6 text-start">
    <div className="flex items-center gap-4">
      <span className="whitespace-nowrap">
        Gender<span className="!text-red">*</span>
      </span>
      <RadioGroup
        name="gender"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        row
      >
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="female" control={<Radio />} label="Female" />
      </RadioGroup>
    </div>
    {touched.gender && errors.gender && (
      <FormHelperText error sx={{ marginLeft: 0 }}>
        {errors.gender}
      </FormHelperText>
    )}
  </div>
);


export default GenderField