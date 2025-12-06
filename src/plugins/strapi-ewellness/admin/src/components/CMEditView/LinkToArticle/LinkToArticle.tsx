import { Box } from "@strapi/design-system/Box";
import { Divider } from "@strapi/design-system/Divider";
import { Typography } from "@strapi/design-system/Typography";
import { Flex } from "@strapi/design-system/Flex";
import { Button } from "@strapi/design-system/Button";

import Eye from "@strapi/icons/Eye.js";
import {} from "@strapi/helper-plugin";

import { useCMEditViewDataManager } from "@strapi/helper-plugin";
import { useEffect, useRef, useState } from "react";
import { request } from "@strapi/helper-plugin";
import pluginId from "../../../pluginId";
import { isEqual } from "lodash";
import { useGetArticleLink } from "./hooks/useGetArticleLink";

export const LinkToArticle = () => {
  const {
    modifiedData,
    initialData,
    onChange,
    updateActionAllowedFields,
    layout,
    ...a
  } = useCMEditViewDataManager();
  const { link } = useGetArticleLink();

  console.log(initialData);

  const isInitial = isEqual(initialData, {});

  if (layout.apiID !== "article" || isInitial) return null;

  const isEdited = !isEqual(initialData, modifiedData);
  const withoutCategory = initialData.category.length === 0;
  const isNotPublished = initialData.publishedAt === null;

  const errors: string[] = [];

  if (isEdited) errors.push("Save the document to get the link.");
  if (withoutCategory)
    errors.push(
      "Article dont have a category, its required to generate the link."
    );
  if (isNotPublished) errors.push("Article is not published.");

  return (
    <>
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
        <Flex direction="column" gap={2}>
          <Typography variant="sigma" textColor="neutral600" id="seo">
            Link to the article
          </Typography>
          <Divider />
          {errors.map((error) => (
            <Box
              background="warning100"
              borderColor="warning200"
              hasRadius
              fullWidth
              width="100%"
              paddingBottom={3}
              paddingLeft={3}
              paddingRight={3}
              paddingTop={3}
              color="warning700"
            >
              {error}
            </Box>
          ))}
          {errors.length === 0 && link && (
            <>
              <Button fullWidth onClick={() => window.open(link)}>
                Open in new tab
              </Button>
              <Typography variant="omega" textColor="neutral600" id="seo">
                {link}
              </Typography>
            </>
          )}
          <Button
            variant="tertiary"
            fullWidth
            onClick={() => window.location.reload()}
          >
            Reload
          </Button>
        </Flex>
      </Box>
    </>
  );
};
