import { ProfileDataType } from "./types/createProfile";

export const educationalQualifications = [
  { id: 1, label: "SSLC", value: "SSLC" },
  { id: 2, label: "PUC", value: "PUC" },
  { id: 3, label: "Under Graduate (UG)", value: "Under Graduate" },
  { id: 4, label: "Post Graduate (PG)", value: "Post Graduate" },
];

export const profileCreationFeatures = [
  {
    id: 1,
    title: "Connect with professionals",
  },
  {
    id: 2,
    title: "Showcase your work",
  },
  {
    id: 3,
    title: "Build your network",
  },
  {
    id: 4,
    title: "Share your story",
  },
];

export const InitialProfileData: ProfileDataType = {
  firstName: "",
  lastName: "",
  mobileNumber: "",
  email: "",
  educationalQualification: "",
  schoolOrCollegeName: "",
  currentlyWorking: false,
  gender: "",
  occupation: "",
  company: "",
  bio: "",
  profilePicture: null,
  linkedinLink: "",
  githubLink: "",
  websiteLink: "",
  twitterLink: ""
}