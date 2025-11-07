import { styled } from "@mui/material";

export const SideFlex = styled("div")(({ theme }) => ({
  position: "fixed",
  display: "flex",
  flexDirection: "column",
  alignContent: "left",
  alignSelf: "center",
  width: "300px",
  height: "90%",
  padding: "1em",
  zIndex: 9998,
  backgroundColor: theme.palette.filler?.main,
  marginTop: "60px",
  marginBottom: "60px",

  "@keyframes sidebar": {
    from: {
      transform: "translateX(-100%)",
    },
    to: {
      transform: "translateX(0)",
    },
  },
  animation: "sidebar 1s 1 ease",
}));

export const Space = styled("div")({
  height: "20px",
});

export const SideFlexButton = styled("div")(({ theme }) => ({
  position: "fixed",
  display: "flex",
  flexDirection: "column",
  alignContent: "left",
  alignSelf: "center",
  width: "60px",
  padding: "1em",
  zIndex: 9998,
  backgroundColor: theme.palette.filler?.main,
  marginTop: "25%",
  marginBottom: "65%",
}));
