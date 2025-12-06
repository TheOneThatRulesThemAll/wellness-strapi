import { Box } from "@strapi/design-system/Box";
import { Typography } from "@strapi/design-system/Typography";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export const WarningInfo = ({ children }: Props) => {
  return (
    <Box
      background="warning100"
      borderColor="warning200"
      hasRadius
      paddingBottom={3}
      paddingLeft={3}
      paddingRight={3}
      paddingTop={3}
      color="warning700"
    >
      <Typography fullWidth textColor="warning700">
        {children}
      </Typography>
    </Box>
  );
};
