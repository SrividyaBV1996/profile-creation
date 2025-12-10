import {
  GitHub,
  Language,
  LinkedIn,
  MailOutline,
  Phone,
  X,
} from "@mui/icons-material";
import { ContactCardType, ContactItem } from "../../types/createProfile";

// list of contact information
const ContactCard = ({ profileData }: ContactCardType) => {
  const contactList: ContactItem[] = [
    { id: 1, field: "mobileNumber", icon: <Phone />, isLink: false },
    { id: 4, field: "email", icon: <MailOutline />, isLink: false },
    { id: 2, field: "linkedinLink", icon: <LinkedIn />, isLink: true },
    { id: 3, field: "githubLink", icon: <GitHub />, isLink: true },
    { id: 4, field: "websiteLink", icon: <Language />, isLink: true },
    { id: 4, field: "twitterLink", icon: <X />, isLink: true },
  ];

  return (
    <div className="flex flex-col gap-4 text-start border-2 rounded-md p-4">
      <p className="font-bold text-lg">Contact Information</p>
      <div className="grid grid-cols-12 gap-4">
        {contactList?.map((contact) => {
          const value = profileData[contact?.field];
          return (
            value && (
              <div
                key={contact?.id}
                className="col-span-6 flex gap-2 items-center"
              >
                {contact?.icon}
                {contact?.isLink ? (
                  <a
                    href={value as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {value}
                  </a>
                ) : (
                  <p>{value}</p>
                )}
              </div>
            )
          );
        })}
      </div>
    </div>
  );
};

export default ContactCard;
