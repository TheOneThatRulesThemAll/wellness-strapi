export default {
  routes: [
    {
      method: "POST",
      path: "/getmediakit",
      handler: "getmediakit.getMediaKit",
      config: {
        policies: [],
        middlewares: [],
      },
    },
  ],
};
