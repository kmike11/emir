import { styled } from "@mui/material";
import { Button } from "../../components/common/Button";

export const MainDiv = styled("div")({
  position: "sticky",
  top: "0",
  display: "flex",
  flexDirection: "column",
  alignContent: "center",
  alignSelf: "center",
  width: "100%",
  justifyContent: "space-between",
  margin: "5px 0px 5px",
  zIndex: 1,
});

export const StyledTable = styled("table")({
  marginLeft: "20%",
  width: "60%",
  textAlign: "center",
  borderCollapse: "separate",
  borderSpacing: "5px 5px",
});

export const StyledTr = styled("tr")(() => ({
  fontSize: "2em",
}));

export const StyledHoverableTr = styled("tr")(() => ({
  fontSize: "2em",
  animation: "ease-in",
  transitionDuration: "0.2s",
  "&:hover": {
    cursor: "pointer",
    transform: "scale(1.01)",
  },
}));

export const StyledTd = styled("td")(({ theme }) => ({
  borderRadius: "15px",
  backgroundColor: theme.palette.primary.main,
  "&:hover": {
    cursor: "pointer",
  },
}));

export const StyledRemoveTd = styled("td")(({ theme }) => ({
  borderRadius: "15px",
  width: "60px",
  backgroundColor: theme.palette.accent?.main,
  zIndex: 2,
  animation: "ease-in",
  transitionDuration: "0.2s",
  "&:hover": {
    backgroundColor: theme.palette.accent?.dark,
    cursor: "pointer",
    transform: "scale(1.05)",
  },
  boxShadow: "3px 3px " + theme.palette.accent?.dark,
}));

export const StyledAddingTd = styled("td")(({ theme }) => ({
  borderRadius: "15px",
  backgroundColor: theme.palette.accent?.main,
  animation: "ease-in",
  transitionDuration: "0.2s",
  "&:hover": {
    backgroundColor: theme.palette.accent?.dark,
    cursor: "pointer",
    transform: "scale(1.05)",
  },
  boxShadow: "3px 3px " + theme.palette.accent?.dark,
}));

export const StyledButtonChangeColor = styled(Button)(({ theme }) => ({
  borderRadius: "15px",
  backgroundColor: theme.palette.accent?.main,
  color: theme.palette.success?.main,
  animation: "ease-in",
  transitionDuration: "0.2s",
  width: "100%",
  fontSize: "30px",
  padding: "0px",
  textTransform: "capitalize",
  "&:hover": {
    backgroundColor: theme.palette.accent?.dark,
    color: theme.palette.text?.secondary,
    cursor: "pointer",
    transform: "scale(1.05)",
  },
  boxShadow: "3px 3px " + theme.palette.accent?.dark,
}));

export const FlexDiv = styled("div")({
  top: "0",
  display: "flex",
  width: "100%",
  justifyContent: "center",
  flexWrap: "wrap",
  alignItems: "center",
  marginBottom: "5px",
  marginTop: "5px",
});

export const TeamImg = styled("img")({
  width: "80%",
  height: "150px",
  margin: "20px 0 10px 0",
  border: "solid 3px #F9972F",
  borderRadius: "20px",
});

export const NameDiv = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-evenly",
  fontSize: 75,
  paddingTop: "25px",
  height: "150px",
  color: "main",
  textAlign: "center",
  width: "100%",
  backgroundColor: theme.palette.filler?.main,
  borderRadius: "30px",
  marginBottom: "2%",
}));

export const InfoDiv = styled("div")({
  marginLeft: "11%",
  fontSize: 24,
});

export const TextDiv = styled("div")({
  margin: "1em 10% 1em 9em",
  padding: "0 10px ",
  fontSize: 16,
  border: "solid 3px orange",
  borderRadius: "10px",
});

export const StyledLink = styled("a")({
  color: "orange",
});

export const Teambox = styled("div")(({ theme }) => ({
  height: "100%",
  width: "20%",
  maxWidth: "250px",
  cursor: "pointer",
  backgroundColor: theme.palette.filler?.main,
  margin: "10px 1%",
  textAlign: "center",
  animation: "ease-in",
  transitionDuration: "0.2s",
  borderRadius: "20px",

  "&:hover": {
    transform: "scale(1.1)",
  },
}));
export const PersonInfoDiv = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  height: "80px",
  width: "90%",
  cursor: "pointer",
  fontSize: "20px",
  backgroundColor: theme.palette.filler?.main,
  padding: "0.5em",
  paddingTop: "25px",
  margin: "20px 20px",
  animation: "ease-in",
  borderRadius: "20px",
  transitionDuration: "0.2s",

  "&:hover": {
    transform: "scale(1.05)",
  },
}));

export const TabLabelDiv = styled("div")(({ theme }) => ({
  color: theme.palette.text.primary,
}));

export const TeamNameDiv = styled("div")({
  width: "100%",
  fontSize: "2em",
  marginBottom: "5px",
});
export const TeamRemoveDiv = styled("div")(({ theme }) => ({
  width: "60%",
  marginLeft: "20%",
  fontSize: "2em",
  marginBottom: "5px",
  backgroundColor: theme.palette.accent?.main,
  borderRadius: "15px",
  animation: "ease-in",
  transitionDuration: "0.2s",
  "&:hover": {
    backgroundColor: theme.palette.accent?.dark,
    cursor: "pointer",
    transform: "scale(1.05)",
  },
  boxShadow: "3px 3px " + theme.palette.accent?.dark,
}));

export const StyledSpace = styled("div")({
  height: "50px",
});

export const StyledDivCase = styled("div")(() => ({
  padding: " 2% 0 1% 0",
  width: "100%",
}));

export const StyledButton = styled(Button)(() => ({
  fontSize: "24px",
  height: "60px",
  width: "120px",
}));
