import {
  ModalLayout,
  ModalBody,
  ModalHeader,
  ModalFooter,
} from "@strapi/design-system/ModalLayout";
import { Flex } from "@strapi/design-system/Flex";

import styled from "styled-components";

import { Typography } from "@strapi/design-system/Typography";
import { Box } from "@strapi/design-system/Box";
import { Button } from "@strapi/design-system/Button";
import { useEffect, useState } from "react";
import { request } from "@strapi/helper-plugin";
import { Eye } from "@strapi/icons";
import { useCMEditViewDataManager } from "@strapi/helper-plugin";
import { useStageChange } from "../../hooks/useStageChange";
import { Stage } from "../..";

interface Props {
  stage: Stage;
}

export const ClientModal = ({ stage }: Props) => {
  const [modalOpen, setModalOpen] = useState(true);

  const title =
    stage === "Client_review" ? "Waiting for review" : "Preivew mode";

  const description =
    stage === "Client_review"
      ? "Document awaiting your review. Please check the document and provide any necessary changes. Once complete, use the action buttons on the left panel to approve the changes."
      : "Document is only in preview mode, any changes cannot be saved.";

  return (
    <>
      {modalOpen && (
        <ModalLayout onClose={() => setModalOpen(false)}>
          <ModalHeader>
            <Typography
              fontWeight="bold"
              textColor="neutral800"
              as="h2"
              id="title"
            >
              {title}
            </Typography>
          </ModalHeader>
          <ModalBody>
            <Typography textColor="neutral800">{description}</Typography>
          </ModalBody>
          <Box
            paddingBottom={3}
            paddingLeft={3}
            paddingRight={3}
            paddingTop={3}
          ></Box>
        </ModalLayout>
      )}
    </>
  );
};
