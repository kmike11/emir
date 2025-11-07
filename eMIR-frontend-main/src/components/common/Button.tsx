import { Button as MuiButton, ButtonProps } from "@mui/material";

export function Button(props: ButtonProps): JSX.Element {
  return <MuiButton variant={props.variant ?? "contained"} {...props} />;
}
