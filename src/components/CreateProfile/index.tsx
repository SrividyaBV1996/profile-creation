import { InitialProfileData } from "../../constants";
import CreateEditProfileFormComponent from "../CreateEditProfileForm";

const CreateProfile = () => {
  return <CreateEditProfileFormComponent initialValues={InitialProfileData} />;
};

export default CreateProfile;
