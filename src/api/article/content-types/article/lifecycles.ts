
/*
 *
 * ============================================================
 * WARNING: THIS FILE HAS BEEN COMMENTED OUT
 * ============================================================
 *
 * CONTEXT:
 *
 * The lifecycles.js file has been commented out to prevent unintended side effects when starting Strapi 5 for the first time after migrating to the document service.
 *
 * STRAPI 5 introduces a new document service that handles lifecycles differently compared to previous versions. Without migrating your lifecycles to document service middlewares, you may experience issues such as:
 *
 * - `unpublish` actions triggering `delete` lifecycles for every locale with a published entity, which differs from the expected behavior in v4.
 * - `discardDraft` actions triggering both `create` and `delete` lifecycles, leading to potential confusion.
 *
 * MIGRATION GUIDE:
 *
 * For a thorough guide on migrating your lifecycles to document service middlewares, please refer to the following link:
 * [Document Services Middlewares Migration Guide](https://docs.strapi.io/dev-docs/migration/v4-to-v5/breaking-changes/lifecycle-hooks-document-service)
 *
 * IMPORTANT:
 *
 * Simply uncommenting this file without following the migration guide may result in unexpected behavior and inconsistencies. Ensure that you have completed the migration process before re-enabling this file.
 *
 * ============================================================
 */

// import { JSDOM } from "jsdom";
// import { errors } from "@strapi/utils";
// const { ApplicationError } = errors;
// 
// export default {
//   async beforeUpdate(data) {
//     const { stage } = data.params.data;
//     const { id } = data.params.where;
// 
//     const currentData = await strapi.entityService.findOne(
//       "api::article.article",
//       id,
//       {
//         populate: ["client", "mainImage", "createdBy", "category"],
//       }
//     );
// 
//     const { category } = currentData;
// 
//     console.log(currentData);
// 
//     const switchedToClientReview =
//       currentData.stage !== "Client_review" && stage === "Client_review";
// 
//     const switchedToReadyToPublish =
//       currentData.stage !== "Ready_to_publish" && stage === "Ready_to_publish";
// 
//     if (!currentData.client && switchedToClientReview) {
//       throw new ApplicationError(
//         "Before switching to client review, please assign a client to the article."
//       );
//     }
// 
//     if (switchedToReadyToPublish && currentData.client) {
//       const { email } = currentData.client;
// 
//       await strapi
//         .plugin("email-designer")
//         .service("email")
//         .sendTemplatedEmail(
//           {
//             to: email,
//             from: process.env["SMTP_USERNAME"],
//             replyTo: process.env["SMTP_USERNAME"],
//             bcc: currentData.createdBy?.email,
//           },
//           {
//             templateReferenceId: 30,
//           },
//           {
//             article: {
//               title: currentData.title,
//               image: currentData.mainImage?.url,
//               category: category.slug,
//               slug: currentData.slug,
//             },
//           }
//         );
//     }
// 
//     if (switchedToClientReview && currentData.client) {
//       const { email } = currentData.client;
// 
//       await strapi
//         .plugin("email-designer")
//         .service("email")
//         .sendTemplatedEmail(
//           {
//             to: email,
//             from: process.env["SMTP_USERNAME"],
//             replyTo: process.env["SMTP_USERNAME"],
//             bcc: currentData.createdBy?.email,
//           },
//           {
//             templateReferenceId: 31,
//           },
//           {
//             article: {
//               title: currentData.title,
//               slug: currentData.slug,
//               image: currentData.mainImage?.url,
//             },
//           }
//         );
//     }
//   },
//   async afterUpdate(event) {
//     // const { publishedAt } = event.result ?? {};
// 
//     // const now = new Date();
// 
//     // const isRecentlyPublished =
//     //   publishedAt && now.getTime() - new Date(publishedAt).getTime() < 5000;
// 
//     const { where } = event.params;
//     const id = where.id;
// 
//     const currentData = await strapi.entityService.findOne(
//       "api::article.article",
//       id,
//       { populate: ["client", "category", "mainImage", "createdBy"] }
//     );
// 
//     // const category = currentData.category;
// 
//     // if (isRecentlyPublished) {
//     //   const hasClient = currentData.client !== null;
//     //   if (!hasClient || !category) return;
// 
//     //   const { email } = currentData.client;
// 
//     //   await strapi
//     //     .plugin("email-designer")
//     //     .service("email")
//     //     .sendTemplatedEmail(
//     //       {
//     //         to: email,
//     //         from: process.env["SMTP_USERNAME"],
//     //         replyTo: process.env["SMTP_USERNAME"],
//     //         bcc: ["ragome9062@fundapk.com", "pinosa6856@fundapk.com"],
//     //       },
//     //       {
//     //         templateReferenceId: 30,
//     //       },
//     //       {
//     //         article: {
//     //           title: currentData.title,
//     //           image: currentData.mainImage?.url,
//     //           category: category.slug,
//     //           slug: currentData.slug,
//     //         },
//     //       }
//     //     );
//     // }
// 
//     if (currentData.readingtime) return;
// 
//     const { document } = new JSDOM(currentData.content).window;
// 
//     const textContent = document.body.textContent;
// 
//     const words = textContent.split(" ").length;
//     const minutes = Math.max(1, Math.ceil(words / 200));
// 
//     await strapi.entityService.update("api::article.article", id, {
//       data: {
//         readingtime: minutes,
//       },
//     });
//   },
// };
// 