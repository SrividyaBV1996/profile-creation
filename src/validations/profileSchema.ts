import * as Yup from "yup";

// URL validation patterns
export const URL_PATTERNS = {
  linkedin: /^(https?:\/\/)?(www\.)?linkedin\.com\/(in|company)\/[a-zA-Z0-9-]+\/?$/,
  github: /^(https?:\/\/)?(www\.)?github\.com\/[a-zA-Z0-9-]+\/?$/,
  twitter: /^(https?:\/\/)?(www\.)?(twitter\.com|x\.com)\/[a-zA-Z0-9_]+\/?$/,
} as const;

// Basic Information Validation Schema
export const basicInformationSchema = Yup.object({
  firstName: Yup.string()
    .trim()
    .required("First name is required")
    .min(2, "First Name must be at least 2 characters")
    .max(50, "First Name must not exceed 50 characters")
    .matches(
      /^[a-zA-Z\s]+$/,
      "First Name can only contain letters and spaces"
    ),

  lastName: Yup.string()
    .trim()
    .matches(
      /^[a-zA-Z\s]+$/,
      "Last Name can only contain letters and spaces"
    ),

  mobileNumber: Yup.string()
    .required("Mobile number is required")
    .matches(
      /^[6-9]\d{9}$/,
      "Please enter a valid 10-digit Indian mobile number"
    ),

  email: Yup.string()
    .required("Email is required")
    .email("Please enter a valid email address"),

  educationalQualification: Yup.string().required(
    "Educational qualification is required"
  ),

  schoolOrCollegeName: Yup.string()
    .trim()
    .required("School or College name is required"),

  gender: Yup.string().required("Gender is required"),

  occupation: Yup.string()
    .trim()
    .min(2, "Occupation must be at least 2 characters")
    .max(100, "Occupation must not exceed 100 characters")
    .matches(
      /^[a-zA-Z\s\-\/]+$/,
      "Occupation can only contain letters, spaces, hyphens, and slashes"
    ),

  bio: Yup.string()
    .trim()
    .required("Bio is required")
    .min(50, "Bio must be at least 50 characters")
    .max(500, "Bio must not exceed 500 characters"),

  // Optional fields
  profilePicture: Yup.string().nullable(),
  currentlyWorking: Yup.boolean(),
  company: Yup.string().trim(),
});

// Social Links Validation Schema
export const socialLinksSchema = Yup.object({
  linkedinLink: Yup.string()
    .url("Please enter a valid URL")
    .matches(
      URL_PATTERNS.linkedin,
      "Please enter a valid LinkedIn profile URL (e.g., https://linkedin.com/in/username)"
    )
    .nullable(),

  githubLink: Yup.string()
    .url("Please enter a valid URL")
    .matches(
      URL_PATTERNS.github,
      "Please enter a valid GitHub profile URL (e.g., https://github.com/username)"
    )
    .nullable(),

  websiteLink: Yup.string()
    .url("Please enter a valid URL")
    .nullable(),

  twitterLink: Yup.string()
    .url("Please enter a valid URL")
    .matches(
      URL_PATTERNS.twitter,
      "Please enter a valid Twitter/X profile URL (e.g., https://twitter.com/username or https://x.com/username)"
    )
    .nullable(),
});

// Type inference from schemas
export type BasicInformationValues = Yup.InferType<typeof basicInformationSchema>;
export type SocialLinksValues = Yup.InferType<typeof socialLinksSchema>;
