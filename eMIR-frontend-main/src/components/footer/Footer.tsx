import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material";

const FooterContainer = styled(Box)`
  width: 100%;
  position: absolute;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px 0;
`;

export default function Footer(): JSX.Element {
  return (
    <FooterContainer>
      <Typography variant="body1">© 2025 eMIR. All rights reserved.</Typography>
    </FooterContainer>
  );
}
