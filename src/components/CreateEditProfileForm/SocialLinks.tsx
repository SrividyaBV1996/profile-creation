import { Button } from "@mui/material";
import { Form, Formik } from "formik";
import { SocialLinksType } from "../../types/createProfile";
import { socialLinksSchema, SocialLinksValues } from "../../validations";
import TextFieldComponent from "../common/TextField";

// Configuration for social link fields
const SOCIAL_FIELDS = [
  {
    name: "linkedinLink" as const,
    label: "LinkedIn Profile",
    placeholder: "linkedin.com/in/username",
  },
  {
    name: "githubLink" as const,
    label: "GitHub Link",
    placeholder: "github.com/username",
  },
  {
    name: "websiteLink" as const,
    label: "Website Link",
    placeholder: "yourwebsite.com",
  },
  {
    name: "twitterLink" as const,
    label: "Twitter Handler",
    placeholder: "@username",
  },
] as const;

const SocialLinks = ({
  handleNext,
  handlePrevious,
  initialValues,
}: SocialLinksType) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={socialLinksSchema}
      onSubmit={handleNext}
    >
      {({ values, handleChange, touched, errors }) => (
        <Form>
          <div className="grid grid-cols-12 gap-4">
            {SOCIAL_FIELDS.map((field) => (
              <TextFieldComponent<SocialLinksValues>
                key={field.name}
                name={field.name}
                label={field.label}
                placeholder={field.placeholder}
                value={values[field.name] || ""}
                onChange={handleChange}
                touched={touched}
                errors={errors}
              />
            ))}
          </div>

          <div className="mt-6 flex justify-end gap-4">
            <Button
              variant="contained"
              color="primary"
              onClick={() => handlePrevious(values)}
              type="button"
            >
              Previous
            </Button>
            <Button variant="contained" color="primary" type="submit">
              Next
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default SocialLinks;