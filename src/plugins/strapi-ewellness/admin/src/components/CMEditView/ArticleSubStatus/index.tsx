import { Box } from "@strapi/design-system/Box";
import { Divider } from "@strapi/design-system/Divider";
import { Typography } from "@strapi/design-system/Typography";
import { Flex } from "@strapi/design-system/Flex";
import { Button } from "@strapi/design-system/Button";

import { useCMEditViewDataManager } from "@strapi/helper-plugin";
import { useArticleStripe } from "./useArticleStripe";
import { useArticleCheckout } from "./useArticleCheckout";

export const ArticleSubStatus = () => {
  const { initialData, layout } = useCMEditViewDataManager();

  if (layout.apiID !== "article") return null;
  if (initialData?.type !== "FF") return null;

  const clientId = initialData.client.at(0)?.id;

  const { error, isLoading, subscriptions } = useArticleStripe({
    articleId: initialData.id,
  });

  console.log(subscriptions);

  const {
    offers,
    handleCheckout,
    checkoutError,
    isEligableForCheckout,
    isLoading: isCheckoutLoading,
  } = useArticleCheckout({
    articleId: initialData.id,
    articleName: initialData.title,
    clientId,
  });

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
        <Typography variant="sigma" textColor="neutral600" id="seo">
          Article SEO Backlink status
        </Typography>
        <br />
        <Typography variant="pi">
          It could take a while to fetch current status of the article
          subscription
        </Typography>
        <Box paddingTop={4} paddingBottom={4}>
          <Divider />
        </Box>
        <Flex direction="column" gap={2}>
          {error && (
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
          )}
          {checkoutError && (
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
              {checkoutError}
            </Box>
          )}
          {!isEligableForCheckout && (
            <Typography>
              To generate a link to the SEO Backlink program checkout, first
              assign the client to the article, then save the document and try
              again.
            </Typography>
          )}
          {isEligableForCheckout &&
            subscriptions.length === 0 &&
            offers.map((offer) => (
              <Button
                fullWidth
                loading={isCheckoutLoading}
                onClick={async () => {
                  const urlCheckout = await handleCheckout(offer);
                  if (urlCheckout) {
                    window.open(urlCheckout);
                  }
                }}
              >
                Generate Checkout for: {offer.title}
              </Button>
            ))}
          {isLoading && <Typography>Loading subscriptions...</Typography>}
          {subscriptions.length === 0 && (
            <Typography>No subscriptions found</Typography>
          )}
          {subscriptions.map((sub) => {
            const { price } = sub.items.data[0];
            const { articleId, plan } = sub.metadata;
            return (
              <Flex
                width="100%"
                direction="column"
                alignItems="start"
                background="neutral100"
                borderColor="neutral150"
                hasRadius
                gap={2}
                paddingBottom={3}
                paddingLeft={3}
                paddingRight={3}
                paddingTop={3}
                color="warning700"
              >
                <Typography
                  background="success100"
                  variant="beta"
                  textAlign="left"
                  textColor="neutral800"
                >
                  Plan: {plan}
                </Typography>
                <Typography
                  variant="epsilon"
                  textAlign="left"
                  textColor="neutral800"
                >
                  {sub.cancel_at_period_end ? "Active Until" : "Renewal Date"}:{" "}
                  {new Date(sub.current_period_end * 1000).toLocaleDateString()}
                </Typography>
                <Typography
                  variant="epsilon"
                  textAlign="left"
                  textColor="neutral800"
                >
                  Price:{" "}
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: sub.items.data[0]?.plan.currency,
                  }).format((sub.items.data[0]?.plan.amount ?? 0) / 100)}
                </Typography>
                <Button
                  fullWidth
                  onClick={() => {
                    window.open(
                      `https://dashboard.stripe.com/subscriptions/${sub.id}`
                    );
                  }}
                >
                  Open Subscription in Stripe
                </Button>
                <Typography
                  variant="epsilon"
                  textAlign="left"
                  textColor="neutral800"
                >
                  Latest Invoice: {sub.latest_invoice}
                </Typography>
              </Flex>
            );
          })}
        </Flex>
      </Box>
    </>
  );
};
