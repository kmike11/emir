import { Button, styled } from "@mui/material";

export const ContentWrapperDiv = styled("div")({
  top: "0",
  display: "flex",
  flexDirection: "column",
  alignContent: "center",
  alignSelf: "center",
  width: "100%",
  justifyContent: "space-between",
});

export const PageWrapperDiv = styled("div")(() => ({
  padding: " 5% 0 2% 0",
  width: "100%",
  transitionDuration: "0.5s",
}));
export const FlexDiv = styled("div")({
  top: "0",
  display: "flex",
});

export const Table = styled("table")({
  width: "80%",
  marginLeft: "10%",
});
export const CenteredTd = styled("td")({
  textAlign: "center",
});
export const NameDiv = styled("div")(({ theme }) => ({
  paddingLeft: "3em",
  paddingRight: "2em",
  marginTop: "20px",
  marginBottom: "20px",
  backgroundColor: theme.palette.primary.main,
  borderRadius: " 20px",
  fontWeight: "bold",
  fontSize: 50,
  transform: "translateX(-20px)",
}));

export const AssignButton = styled(Button)(({ theme }) => ({
  minWidth: "35px",
  borderRadius: "15px",
  backgroundColor: theme.palette.accent?.main,
  color: theme.palette.text.primary,
  animation: "ease-in",
  transitionDuration: "0.2s",
  "&:hover": {
    backgroundColor: theme.palette.accent?.dark,
    cursor: "pointer",
    transform: "scale(1.05)",
  },
  boxShadow: "3px 3px " + theme.palette.accent?.dark,
}));
