import React, { useState } from "react";
import { HoverDiv } from "./styles";
import { Typography } from "@mui/material";

export interface ImageDragAndDropProps {
  onDrop: (base64: string) => void;
}

export function ImageDragAndDrop(props: ImageDragAndDropProps) {
  const [isDragging, setIsDragging] = useState(false);

  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
  }

  function convertToBase64(file?: File) {
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      if (!event || !event.target) {
        return;
      }

      const base64 = event.target.result as string;
      const trimmedBase64 = base64.substring(base64.indexOf(",") + 1);
      props.onDrop(trimmedBase64);
    };
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    convertToBase64(file);
  }

  return (
    <HoverDiv
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      isDragging={isDragging}
    >
      <Typography
        variant="body1"
        align="center"
        gutterBottom
        sx={{ marginBottom: "0" }}
      >
        Drag & Drop to upload a profile picture
      </Typography>
    </HoverDiv>
  );
}
