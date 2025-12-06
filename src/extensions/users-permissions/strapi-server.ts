import Stripe from "stripe";
import _ from "lodash";
import { errors, sanitize, yup, validateYupSchema } from "@strapi/utils";
import { klaviyoAddUserProfile } from "./utils/klaviyoAddUserProfile";

const { ApplicationError, ValidationError, ForbiddenError } = errors;

const stripeKey = process.env.STRIPE_SECRET_KEY;
const stripe = new Stripe(stripeKey);

const callbackSchema = yup.object({
  identifier: yup.string().required(),
  password: yup.string().required(),
});

const getService = (name) => {
  return strapi.plugin("users-permissions").service(name);
};

const validateCallbackBody = validateYupSchema(callbackSchema);

const sanitizeUser = (user, ctx) => {
  const { auth } = ctx.state;
  const userSchema = strapi.getModel("plugin::users-permissions.user");
  
  // For Strapi v5, we'll use a simpler approach
  return user;
};

export default (plugin) => {
  // Initialize routes if they don't exist
  if (!plugin.routes) {
    plugin.routes = {};
  }
  if (!plugin.routes["content-api"]) {
    plugin.routes["content-api"] = { routes: [] };
  }
  if (!plugin.routes["content-api"].routes) {
    plugin.routes["content-api"].routes = [];
  }

  plugin.controllers.user.updateMe = async (ctx) => {
    await strapi.plugin('users-permissions').service('user').edit(ctx.state.user.id, {
      username: ctx.request.body.username,
    });
    ctx.response.status = 200;
  };

  plugin.routes["content-api"].routes.push({
    method: "PATCH",
    path: "/user/me",
    handler: "user.updateMe",
    config: {
      prefix: "",
      policies: [],
    },
  });

  const registerController = plugin.controllers.auth.register;

  plugin.controllers.auth.callback = async (ctx) => {
    const provider = ctx.params.provider || "local";
    const params = ctx.request.body;

    const store = strapi.store({ type: "plugin", name: "users-permissions" });
    const grantSettings = await store.get({ key: "grant" });

    const grantProvider = provider === "local" ? "email" : provider;

    if (!_.get(grantSettings, [grantProvider, "enabled"])) {
      throw new ApplicationError("This provider is disabled");
    }

    if (provider === "local") {
      await validateCallbackBody(params);

      const { identifier } = params;

      // Check if the user exists.
      const user = await strapi
        .query("plugin::users-permissions.user")
        .findOne({
          where: {
            provider,
            $or: [
              { email: identifier.toLowerCase() },
              { username: identifier },
            ],
          },
        });

      if (!user) {
        throw new ValidationError("Invalid identifier or password");
      }

      if (!user.password) {
        throw new ValidationError("Invalid identifier or password");
      }

      const validPassword = await strapi
        .plugin("users-permissions")
        .service("user")
        .validatePassword(params.password, user.password);

      if (!validPassword) {
        throw new ValidationError("Invalid identifier or password");
      }

      const advancedSettings = await store.get({ key: "advanced" });
      const requiresConfirmation = _.get(
        advancedSettings,
        "email_confirmation"
      );

      if (requiresConfirmation && user.confirmed !== true) {
        throw new ApplicationError("Your account email is not confirmed");
      }

      if (user.blocked === true) {
        throw new ApplicationError(
          "Your account has been blocked by an administrator"
        );
      }

      // Shouldn't we do this conditionally - only if the user is new?
      await klaviyoAddUserProfile(user.email);

      if (!user.stripeCustomerId) {
        const newCustomer = await stripe.customers.create({
          email: user.email,
          name: user.username,
          metadata: {
            user_id: user.id,
          },
        });

        const updatedUser = await strapi.documents("plugin::users-permissions.user").update({
          documentId: user.id,
          data: {
            // stripeCustomerId is handled separately
          }
        });

        // Update stripeCustomerId separately
        await strapi.plugin('users-permissions').service('user').edit(user.id, {
          stripeCustomerId: newCustomer.id
        });

        user.stripeCustomerId = newCustomer.id;

        strapi
        .plugin("email-designer")
        .service("email")
        .sendTemplatedEmail(
          {
            to: user.email,
            from: process.env["SMTP_USERNAME"],
          },
          {
            templateReferenceId: 10,
          },
          {
            user: {
              username: user.username
            }
          }
        );
      }

      return ctx.send({
        jwt: getService("jwt").issue({ id: user.id }),
        user: await sanitizeUser(user, ctx),
      });
    }

    // Connect the user with the third-party provider.
    try {
      const user = await getService("providers").connect(provider, ctx.query);

      if (user.blocked) {
        throw new ForbiddenError(
          "Your account has been blocked by an administrator"
        );
      }

      await klaviyoAddUserProfile(user.email);

      if (!user.stripeCustomerId) {
        const newCustomer = await stripe.customers.create({
          email: user.email,
          name: user.username,
          metadata: {
            user_id: user.id,
          },
        });

        const updatedUser = await strapi.documents("plugin::users-permissions.user").update({
          documentId: user.id,
          data: {
            // stripeCustomerId is handled separately
          }
        });

        // Update stripeCustomerId separately
        await strapi.plugin('users-permissions').service('user').edit(user.id, {
          stripeCustomerId: newCustomer.id
        });

        user.stripeCustomerId = newCustomer.id;

        strapi
        .plugin("email-designer")
        .service("email")
        .sendTemplatedEmail(
          {
            to: user.email,
            from: process.env["SMTP_USERNAME"],
          },
          {
            templateReferenceId: 10,
          },
          {
            user: {
              username: user.username
            }
          }
        );
      }

      return ctx.send({
        jwt: getService("jwt").issue({ id: user.id }),
        user: await sanitizeUser(user, ctx),
      });
    } catch (error) {
      throw new ApplicationError(error.message);
    }
  };

  // TODO:
  plugin.controllers.auth.register = async (ctx) => {
    const { email } = ctx.request.body;

    await registerController(ctx);

    await klaviyoAddUserProfile(email);

    const newCustomer = await stripe.customers.create({
      email,
    });

    // bind stripe customer id
    const user = ctx.response._body.user;
    const updatedUser = await strapi.documents("plugin::users-permissions.user").update({
      documentId: user.id,
      data: {
        // stripeCustomerId is handled separately
      }
    });

    // Update stripeCustomerId separately
    await strapi.plugin('users-permissions').service('user').edit(user.id, {
      stripeCustomerId: newCustomer.id
    });

    user.stripeCustomerId = newCustomer.id;
  };

  return plugin;
}
