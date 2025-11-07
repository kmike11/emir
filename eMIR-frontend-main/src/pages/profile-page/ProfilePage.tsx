import React, { useEffect, useState } from "react";
import {
  Container,
  Avatar,
  Typography,
  Button,
  Box,
  Snackbar,
  Alert,
  AlertColor,
  TextField,
} from "@mui/material";
import useApiService from "../../context-providers/ApiService";
import { GetUserDTO } from "../../generated-apis";
import { GetTeamDTO } from "../../generated-apis";
import { LoginDTO } from "../../generated-apis";
import { useNavigate, useParams } from "react-router-dom";

const ProfilePage: React.FC = () => {
  const apiService = useApiService();
  const { userId } = useParams<{ userId: string }>();

  const [loggedInUser, setLoggedInUser] = useState<GetUserDTO>();
  const [team] = useState<GetTeamDTO>();
  const [oldPassword, setOldPassword] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [repeatPassword, setRepeatPassword] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [base64String, setBase64] = useState<string>("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] =
    useState<AlertColor>("success");

  const navigate = useNavigate();
  const navigateToHome = () => {
    navigate(`/hub/0`);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          let user: GetUserDTO;
          user = await apiService.userApi.getMyUserData();

          if (userId && user.role !== "admin") {
            navigateToHome();
          }

          if (userId && user.role === "admin") {
            user = await apiService.userApi.getUserById(userId);
          }
          setLoggedInUser(user);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchData();
  }, [apiService.userApi, userId]);

  useEffect(() => {
    if (loggedInUser && loggedInUser.profilePic) {
      setImage(null);
      setBase64(loggedInUser.profilePic);
    }
  }, [loggedInUser]);

  function handleDragEnter(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
  }

  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
  }

  function handleDragLeave(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    setImage(file);
    convertToBase64(file);
  }

  function convertToBase64(file: File | null) {
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (!event || !event.target) {
        return;
      }

      const base64String = event.target.result as string;
      const trimmedBase64 = base64String.substring(
        base64String.indexOf(",") + 1
      );
      setBase64(trimmedBase64);
    };
    reader.readAsDataURL(file);
  }

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    // Allow editing for all fields if logged-in user is admin
    if (loggedInUser?.role === "admin") {
      setLoggedInUser((prevUser) => ({
        ...prevUser,
        [name]: value,
      }));
    } else {
      switch (name) {
        case "oldPassword":
          setOldPassword(value);
          break;
        case "password":
          setPassword(value);
          break;
        case "repeatPassword":
          setRepeatPassword(value);
          break;
        default:
          setLoggedInUser((prevUser) => ({
            ...prevUser,
            [name]: value,
          }));
          break;
      }
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const isPasswordChangeAttempted = oldPassword || password || repeatPassword;

    if (isPasswordChangeAttempted) {
      if (password !== repeatPassword) {
        showSnackbar("New passwords do not match.", "error");
        return;
      }

      const loginDto: LoginDTO = {
        email: loggedInUser?.email ?? "",
        password: oldPassword,
      };

      try {
        const token = await apiService.userApi.login(loginDto);
        if (!token) {
          showSnackbar("Failed to verify old password.", "error");
          throw new Error("Failed to verify old password.");
        }
        await apiService.userApi.changePassword({
          userId: loggedInUser?.userId,
          email: loggedInUser?.email ?? "",
          oldPassword: oldPassword,
          newPassword: password,
        });

        setPassword("");
        setRepeatPassword("");
        setOldPassword("");
      } catch (error) {
        console.error("Password change failed:", error);
        showSnackbar(
          "Failed to change password. Please check your old password and try again.",
          "error"
        );
        return;
      }
    }

    try {
      // Only update other details if password change was not attempted or was successful
      if (
        !isPasswordChangeAttempted ||
        (isPasswordChangeAttempted && password === repeatPassword)
      ) {
        await apiService.userApi.updateUser({
          userId: loggedInUser?.userId,
          name: loggedInUser?.name,
          email: loggedInUser?.email,
          phoneNumber: loggedInUser?.phoneNumber,
          profilePic: base64String,
        });
      }

      const updatedUser = await apiService.userApi.getMyUserData();
      setLoggedInUser(updatedUser);

      navigateToHome();

      showSnackbar("Successfully updated!", "success");
    } catch (error) {
      console.error("User update error:", error);
      showSnackbar("Failed to update user details.", "error");
    }
  };

  const handleSnackbarClose = (
    _event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };

  const showSnackbar = (message: string, severity: "success" | "error") => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          padding: "20px",
        }}
      >
        <div
          style={{
            border: "2px dashed #ccc",
            padding: "20px",
            borderRadius: "10px",
            width: "100%",
          }}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <Typography variant="body1" align="center" gutterBottom>
            Drag & Drop to upload a profile picture
          </Typography>
        </div>

        {(image || base64String) && (
          <Avatar
            src={
              image
                ? URL.createObjectURL(image)
                : `data:image/png;base64,${base64String}`
            }
            alt="Profile Picture"
            sx={{ width: 150, height: 150 }}
          />
        )}

        <Typography variant="h4">{loggedInUser?.name}</Typography>

        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <TextField
            fullWidth
            margin="normal"
            label="Name"
            name="name"
            value={loggedInUser?.name || ""}
            onChange={handleInputChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Email"
            name="email"
            value={loggedInUser?.email || ""}
            onChange={handleInputChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Phone Number"
            name="phoneNumber"
            value={loggedInUser?.phoneNumber || ""}
            onChange={handleInputChange}
          />

          <>
            <TextField
              fullWidth
              margin="normal"
              label="Old Password"
              name="oldPassword"
              type="password"
              value={oldPassword}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="New Password"
              name="password"
              type="password"
              value={password}
              onChange={handleInputChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Repeat New Password"
              name="repeatPassword"
              type="password"
              value={repeatPassword}
              onChange={handleInputChange}
            />
          </>

          <Button
            variant="contained"
            color="primary"
            type="submit"
            style={{ margin: "20px auto", display: "block" }}
          >
            Update
          </Button>
        </form>

        {team && (
          <Typography variant="body1" gutterBottom>
            Enrolled Team: {team.name}
          </Typography>
        )}
      </Box>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ProfilePage;
