export default {
  routes: [
    {
      method: "GET",
      path: "/user/activate-details/:code",
      handler: "user.activateDetails",
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: "POST",
      path: "/user/activate-details/:code",
      handler: "user.activate",
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: "GET",
      path: "/user/status",
      handler: "user.checkStatus",
      config: {
        policies: [],
        middlewares: [],
      },
    },
  ],
};
