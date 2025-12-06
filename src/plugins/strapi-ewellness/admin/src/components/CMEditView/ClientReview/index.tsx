import { Box } from "@strapi/design-system/Box";
import { Divider } from "@strapi/design-system/Divider";
import { Typography } from "@strapi/design-system/Typography";
import { Flex } from "@strapi/design-system/Flex";
import { Button } from "@strapi/design-system/Button";

import Eye from "@strapi/icons/Eye.js";
import {} from "@strapi/helper-plugin";

import { useCMEditViewDataManager } from "@strapi/helper-plugin";
import { useEffect, useRef, useState } from "react";
import { CompareChanges } from "./Stages/CompareChanges";
import { request } from "@strapi/helper-plugin";
import pluginId from "../../../pluginId";
import { Working } from "./Stages/Working";
import { ClientReviewStage } from "./Stages/ClientReview";
import { ClientModal } from "./components/modals/ClientModal";

export type Stage =
  | "Work_in_progress"
  | "Client_review"
  | "Client_approved"
  | "Client_requested_changes"
  | "Ready_to_publish";

export const ClientReview = () => {
  const didMount = useRef(false);
  const {
    modifiedData,
    initialData,
    onChange,
    updateActionAllowedFields,
    layout,
    ...a
  } = useCMEditViewDataManager();

  const isEditor = updateActionAllowedFields.includes("content");
  const isClient = !updateActionAllowedFields.includes("content");

  const stage = modifiedData.stage as Stage;

  if (layout.apiID !== "article") return null;

  const updatedAt = initialData.updatedAt;

  // refresh page when client updates the document
  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    if (isClient) window.location.reload();
  }, [updatedAt]);

  return (
    <>
      {isClient && <ClientModal stage={stage} />}
      <Box
        background="neutral0"
        borderColor="neutral150"
        hasRadius
        paddingBottom={4}
        paddingLeft={4}
        paddingRight={4}
        paddingTop={6}
        shadow="tableShadow"
      >
        <Typography variant="sigma" textColor="neutral600" id="seo">
          Client Review
        </Typography>
        <Box paddingTop={4} paddingBottom={4}>
          <Divider />
        </Box>
        <Flex direction="column" gap={2}>
          {/* {stage === "Work_in_progress" && isEditor && <Working />} */}
          {/* {stage === "Client_review" && isClient && <ClientReviewStage />} */}
          {stage === "Client_requested_changes" && isEditor && (
            <CompareChanges />
          )}
        </Flex>
      </Box>
    </>
  );
};
