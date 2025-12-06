import Stripe from "stripe";
import { errors } from "@strapi/utils";

const { ApplicationError } = errors;

export default {
  async articleStatus(ctx) {
    const { articleId } = ctx.params;

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

    const subs = await stripe.subscriptions.search({
      query: `status:'active' AND metadata['articleId']:"${articleId}\"`,
    });

    return subs.data;
  },
  async getSeoOffers(ctx) {
    //@ts-ignore
    const seo = await strapi.documents("api::seo-backlinking-offer.seo-backlinking-offer").findMany({
      populate: ["offers"],
    });

    //@ts-ignore
    return seo.offers;
  },
  async createCheckout(ctx) {
    const {
      clientId,
      articleId,
      articleName,
      offerTitle,
      offerPrice,
      offerId,
    } = ctx.request.body;

    //@ts-ignore
    const user = await strapi.documents("plugin::users-permissions.user").findOne({
      documentId: "__TODO__"
    });

    if (!user) {
      throw new ApplicationError("User not found");
    }

    const { stripeCustomerId } = user;

    const stripeKey = process.env.STRIPE_SECRET_KEY;

    if (!stripeKey) {
      throw new ApplicationError("Stripe key not found");
    }

    const stripe = new Stripe(stripeKey);

    const checkout = await stripe.checkout.sessions.create({
      customer: stripeCustomerId,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `SEO Backlink Program - ${offerTitle} - ${articleName}`,
              description: `${offerTitle}`,
            },
            recurring: {
              interval: "month",
              interval_count: 1,
            },
            unit_amount: offerPrice * 100,
          },
          quantity: 1,
        },
      ],
      allow_promotion_codes: true,
      subscription_data: {
        metadata: { articleId, plan: offerTitle, offerId },
      },
      mode: "subscription",
      success_url: process.env.FRONTEND_URL + "/payment/success",
      cancel_url: process.env.FRONTEND_URL,
    });

    return { url: checkout.url };
  },
};
