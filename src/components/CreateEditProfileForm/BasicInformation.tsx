import {
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";
import { Form, Formik } from "formik";
import { educationalQualifications } from "../../constants";
import { BasicInformationType } from "../../types/createProfile";
import { useAppDispatch } from "../../redux/hooks";
import { useImageUpload } from "../../hooks/useImageUpload";
import {
  basicInformationSchema,
  BasicInformationValues,
} from "../../validations";
import GenderField from "../common/GenderField";
import ProfileImageUpload from "../common/ProfileImageUpload";
import TextFieldComponent from "../common/TextField";
import SelectField from "../common/SelectField";

const BasicInformation = ({
  handleNext,
  initialValues,
}: BasicInformationType) => {
  const dispatch = useAppDispatch();
  const { imagePreview, handleImageUpload, handleRemoveImage } = useImageUpload(
    initialValues?.profilePicture,
    dispatch
  );

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={basicInformationSchema}
      onSubmit={handleNext}
      enableReinitialize
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        setFieldValue,
        handleBlur,
      }) => {
        const handleWorkingStatusChange = (
          e: React.ChangeEvent<HTMLInputElement>
        ) => {
          const isChecked = e.target.checked;
          setFieldValue("currentlyWorking", isChecked);

          if (!isChecked) {
            setFieldValue("occupation", "");
            setFieldValue("company", "");
          }
        };

        return (
          <Form>
            <div className="grid grid-cols-12 gap-4">
              <ProfileImageUpload
                imagePreview={imagePreview}
                onImageUpload={(e) => handleImageUpload(e, setFieldValue)}
                onRemoveImage={() => handleRemoveImage(setFieldValue)}
              />

              <TextFieldComponent<BasicInformationValues>
                name="firstName"
                label="First Name"
                placeholder="Enter your first name"
                required
                value={values.firstName}
                onChange={handleChange}
                touched={touched}
                errors={errors}
              />

              <TextFieldComponent<BasicInformationValues>
                name="lastName"
                label="Last Name"
                placeholder="Enter your last name"
                value={values.lastName || ""}
                onChange={handleChange}
                touched={touched}
                errors={errors}
              />

              <TextFieldComponent<BasicInformationValues>
                name="mobileNumber"
                label="Mobile number"
                placeholder="Enter your mobile number"
                required
                value={values.mobileNumber}
                onChange={handleChange}
                touched={touched}
                errors={errors}
              />

              <TextFieldComponent<BasicInformationValues>
                name="email"
                label="Email Address"
                placeholder="Enter your email address"
                required
                value={values.email}
                onChange={handleChange}
                touched={touched}
                errors={errors}
              />

              <SelectField<BasicInformationValues>
                name="educationalQualification"
                label="Educational Qualification"
                placeholder="Select your educational qualification"
                required
                value={values.educationalQualification}
                onChange={handleChange}
                touched={touched}
                errors={errors}
                options={educationalQualifications}
              />

              <TextFieldComponent<BasicInformationValues>
                name="schoolOrCollegeName"
                label="School/College Name"
                placeholder="School/College you studied in"
                required
                value={values.schoolOrCollegeName}
                onChange={handleChange}
                touched={touched}
                errors={errors}
              />

              <div className="col-span-6 text-start">
                <FormControlLabel
                  control={
                    <Checkbox
                      name="currentlyWorking"
                      checked={values.currentlyWorking || false}
                      onChange={handleWorkingStatusChange}
                    />
                  }
                  label="Currently Working"
                />
              </div>

              <GenderField
                value={values.gender}
                onChange={handleChange}
                onBlur={handleBlur}
                touched={touched}
                errors={errors}
              />

              {values.currentlyWorking && (
                <div className="col-span-12 flex flex-row gap-4 text-start">
                  <div className="w-1/2">
                    <Typography variant="subtitle1" className="mb-1 block">
                      Occupation
                    </Typography>
                    <TextField
                      fullWidth
                      name="occupation"
                      value={values.occupation || ""}
                      onChange={handleChange}
                      placeholder="What is your designation"
                    />
                  </div>
                  <div className="w-1/2">
                    <Typography variant="subtitle1" className="mb-1 block">
                      Company
                    </Typography>
                    <TextField
                      fullWidth
                      name="company"
                      value={values.company || ""}
                      onChange={handleChange}
                      placeholder="Where do you work"
                    />
                  </div>
                </div>
              )}

              <TextFieldComponent<BasicInformationValues>
                name="bio"
                label="Tell us about yourself"
                placeholder="Tell us about yourself"
                required
                value={values.bio}
                onChange={handleChange}
                touched={touched}
                errors={errors}
                multiline
                minRows={3}
                maxRows={10}
                colSpan="col-span-12"
              />
            </div>

            <div className="mt-6 flex justify-end">
              <Button variant="contained" color="primary" type="submit">
                Next
              </Button>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

export default BasicInformation;
