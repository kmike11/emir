import { styled } from "@mui/material";
import { Button } from "../../components/common/Button";

export const MainDiv = styled("div")({
  top: "0",
  display: "flex",
  flexDirection: "column",
  alignContent: "center",
  alignSelf: "center",
  width: "100%",
  justifyContent: "space-between",
  margin: "5px 0px 5px",
});

export const FlexDiv = styled("div")({
  top: "0",
  display: "flex",
  width: "100%",
  height: "100px",
  justifyContent: "flex-start",
  justifyItems: "center",
  alignItems: "center",
  gap: "10px",
});

export const DragAndDropDiv = styled("div")({
  display: "flex",
  justifyItems: "center",
  alignItems: "center",
  textAlign: "center",
  height: "80%",
});

export const TeamImg = styled("img")({
  width: "80px",
  height: "80px",
  border: "solid 3px #F9972F",
  borderRadius: "20px",
});

export const NameDiv = styled("div")(({ theme }) => ({
  paddingLeft: "3em",
  paddingRight: "2em",
  backgroundColor: theme.palette.primary.main,
  borderRadius: " 20px",
  fontWeight: "bold",
  fontSize: 50,
  marginLeft: "-20px",
}));

export const InfoDiv = styled("div")(() => ({
  fontFamily: "Arial sans-serif",
  marginTop: "5px",
  marginBottom: "20px",
  fontSize: "1.5em",
  textAlign: "center",
  border: 0,
  borderBottom: "1px solid",
  borderColor: "rgba(255, 255, 255, 0.12)",
  paddingBottom: "5px",
}));

export const BoxDiv = styled("div")(({ theme }) => ({
  margin: " 0 35% 20px 5%",
  padding: "0 10px ",
  fontSize: 16,
  border: "solid 3px",
  borderColor: theme.palette.filler?.main,
  borderRadius: "20px",
}));

export const DescriptionDiv = styled("div")(() => ({
  fontSize: 16,
  minHeight: "60px",
  marginBottom: "15px",
  textAlign: "center",
}));

export const Link = styled("a")({
  color: "orange",
});

export const StyledButton = styled(Button)(({ theme }) => ({
  color: theme.palette.text.primary,
  borderRadius: "15px",
  marginBottom: "10px",
  backgroundColor: theme.palette.accent?.main,
  animation: "ease-in",
  "&:hover": {
    backgroundColor: theme.palette.accent?.dark,
    cursor: "pointer",
    transform: "scale(1.1)",
  },
  boxShadow: "3px 3px " + theme.palette.accent?.dark,
}));

export const DivCase = styled("div")(() => ({
  padding: " 5% 0 2% 0",
  width: "100%",
  transitionDuration: "0.5s",
}));

export const TabLabelDiv = styled("div")(({ theme }) => ({
  color: theme.palette.text.primary,
}));

export const FlexDivColumn = styled("div")({
  top: "0",
  display: "flex",
  margin: "0 20%",
  justifyContent: "center",
  gap: "20px",
  alignContent: "center",
});

export const Table = styled("table")({
  marginLeft: "20%",
  width: "60%",
  textAlign: "center",
  borderCollapse: "separate",
  borderSpacing: "5px 5px",
});

export const Tr = styled("tr")(() => ({
  fontSize: "2em",
}));

export const HoverableTr = styled("tr")(() => ({
  fontSize: "2em",
  animation: "ease-in",
  transitionDuration: "0.2s",
  "&:hover": {
    cursor: "pointer",
    transform: "scale(1.01)",
  },
}));

export const Td = styled("td")(({ theme }) => ({
  borderRadius: "15px",
  backgroundColor: theme.palette.primary.main,
  "&:hover": {
    cursor: "pointer",
  },
}));

export const RemoveTd = styled("td")(({ theme }) => ({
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

export const AddingTd = styled("td")(({ theme }) => ({
  minWidth: "25px",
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

export const ButtonChangeColor = styled(Button)(({ theme }) => ({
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
