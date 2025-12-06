import utils, { errors } from "@strapi/utils";

const { ApplicationError } = errors;

export default {
  handleNew: async (ctx) => {
    const { body } = ctx.request;

    if (body.type !== "invoice.payment_succeeded") {
      ctx.send({ success: true }, 202);
      return;
    }

    const { articleId, plan } =
      body.data?.object?.subscription_details?.metadata ?? {};

    if (!articleId || !plan) {
      ctx.send({ success: true }, 202);
      return;
    }

    const generalSettings = await strapi.documents("api::general.general").findMany();
    const firstSetting = generalSettings[0] as any;
    const { formRecipientEmail } = firstSetting || {};

    if (formRecipientEmail) {
      await strapi
        .plugin("email-designer")
        .service("email")
        .sendTemplatedEmail(
          {
            to: formRecipientEmail,
            from: process.env["SMTP_USERNAME"],
          },
          {
            templateReferenceId: 52,
          },
          {
            plan,
            article: {
              id: articleId,
            },
          }
        );
    }

    // const { formRecipientEmail } = await strapi.entityService.findMany(
    //   "api::general.general"
    // );

    // if (!formRecipientEmail) {
    //   throw "form recipient email not found";
    // }

    // await strapi.plugin("email-designer").service("email").sendTemplatedEmail(
    //   {
    //     to: formRecipientEmail,
    //     from: process.env["SMTP_USERNAME"],
    //     replyTo: email,
    //   },
    //   {
    //     templateReferenceId: 20,
    //   },
    //   {
    //     form: {
    //       subject,
    //       topic,
    //       email,
    //       message,
    //     },
    //   }
    // );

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

    // ctx.send({ message: "Form sent" }, 200);
    // } catch (error) {
    //   if (error instanceof z.ZodError) {
    //     throw new ApplicationError("Invalid request");
    //   } else {
    //     console.error("Failed to send media kit:", error);
    //     throw new ApplicationError("An error occurred");
    //   }
    // }
  },
};
