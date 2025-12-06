export default {
  routes: [
    {
      method: "POST",
      path: "/subscription",
      handler: "subscription.handleNew",
      config: {
        policies: [],
        auth: false,
      },
    },
  ],
};
