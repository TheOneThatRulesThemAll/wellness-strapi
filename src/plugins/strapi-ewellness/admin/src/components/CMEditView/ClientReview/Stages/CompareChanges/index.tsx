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
import { Divider } from "@strapi/design-system/Divider";
import { Button } from "@strapi/design-system/Button";
import { useEffect, useState } from "react";
import { request } from "@strapi/helper-plugin";
import { Eye } from "@strapi/icons";
import { useCMEditViewDataManager } from "@strapi/helper-plugin";
import { useStageChange } from "../../hooks/useStageChange";
import { SuccessInfo } from "../../components/SuccessInfo";
import { WarningInfo } from "../../components/WarningInfo";

const ComparableDiv = styled.div`
  del {
    background-color: #ff000025;
  }
  ins {
    background-color: #00d30025;
  }
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin-block-start: 10px;
    margin-block-end: 10px;
  }

  p {
    margin-bottom: 10px;
  }

  h1 {
    font-size: ${36 / 16}rem;
    font-weight: 600;
  }

  h2 {
    font-size: ${30 / 16}rem;
    font-weight: 500;
  }

  h3 {
    font-size: ${24 / 16}rem;
    font-weight: 500;
  }

  h4 {
    font-size: ${20 / 16}rem;
    font-weight: 500;
  }

  strong {
    font-weight: 800;
  }

  em {
    font-style: italic;
  }

  blockquote {
    margin-top: 41px;
    margin-bottom: 34px;
    font-size: ${14 / 16}rem;
    font-weight: 400;
    border-left: 5px solid #eee;
    font-style: italic;
    padding: 10px 20px;
  }

  img {
    max-width: 100%;
    height: fit-content;
  }

  table {
    thead {
      background: ${({ theme }) => theme.colors.neutral150};

      th {
        padding: ${({ theme }) => theme.spaces[4]};
      }
    }
    tr {
      border: 1px solid ${({ theme }) => theme.colors.neutral200};
    }
    th,
    td {
      padding: ${({ theme }) => theme.spaces[4]};
      border: 1px solid ${({ theme }) => theme.colors.neutral200};
      border-bottom: 0;
      border-top: 0;
    }
  }

  pre,
  code {
    font-size: 13px;
    border-radius: 3px;
    background-color: #002b36;
  }

  /* Inline code */
  p,
  pre,
  td {
    > code {
      color: #839496;
    }
  }

  .warning {
    background-color: #faa684;
    padding: 30px;
    border-radius: 3px;
  }
  .tip {
    padding: 30px;
    border-radius: 3px;
  }

  .footnote-ref,
  .footnote-backref {
    color: #007bff;
  }

  ol {
    list-style-type: decimal;
    margin-block-start: ${({ theme }) => theme.spaces[4]};
    margin-block-end: ${({ theme }) => theme.spaces[4]};
    margin-inline-start: 0px;
    margin-inline-end: 0px;
    padding-inline-start: ${({ theme }) => theme.spaces[4]};
    ol,
    ul {
      margin-block-start: 0px;
      margin-block-end: 0px;
    }
  }

  ul {
    list-style-type: disc;
    margin-block-start: ${({ theme }) => theme.spaces[4]};
    margin-block-end: ${({ theme }) => theme.spaces[4]};
    margin-inline-start: 0px;
    margin-inline-end: 0px;
    padding-inline-start: ${({ theme }) => theme.spaces[4]};
    ul,
    ol {
      margin-block-start: 0px;
      margin-block-end: 0px;
    }
  }
`;

export const CompareChanges = () => {
  const [diff, setDiff] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { isEdited, set } = useStageChange();
  const { modifiedData, initialData, onChange } = useCMEditViewDataManager();
  const { content, reviewContent } = initialData;

  useEffect(() => {
    const compare = async () => {
      try {
        const data = await request(`/strapi-ewellness/compare`, {
          method: "POST",
          body: {
            oldHtml: content,
            newHtml: reviewContent,
          },
        });
        setDiff(data.diff);
      } catch {
        return null;
      }
    };

    compare();
  }, [content, reviewContent]);

  return (
    <>
      <WarningInfo>
        The client has requested changes in 'reviewContent' field. Please review
        them and update the 'content' field accordingly. Use button below to
        compare the changes.
      </WarningInfo>
      <Button
        fullWidth
        variant="primary"
        startIcon={<Eye />}
        onClick={() => setModalOpen(true)}
      >
        Compare changes
      </Button>

      <Box paddingTop={4} paddingBottom={4}>
        <Divider />
      </Box>

      <Button
        fullWidth
        disabled={isEdited}
        variant="tertiary"
        onClick={() => set("Client_review")}
      >
        Mark as client review
      </Button>

      <Button
        fullWidth
        disabled={isEdited}
        variant="success"
        onClick={() => set("Ready_to_publish")}
      >
        Mark as ready for publish
      </Button>

      {modalOpen && (
        <ModalLayout onClose={() => setModalOpen(false)}>
          <ModalHeader>
            <Typography
              fontWeight="bold"
              textColor="neutral800"
              as="h2"
              id="title"
            >
              Compare changes
            </Typography>
          </ModalHeader>
          <ModalBody>
            <Box paddingTop={2} paddingBottom={4} paddingLeft={4}>
              {diff && (
                <ComparableDiv
                  style={{
                    color:
                      window.localStorage?.STRAPI_THEME === "dark"
                        ? "white"
                        : "black",
                  }}
                  dangerouslySetInnerHTML={{ __html: diff }}
                />
              )}
            </Box>
          </ModalBody>
          <Box
            paddingBottom={3}
            paddingLeft={3}
            paddingRight={3}
            paddingTop={3}
          >
            <Flex direction="row" gap={3}>
              <Button
                fullWidth
                variant="primary"
                onClick={() => {
                  onChange({
                    target: {
                      name: "content",
                      value: initialData.reviewContent,
                    },
                  });
                  setModalOpen(false);
                }}
              >
                Approve changes
              </Button>
            </Flex>
          </Box>
        </ModalLayout>
      )}
    </>
  );
};
