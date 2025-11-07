import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Button,
  TextField,
  Typography,
  Grid,
  Paper,
  Container,
  Snackbar,
  Alert,
} from "@mui/material";
import { MainDiv } from "./styles";
import useApiService from "../../context-providers/ApiService";
import { LoginDTO, RegisterUserDTO } from "../../generated-apis";

export default function WelcomePage(): JSX.Element {
  const [loginDto, setLoginDto] = useState<LoginDTO>({
    email: "",
    password: "",
  });
  const [registerUserDto, setRegisterUserDto] = useState<RegisterUserDTO>({
    name: "",
    email: "",
    password: "",
  });
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [isLoginFormVisible, setIsLoginFormVisible] = useState(true);
  const [error, setError] = useState("");
  const [showError, setShowError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const apiService = useApiService();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          await apiService.userApi.getMyUserData();
          navigate("/hub/0");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        localStorage.removeItem("token");
      }
    };

    fetchData();
  }, [apiService.userApi, navigate]);

  const isValidEmail = (email: string | null | undefined) => {
    const regex = /^\S+@\S+\.\S+$/;
    if (email) {
      return regex.test(email);
    }
  };

  const handleEmailBlur = () => {
    if (
      (isValidEmail(loginDto.email) && isLoginFormVisible) ||
      (isValidEmail(registerUserDto.email) && !isLoginFormVisible)
    ) {
      setEmailError(false);
    } else {
      setEmailError(true);
    }
  };

  const handleLogin = async () => {
    if (!isValidEmail(loginDto.email)) {
      setError("Please enter a valid email address.");
      setShowError(true);
      return;
    }

    try {
      const token = await apiService.userApi.login(loginDto);
      localStorage.setItem("token", token.token ?? "");
      navigate("/hub/0");
    } catch (error) {
      setError("Login error. Please check your credentials.");
      setShowError(true);
    }
  };

  const handleSignUp = async () => {
    if (!isValidEmail(registerUserDto.email)) {
      setError("Please enter a valid email address.");
      setShowError(true);
      return;
    }

    try {
      await apiService.userApi.registerUser(registerUserDto);
      setRegistrationSuccess(true);
      setIsLoginFormVisible(true);
      loginDto.email = registerUserDto.email;
    } catch (error) {
      setError("User registration error. Please try again.");
      setShowError(true);
    }
  };

  const handleLoginInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginDto((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSignUpInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRegisterUserDto((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const toggleForm = () => {
    setIsLoginFormVisible((prevValue) => !prevValue);
  };

  const closeErrorSnackbar = () => setShowError(false);

  return (
    <MainDiv>
      <Container maxWidth="xs">
        <Paper elevation={3} style={{ padding: 20 }}>
          <Typography variant="h5" align="center" gutterBottom>
            Welcome
          </Typography>

          {isLoginFormVisible ? (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  value={loginDto.email}
                  onChange={handleLoginInputChange}
                  onBlur={handleEmailBlur}
                  error={emailError}
                  helperText={emailError && "Please enter a valid email."}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Password"
                  name="password"
                  type="password"
                  value={loginDto.password}
                  onChange={handleLoginInputChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleLogin}
                  fullWidth
                >
                  Login
                </Button>
              </Grid>
            </Grid>
          ) : (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Name"
                  name="name"
                  value={registerUserDto.name}
                  onChange={handleSignUpInputChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  value={registerUserDto.email}
                  onChange={handleSignUpInputChange}
                  onBlur={handleEmailBlur}
                  error={emailError}
                  helperText={emailError && "Please enter a valid email."}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Password"
                  name="password"
                  type="password"
                  value={registerUserDto.password}
                  onChange={handleSignUpInputChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handleSignUp}
                  fullWidth
                >
                  Sign Up
                </Button>
              </Grid>
            </Grid>
          )}

          <Button
            variant="outlined"
            color="primary"
            onClick={() => {
              toggleForm();
              setEmailError(false);
              handleEmailBlur();
            }}
            style={{ marginTop: 30 }}
            fullWidth
          >
            {isLoginFormVisible ? "Sign Up" : "Login"}
          </Button>
        </Paper>
        {/* Registration Success Snackbar */}
        <Snackbar
          open={registrationSuccess}
          autoHideDuration={6000}
          onClose={() => setRegistrationSuccess(false)}
        >
          <Alert
            onClose={() => setRegistrationSuccess(false)}
            severity="success"
          >
            Registration Successful!
          </Alert>
        </Snackbar>

        {/* Error Snackbar */}
        <Snackbar
          open={showError}
          autoHideDuration={6000}
          onClose={closeErrorSnackbar}
        >
          <Alert onClose={closeErrorSnackbar} severity="error">
            {error}
          </Alert>
        </Snackbar>
      </Container>
    </MainDiv>
  );
}
