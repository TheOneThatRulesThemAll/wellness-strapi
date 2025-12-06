import { useCMEditViewDataManager } from "@strapi/helper-plugin";
import { isEqual } from "lodash";
import { Stage } from "..";
import { request } from "@strapi/helper-plugin";

export const useStageChange = () => {
  const { initialData, modifiedData } = useCMEditViewDataManager();

  const isEdited = !isEqual(initialData, modifiedData);

  const set = async (stage: Stage) => {
    const content = modifiedData.content;
    await request(`/strapi-ewellness/stage`, {
      method: "POST",
      body: {
        id: initialData.id,
        stage,
        reviewContent: stage === "Client_review" ? content : undefined,
      },
    });

    window.location.reload();
  };

  return { set, isEdited };
};
