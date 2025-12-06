import { Button } from "@strapi/design-system/Button";

import { useStageChange } from "../../hooks/useStageChange";
import { UnsavedChanges } from "../../components/UnsavedChanges";
import { Check } from "@strapi/icons";
import { useCMEditViewDataManager } from "@strapi/helper-plugin";
import { useEffect } from "react";

export const ClientApproved = () => {
  const { isEdited, set } = useStageChange();

  return (
    <>
      <Button
        disabled={isEdited}
        onClick={() => set("Client_review")}
        fullWidth
        variant="primary"
        startIcon={<Check />}
      >
        Mark as client review
      </Button>
      <Button
        disabled={isEdited}
        onClick={() => set("Ready_to_publish")}
        fullWidth
        variant="primary"
        startIcon={<Check />}
      >
        Mark as ready to publish
      </Button>
    </>
  );
};
