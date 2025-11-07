import { styled } from "@mui/material";

export const HoverDiv = styled("div")<{ isDragging: boolean }>(
  ({ theme, isDragging }) => ({
    border: "3px dashed #ccc",
    borderColor: isDragging
      ? theme.palette.accent?.main
      : theme.palette.filler?.main,
    color: isDragging ? theme.palette.accent?.main : theme.palette.text.primary,
    borderRadius: "10px",
    width: "100%",
    height: "100%",
    margin: "auto",
    padding: "5px",
    transition: "border-color 0.3s, color 0.3s",
    display: "flex",
    justifyItems: "center",
    alignItems: "center",
  })
);
