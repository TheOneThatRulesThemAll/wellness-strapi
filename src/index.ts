import Stripe from "stripe";
import crypto from "crypto";

export default {
  register({ strapi }: { strapi: any }) {},

  async bootstrap({ strapi }: { strapi: any }) {
    await strapi.db.lifecycles.subscribe({
      models: ["plugin::users-permissions.user"],
      async afterCreate(event) {
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
        //@ts-ignore
        const { id, email, confirmed, username } = event.result;

        if (confirmed) {
          await strapi
            .plugin("email-designer")
            .service("email")
            .sendTemplatedEmail(
              {
                to: email,
                from: process.env["SMTP_USERNAME"],
                replyTo: process.env["SMTP_USERNAME"],
              },
              {
                templateReferenceId: 10,
              },
              {
                user: {
                  username: username,
                },
              }
            );
          return;
        }

        const newCustomer = await stripe.customers.create({
          email,
          name: username,
          metadata: {
            user_id: id,
          },
        });

        const confirmationToken = crypto.randomBytes(20).toString("hex");

        await strapi.documents("plugin::users-permissions.user").update({
          documentId: id,
          data: {
            confirmationToken,
          }
        });

        // Update stripeCustomerId separately if needed
        await strapi.plugin('users-permissions').service('user').edit(id, {
          stripeCustomerId: newCustomer.id
        });

        await strapi
          .plugin("email-designer")
          .service("email")
          .sendTemplatedEmail(
            {
              to: email,
              from: process.env["SMTP_USERNAME"],
              replyTo: process.env["SMTP_USERNAME"],
            },
            {
              templateReferenceId: 11,
            },
            {
              user: {
                username: username,
              },
              confirmationToken: confirmationToken,
            }
          );
      },
    });

    await strapi.db.lifecycles.subscribe({
      models: ["admin::user"],
      async afterCreate(data) {
        const { email, firstname, lastname, registrationToken } =
          //@ts-ignore
          data.result as {
            email: string;
            registrationToken: string;
            firstname: string;
            lastname: string;
          };

        await strapi.plugins["email"].services.email.send({
          to: email,
          from: process.env["SMTP_USERNAME"],
          subject: "Welcome to eWellness!",
          text: `Hello ${firstname} ${lastname}!\n
To complete your registration, please click the following link to activate your account: ${process.env["PUBLIC_URL"]}/admin/auth/register?registrationToken=${registrationToken}`,
        });
      },
    });

    await strapi.admin.services.permission.conditionProvider.register({
      displayName: "Article belongs to client",
      name: "article-belongs-to-client",
      plugin: "admin",

      handler: async (user) => {
        return {
          "client.id": user.id,
        };
      },
    });

    await strapi.admin.services.permission.conditionProvider.register({
      displayName: "Article belongs to client and waiting for review",
      name: "article-belongs-to-client-and-waiting-for-review",
      plugin: "admin",

      handler: async (user) => {
        return {
          "client.id": user.id,
          stage: "Client_review",
        };
      },
    });
  },
};
