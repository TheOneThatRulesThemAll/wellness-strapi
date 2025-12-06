export default {
  type: "admin",
  routes: [
    {
      method: "POST",
      path: "/getlink",
      handler: "link.get",
      config: {
        policies: [],
        auth: false,
      },
    },
  ],
};
