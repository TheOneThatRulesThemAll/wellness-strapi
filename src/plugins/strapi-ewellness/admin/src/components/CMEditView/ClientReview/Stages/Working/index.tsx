import { Button } from "@strapi/design-system/Button";
import { Eye } from "@strapi/icons";
import { useStageChange } from "../../hooks/useStageChange";
import { UnsavedChanges } from "../../components/UnsavedChanges";
import { Check } from "@strapi/icons";

export const Working = () => {
  const { isEdited, set } = useStageChange();
  return (
    <>
      {isEdited && <UnsavedChanges />}
      <Button
        disabled={isEdited}
        onClick={() => set("Ready_to_publish")}
        fullWidth
        variant="primary"
        startIcon={<Check />}
      >
        Mark as ready for publish
      </Button>
      <Button
        disabled={isEdited}
        onClick={() => set("Client_review")}
        fullWidth
        variant="tertiary"
        startIcon={<Eye />}
      >
        Mark as client review ss
      </Button>
    </>
  );
};
