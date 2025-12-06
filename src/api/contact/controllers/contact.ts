import utils, { errors } from "@strapi/utils";
import z from "zod";

const { ApplicationError } = errors;

const requestBodySchema = z.object({
  email: z.string().email().min(1),
  topic: z.string().min(1),
  subject: z.string().min(1),
  message: z.string().min(1),
});

export default {
  sendContactEmail: async (ctx) => {
    try {
      const { email, message, subject, topic } = requestBodySchema.parse(
        ctx.request.body
      );

      const generalSettings = await strapi.documents("api::general.general").findMany();
      const firstSetting = generalSettings[0] as any;
      const { formRecipientEmail } = firstSetting || {};

      if (!formRecipientEmail) {
        throw "form recipient email not found";
      }

      await strapi.plugin("email-designer").service("email").sendTemplatedEmail(
        {
          to: formRecipientEmail,
          from: process.env["SMTP_USERNAME"],
          replyTo: email,
        },
        {
          templateReferenceId: 20,
        },
        {
          form: {
            subject,
            topic,
            email,
            message,
          },
        }
      );

      // await strapi.plugins["email"].services.email.send({
      //   to: formRecipientEmail,
      //   from: process.env["SMTP_USERNAME"],
      //   subject: `Contact form: ${subject}`,
      //   replyTo: email,
      //   text: `<p>Subject: ${subject}</p>
      //   <p>Topic: ${topic}</p>
      //   <p>Reply to: ${email}</p>
      //   <p>Message:</p>
      //   <p>${message}</p>`,
      // });

      ctx.send({ message: "Form sent" }, 200);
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
