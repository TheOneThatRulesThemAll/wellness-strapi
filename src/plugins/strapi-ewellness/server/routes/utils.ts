export default {
  type: "admin",
  routes: [
    {
      method: "POST",
      path: "/compare",
      handler: "utils.compare",
      config: {
        policies: [],
        auth: false,
      },
    },
  ],
};
