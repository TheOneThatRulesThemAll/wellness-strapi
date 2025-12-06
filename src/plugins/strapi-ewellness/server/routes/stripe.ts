export default {
  type: "admin",
  routes: [
    {
      method: "GET",
      path: "/articlestatus/:articleId",
      handler: "stripe.articleStatus",
      config: {
        policies: [],
        auth: false,
      },
    },
    {
      method: "GET",
      path: "/offers",
      handler: "stripe.getSeoOffers",
      config: {
        policies: [],
        auth: false,
      },
    },
    {
      method: "POST",
      path: "/create-checkout",
      handler: "stripe.createCheckout",
      config: {
        policies: [],
        auth: false,
      },
    },
  ],
};
