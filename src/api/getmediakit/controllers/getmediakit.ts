import z from "zod";

import { errors } from "@strapi/utils";

const { ApplicationError } = errors;

const requestBodySchema = z.object({
  name: z.string(),
  companyName: z.string(),
  email: z.string().email(),
  website: z.string().url(),
  phoneNumber: z.string(),
  marketSegment: z.string(),
});

export default {
  getMediaKit: async (ctx) => {
    try {
      const { name, email, companyName, website, phoneNumber, marketSegment } =
        requestBodySchema.parse(ctx.request.body);

      // The media kit will be sent manually by the admin upon request

      // const { mediakitFile } = await strapi.entityService.findMany(
      //   "api::general.general",
      //   {
      //     populate: ["mediakitFile"],
      //   }
      // );
      //
      // if (!mediakitFile) {
      //   throw "media kit file not found";
      // }

      await strapi.plugin("email-designer").service("email").sendTemplatedEmail(
        {
          to: email,
          from: process.env["SMTP_USERNAME"],
          replyTo: email,
        },
        {
          templateReferenceId: 21,
        },
        {
          form: {
            name,
            companyName,
            email,
            website,
            phoneNumber,
            marketSegment,
          },
        }
      );

      // await strapi.plugins["email"].services.email.send({
      //   to: email,
      //   from: process.env["SMTP_USERNAME"],
      //   subject: "Your mediakit",
      //   text: `<p>Hello ${name}!</p>
      //   <p>Here is your media kit:</p>
      //   <a href=${mediaKitFileUrl}>Download media kit</a>`,
      // });

      ctx.send({ message: "Media kit sent" }, 200);
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new ApplicationError("Invalid request");
      } else {
        console.error("Failed to send media kit:", error);
        throw new ApplicationError("An error occurred");
      }
    }
  },
};
