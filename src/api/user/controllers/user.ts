import utils, { errors } from "@strapi/utils";
import z from "zod";

const { ApplicationError, NotFoundError } = errors;

const activateAccountBodySchema = z.object({
  password: z.string().min(6),
});

export default {
  async activateDetails(ctx, next) {
    const { code } = ctx.params;

    console.log("!!!!!!!!!!!!!! REQUEST HANDLER");

    const users = await strapi.documents("plugin::users-permissions.user").findMany({
      filters: { confirmationToken: code },
      fields: ["email", "username"],
    });

    const user = users.at(0);

    if (!user) {
      throw new NotFoundError("User not found");
    }

    return user;
  },
  async activate(ctx) {
    const { code } = ctx.params;

    const users = await strapi.documents("plugin::users-permissions.user").findMany({
      filters: { confirmationToken: code },
      fields: ["email", "username"],
    });

    const user = users.at(0);

    if (!user) {
      throw new NotFoundError("User not found");
    }

    const { data, error } = activateAccountBodySchema.safeParse(
      ctx.request.body
    );

    if (error) {
      throw new ApplicationError("Invalid request");
    }

    await strapi.documents("plugin::users-permissions.user").update({
      documentId: String(user.id),
      data: {
        // confirmationToken is handled separately
      }
    });

    // Update confirmationToken separately
    await strapi.plugin('users-permissions').service('user').edit(user.id, {
      confirmationToken: null,
      confirmed: true
    });

    // Update password separately if needed
    if (data.password) {
      await strapi.plugin('users-permissions').service('user').edit(user.id, {
        password: data.password
      });
    }

    ctx.send({ message: "User activated" }, 200);
  },
  async checkStatus(ctx) {
    const currentUserId = ctx?.state?.user?.id;

    if (!currentUserId) {
      throw new ApplicationError("User not found");
    }

    const articlesCount = await strapi.documents("api::article.article").count({
      filters: { author: currentUserId },
    });

    const hasUserAnyArticles = articlesCount > 0;

    ctx.send({ isBusiness: hasUserAnyArticles });
  },
};
