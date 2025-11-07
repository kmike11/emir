import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Snackbar,
} from "@mui/material";
import React from "react";

export interface CustomDialogProps {
  onClose?: () => {};
  onKeyUp?: () => {};
  open: boolean;
  snackOpen: boolean;
  dialogAction: React.ReactNode;
  onSnackClose?: () => {};
  snackAction?: React.ReactNode;
  dialogTitle: string;
  dialogContent: React.ReactNode;
}

export const CustomDialog = (props: CustomDialogProps) => {
  return (
    <Dialog open={props.open} onClose={props.onClose} onKeyUp={props.onKeyUp}>
      <DialogTitle>{props.dialogTitle}</DialogTitle>
      <DialogContent>{props.dialogContent}</DialogContent>
      <DialogActions>{props.dialogAction}</DialogActions>
      <Snackbar
        open={props.snackOpen}
        autoHideDuration={1700}
        onClose={props.onSnackClose}
        message="Email or password is incorrect"
        action={props.snackAction}
      />
    </Dialog>
  );
};

export default CustomDialog;
