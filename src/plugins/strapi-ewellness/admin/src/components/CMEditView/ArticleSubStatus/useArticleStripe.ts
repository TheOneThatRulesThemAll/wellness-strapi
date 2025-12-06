import { request } from "@strapi/helper-plugin";
import { useEffect, useState } from "react";
import { Stripe } from "stripe";
import pluginId from "../../../pluginId";

interface Options {
  articleId: string;
}

export const useArticleStripe = ({ articleId }: Options) => {
  const [subscriptions, setSubscriptions] = useState<Stripe.Subscription[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArticleStatus = async () => {
      try {
        const data = (await request(
          `/strapi-ewellness/articlestatus/${articleId}`,
          {
            method: "GET",
          }
        )) as Stripe.Subscription[];
        setSubscriptions(data);
      } catch (e) {
        setError(String(error));
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticleStatus();
  }, [articleId]);

  return { subscriptions, isLoading, error };
};
