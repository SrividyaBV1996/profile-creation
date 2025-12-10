import { useAppSelector } from "../../redux/hooks";
import { ProfileDataType } from "../../types/createProfile";
import CreateEditProfileFormComponent from "../CreateEditProfileForm";

const EditProfile = () => {
  const profileData = useAppSelector(
    (state) => state.profile.profileFormValues
  ) as ProfileDataType; // get the profile data from store

  return <CreateEditProfileFormComponent initialValues={profileData} isEdit />;
};

export default EditProfile;
