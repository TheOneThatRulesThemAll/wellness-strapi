import { Button } from "@strapi/design-system/Button";

import { useStageChange } from "../../hooks/useStageChange";
import { UnsavedChanges } from "../../components/UnsavedChanges";
import { Check } from "@strapi/icons";
import { useCMEditViewDataManager } from "@strapi/helper-plugin";
import { useEffect } from "react";

export const ClientReviewStage = () => {
  const { isEdited, set } = useStageChange();

  const { initialData } = useCMEditViewDataManager();

  const isContentChanged = initialData.content !== initialData.reviewContent;

  return (
    <>
      {isEdited && <UnsavedChanges />}
      {isContentChanged ? (
        <Button
          disabled={isEdited}
          onClick={() => set("Client_requested_changes")}
          fullWidth
          variant="primary"
          startIcon={<Check />}
        >
          Approve with changes
        </Button>
      ) : (
        <Button
          disabled={isEdited}
          onClick={() => set("Client_approved")}
          fullWidth
          variant="primary"
          startIcon={<Check />}
        >
          Approve
        </Button>
      )}
    </>
  );
};
