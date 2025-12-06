export default {
  type: "admin",
  routes: [
    {
      method: "POST",
      path: "/stage",
      handler: "stage.set",
      config: {
        policies: [],
        auth: false,
      },
    },
  ],
};
