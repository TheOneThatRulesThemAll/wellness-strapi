import stage from "./stage";
import stripe from "./stripe";
import user from "./user";
import utils from "./utils";
import link from "./link";

export default {
  "pass-data": {
    type: "admin",
    routes: [
      {
        method: "GET",
        path: "/pass-data",
        handler: "myPluginContentType.index",
        config: {
          policies: [],
          auth: false,
        },
      },
    ],
  },
  utils,
  user,
  stage,
  stripe,
  link,
  // ...
};
