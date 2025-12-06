import { Box } from "@strapi/design-system/Box";
import { Typography } from "@strapi/design-system/Typography";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export const SuccessInfo = ({ children }: Props) => {
  return (
    <Box
      background="success100"
      borderColor="success200"
      hasRadius
      paddingBottom={3}
      paddingLeft={3}
      paddingRight={3}
      paddingTop={3}
      color="success700"
    >
      <Typography fullWidth textColor="success700">
        {children}
      </Typography>
    </Box>
  );
};
