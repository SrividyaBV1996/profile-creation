import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle } from "@mui/icons-material";
import { CircularProgress } from "@mui/material";

const ProfileSuccess = () => {
  const [countdown, setCountdown] = useState(3);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isEdit = searchParams.get("isEdit") === 'true';

  // timer for 3 seconds
  useEffect(() => {
    // Countdown timer
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) { 
          clearInterval(timer); // after 3 seconds clear the interval and navigate to view profile page
          navigate("/view-profile");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[100vh] p-4 text-center">
      <CheckCircle
        sx={{
          fontSize: 80,
          color: "success.main",
          marginBottom: 3,
        }}
      />
      <p className="font-bold text-3xl">Profile {isEdit ? "Updated" : "Created"} Successfully!</p>
      <p className="font-medium text-xl mt-3">
        Your profile has been successfully {isEdit ? "updated" : "created"}.
      </p>
      <p className="font-normal text-lg mt-2">
        You will be redirected to your profile page in
      </p>
      <div className="mt-3 flex flex-col items-center">
        <CircularProgress
          variant="determinate"
          value={(3 - countdown) * 33.33}
          size={60}
          thickness={4}
        />
        <p className="absolute mt-3 font-bold text-3xl">{countdown}</p>
      </div>
      <p className="mt-1">seconds</p>
    </div>
  );
};

export default ProfileSuccess;
