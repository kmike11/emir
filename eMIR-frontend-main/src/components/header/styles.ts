import { styled, Button } from "@mui/material";

export const MainDiv = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  position: "sticky",
  top: "0",
  width: "100%",
  height: "58px",
  zIndex: 9000,
}));

export const InnerDiv = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "5px 20px",
}));

export const Logo = styled("img")({
  width: "116px",
  height: "100%",
  cursor: "pointer",
  filter: "saturate(200%)",
});

export const ProfileContainer = styled("div")({
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
});

export const ProfilePicture = styled("img")({
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  marginRight: "10px",
});

export const UserName = styled("span")(({ theme }) => ({
  color: theme.palette.text.primary,
}));

export const DropdownMenu = styled("div")(({ theme }) => ({
  position: "absolute",
  top: "100%",
  right: 0,
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[3],
  borderRadius: "4px",
  zIndex: 1000,
  textAlign: "center",
}));

export const LogoutButton = styled(Button)(({ theme }) => ({
  color: theme.palette.error.main,
}));
