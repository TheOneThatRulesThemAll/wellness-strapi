import { Box } from "@strapi/design-system/Box";
import { Typography } from "@strapi/design-system/Typography";

import {} from "@strapi/design-system";

export const UnsavedChanges = () => {
  return (
    <Box
      background="danger100"
      borderColor="danger200"
      hasRadius
      paddingBottom={3}
      paddingLeft={3}
      paddingRight={3}
      paddingTop={3}
      color="danger700"
    >
      <Typography textColor="danger700">
        Unsaved changes, save the document before taking action.
      </Typography>
    </Box>
  );
};
