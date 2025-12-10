import { Step, StepLabel, Stepper } from "@mui/material";
import { useEffect, useState } from "react";
import BasicInformation from "./BasicInformation";
import SocialLinks from "./SocialLinks";
import {
  CreateEditProfileFormComponentType,
  ProfileDataType,
} from "../../types/createProfile";
import { InitialProfileData } from "../../constants";
import Preview from "../Preview";

const steps = ["Basic Information", "Social Links", "Preview"]; // Profile creation steps

const CreateEditProfileFormComponent = ({
  initialValues,
  isEdit = false
}: CreateEditProfileFormComponentType) => {
  const [activeStep, setActiveStep] = useState(0); // state to track profile creation current step
  const [profileData, setProfileData] =
    useState<ProfileDataType>(InitialProfileData); // state to store the profile data

  // update profile data when the initial value changes
  useEffect(() => {
    setProfileData(initialValues);
  }, [initialValues]);

  // function to handle the 'Next' button click
  const handleNext = (values: ProfileDataType) => {
    setActiveStep(activeStep + 1);
    setProfileData(values);
  };

  // function to handle the 'Previous' button click
  const handlePrevious = (values: ProfileDataType) => {
    setProfileData(values);
    setActiveStep(activeStep - 1);
  };

  return (
    <div className="m-auto rounded border border-black bg-white text-center p-5 flex flex-col gap-2 w-3/4">
      <p className="text-2xl font-bold text-blue-600 uppercase">
        STEP {activeStep + 1}: {steps[activeStep]}
      </p>
      <Stepper activeStep={activeStep} sx={{ mb: 4, mt: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      {activeStep === 0 && (
        <BasicInformation
          handleNext={handleNext}
          initialValues={profileData}
        />
      )}
      {activeStep === 1 && (
        <SocialLinks
          handleNext={handleNext}
          handlePrevious={handlePrevious}
          initialValues={profileData}
        />
      )}
      {activeStep === 2 && (
        <Preview profileData={profileData} handlePrevious={handlePrevious} isEdit={isEdit} />
      )}
    </div>
  );
};

export default CreateEditProfileFormComponent;
