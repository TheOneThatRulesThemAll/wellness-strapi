import { request } from "@strapi/helper-plugin";
import { useEffect, useState } from "react";
import { Stripe } from "stripe";
import { setErrorMap } from "zod";

interface Options {
  articleId: string;
  articleName: string;
  clientId?: string;
}

interface Offer {
  price: number;
  title: string;
  offerId: string;
}

export const useArticleCheckout = ({
  articleId,
  articleName,
  clientId,
}: Options) => {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const isEligableForCheckout = !!clientId;

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const dataOffers = (await request(`/strapi-ewellness/offers`, {
          method: "GET",
        })) as Offer[];
        setOffers(dataOffers);
      } catch (e) {
        console.log("failed fetching offers", e);
      }
    };

    fetchOffers();
  }, [articleId]);

  const handleCheckout = async (offer: Offer) => {
    setIsLoading(true);
    if (!clientId) {
      setCheckoutError(
        "Assign client to the article first, save the document and try again"
      );
      return;
    }

    try {
      const { url } = await request("/strapi-ewellness/create-checkout", {
        method: "POST",
        body: {
          clientId,
          articleId,
          articleName,
          offerTitle: offer.title,
          offerPrice: offer.price,
          offerId: offer.offerId,
        },
      });

      return url as string;
    } catch (e) {
      setCheckoutError("Failed to create checkout");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    offers,
    handleCheckout,
    checkoutError,
    isEligableForCheckout,
    isLoading,
  };
};
