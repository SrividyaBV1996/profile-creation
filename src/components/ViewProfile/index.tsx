import { useAppSelector } from "../../redux/hooks";
import { ProfileDataType } from "../../types/createProfile";
import Preview from "../Preview";

const ViewProfile = () => {
  const profileData = useAppSelector((state) => state.profile.profileFormValues) as ProfileDataType; // get the profile data from the store
  
  return (
    <div className="m-auto rounded border border-black bg-white text-center p-5 flex flex-col gap-2 w-3/4">
    {profileData && (
      <Preview profileData={profileData} isView />
    )}
    </div>
  )
}

export default ViewProfile;