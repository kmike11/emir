import React from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
  Outlet,
} from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { CssBaseline } from "@mui/material";
import WelcomePage from "./pages/welcome-page/WelcomePage";
import TeamPage from "./pages/team-page/TeamPage";
import MemberPage from "./pages/member-page/MemberPage";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Sidebar from "./components/Sidebar/SideBar";
import { HubPage } from "./pages/hub-page/HubPage";
import ProfilePage from "./pages/profile-page/ProfilePage";
import { ThemeMode, selectTheme } from "./MainTheme";
import { AppPageDiv } from "./appStyle";

export default function App(): JSX.Element {
  const [selectedTheme, setSelectedTheme] = React.useState<ThemeMode>(
    ThemeMode.Dark
  );

  const [mainTheme, setMainTheme] = React.useState(
    createTheme(selectTheme(selectedTheme))
  );

  function changeThemeMode(mode: ThemeMode) {
    setSelectedTheme(mode);
    setMainTheme(createTheme(selectTheme(mode)));
  }

  const ProtectedRoute: React.FC = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      // Redirect to the welcome page if not logged in
      return <Navigate to="/" replace />;
    }

    return <Outlet />; // Renders child routes if logged in
  };

  return (
    <ThemeProvider theme={mainTheme}>
      <CssBaseline />
      <Typography component={"span"} color="textPrimary">
        <AppPageDiv>
          <BrowserRouter>
            <Header
              themeMode={selectedTheme}
              changeThemeMode={changeThemeMode}
            />
            <Routes>
              <Route path="/" element={<WelcomePage />} />
              {/* Wrap protected routes within a Route that uses ProtectedRoute as its element */}
              <Route element={<ProtectedRoute />}>
                <Route
                  path="/team/:teamId"
                  element={
                    <>
                      <Sidebar />
                      <TeamPage />
                    </>
                  }
                />
                <Route
                  path="/member/:userId"
                  element={
                    <>
                      <Sidebar />
                      <MemberPage />
                    </>
                  }
                />
                <Route
                  path="/hub/:tabIndex"
                  element={
                    <>
                      <Sidebar />
                      <HubPage />
                    </>
                  }
                />
                <Route
                  path="/profile/"
                  element={
                    <>
                      <Sidebar />
                      <ProfilePage />
                    </>
                  }
                />
                <Route
                  path="/profile/:userId"
                  element={
                    <>
                      <Sidebar />
                      <ProfilePage />
                    </>
                  }
                />
              </Route>
              {/* Default route, redirect to welcome page */}
              <Route path="*" element={<Navigate replace to="/" />} />
            </Routes>
            <Footer />
          </BrowserRouter>
        </AppPageDiv>
      </Typography>
    </ThemeProvider>
  );
}
