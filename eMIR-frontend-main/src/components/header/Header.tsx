import { useEffect, useState } from "react";
import { ThemeMode } from "../../MainTheme";
import * as Styles from "./styles";
import { Switch } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { GetUserDTO } from "../../generated-apis";
import useApiService from "../../context-providers/ApiService";
import pfp from "../../images/pfp.webp";

interface HeaderProps {
  themeMode: ThemeMode;
  changeThemeMode: (mode: ThemeMode) => void;
}

export default function Header(props: HeaderProps): JSX.Element {
  const apiService = useApiService();
  const navigate = useNavigate();

  const [loggedInUser, setLoggedInUser] = useState<GetUserDTO>();
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [base64String, setBase64] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          const user = await apiService.userApi.getMyUserData();
          setLoggedInUser(user);
        } else {
          setLoggedInUser(undefined);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchData();
  }, [apiService.userApi, navigate]);

  useEffect(() => {
    if (
      loggedInUser &&
      loggedInUser.profilePic &&
      loggedInUser.profilePic?.length !== 0
    ) {
      setBase64(loggedInUser.profilePic);
    }
  }, [loggedInUser]);

  const handleProfileClick = () => {
    navigate("/profile");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const closeDropdown = () => {
    setIsDropdownVisible(false);
  };

  const navigateToHomePage = () => {
    navigate("/hub/0");
  };

  return (
    <Styles.MainDiv>
      <Styles.InnerDiv>
        <Styles.Logo
          src="/images/emirLogo.png"
          alt="logo"
          onClick={navigateToHomePage}
        />
        {loggedInUser && (
          <div style={{ position: "relative" }}>
            <div
              onMouseEnter={toggleDropdown}
              onMouseLeave={closeDropdown}
              style={{ position: "relative" }}
            >
              <Styles.ProfileContainer onClick={handleProfileClick}>
                <Styles.ProfilePicture
                  src={
                    base64String ? `data:image/png;base64,${base64String}` : pfp
                  }
                  alt="profile"
                />

                <Styles.UserName>{loggedInUser.name}</Styles.UserName>
              </Styles.ProfileContainer>
              {isDropdownVisible && (
                <Styles.DropdownMenu>
                  <Switch
                    checked={props.themeMode === ThemeMode.Dark}
                    onChange={(event) =>
                      props.changeThemeMode(
                        event.target.checked ? ThemeMode.Dark : ThemeMode.Light
                      )
                    }
                  />
                  <span>
                    {props.themeMode === ThemeMode.Dark ? "Dark" : "Light"}
                  </span>
                  <Styles.LogoutButton onClick={handleLogout}>
                    Logout
                  </Styles.LogoutButton>
                </Styles.DropdownMenu>
              )}
            </div>
          </div>
        )}
      </Styles.InnerDiv>
    </Styles.MainDiv>
  );
}
