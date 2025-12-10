import { JSX } from "react";

export interface ProfileDataType {
  firstName: string;
  lastName: string;
  mobileNumber: string;
  email: string;
  educationalQualification: string;
  schoolOrCollegeName: string;
  currentlyWorking: boolean;
  gender: string;
  occupation?: string;
  company?: string;
  bio: string;
  profilePicture: string | null;
  linkedinLink: string;
  githubLink: string;
  websiteLink: string;
  twitterLink: string;
}

export interface BasicInformationType {
  handleNext: (values: ProfileDataType) => void;
  initialValues: ProfileDataType;
}

export interface SocialLinksType {
  handleNext: (values: ProfileDataType) => void;
  handlePrevious: (values: ProfileDataType) => void;
  initialValues: ProfileDataType;
}

export interface PreviewType {
  profileData: ProfileDataType;
  handlePrevious?: (values: ProfileDataType) => void;
  isView?: boolean;
  isEdit?: boolean;
}

export interface PreviewHeaderType {
  profileData: ProfileDataType;
}

export interface ContactCardType {
  profileData: ProfileDataType;
}

type ContactField = keyof ProfileDataType;

export interface ContactItem {
  id: number;
  field: ContactField;
  icon: JSX.Element;
  isLink: boolean;
}

export interface CreateEditProfileFormComponentType {
  initialValues: ProfileDataType;
  isEdit?: boolean;
}

export interface ToastMessageProps {
  isOpen: boolean,
  message: string,
  severity: 'success' | 'info' | 'warning' | 'error'
}

export interface ProfileImageUploadProps {
  imagePreview: string | null;
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveImage: () => void;
}