//@ts-nocheck

import { factories } from "@strapi/strapi";
import { errors } from "@strapi/utils";
import { sampleSize } from "lodash";
const { NotFoundError, ApplicationError } = errors;
import { JSDOM } from "jsdom";
import { extractPaths, getFullPopulateObject } from "../../../helpers";
import { stringify } from "qs";
import { z } from "zod";

export default factories.createCoreController(
  "api::article.article",
  ({ strapi }) => ({
    async getSlugs(ctx, next) {
      try {
        const contentType = strapi.contentType("api::article.article");
        const count = await strapi.documents(contentType.uid).count({
          filters: { stage: "Ready_to_publish" },
        });

        const slugs = await strapi.documents(contentType.uid).findMany({
          limit: count,
          //@ts-ignore
          fields: ["slug"],
          filters: { stage: "Ready_to_publish" },
        });

        return this.transformResponse(slugs);
      } catch (err) {
        ctx.body = err;
      }
    },
    async findOneBySlug(ctx) {
      const { slug } = ctx.params;

      const populateQS = getFullPopulateObject("api::article.article", 4, [
        "layout",
      ]);
      const populateConfig =
        populateQS === true ? "*" : (populateQS as any).populate ?? "*";

      const articles = await strapi
        .documents("api::article.article")
        .findMany({
          filters: { slug },
          populate: populateConfig,
          limit: 1,
          ...ctx.query,
        });

      const found = articles.at(0);
      if (!found) {
        throw new NotFoundError("Article not found");
      }

      const { reviewContent, ...safeArticle } = found as any;

      return this.transformResponse(safeArticle);
    },
    async isArticlePremium(ctx) {
      const { slug } = ctx.params;

      const article = await strapi.documents("api::article.article").findMany({ filters: { slug } });

      const firstArticle = article.at(0);

      if (!firstArticle) {
        throw new NotFoundError("Article not found");
      }

      ctx.body = firstArticle.paidContent;
    },
    async relatedArticles(ctx) {
      const { slug } = ctx.params;

      const article = await strapi.documents("api::article.article").findMany({ filters: { slug }, populate: ["category"], limit: 1 });

      const firstArticle = article.at(0);

      if (!firstArticle) {
        throw new NotFoundError("Article not found");
      }

      // Check if article has a category
      if (!firstArticle.category || !firstArticle.category.id) {
        // Return empty array if article doesn't have a category
        // This prevents the error and allows the page to load
        return this.transformResponse([]);
      }

      const relatedArticles = await strapi.documents("api::article.article").findMany({
        filters: {
          //@ts-ignore
          category: firstArticle.category.id,
          stage: "Ready_to_publish",
        },
        sort: "publishedAt:desc",
        populate: ["category"],
        fields: ["slug"],
      });

      const randomizedArticles = sampleSize(relatedArticles, 20);

      return this.transformResponse(randomizedArticles);
    },
    async getCategoryArticle(ctx) {
      const { slug } = ctx.params;

      const article = await strapi.documents("api::article.article").findMany({
        filters: { slug },
        populate: ["category"],
        limit: 1,
      });

      const firstArticle = article.at(0);

      if (!firstArticle) {
        throw new NotFoundError("Article not found");
      }

      return this.transformResponse(firstArticle.category);
    },
    async getRandomArticleByCategorySlug(ctx) {
      const { slug } = ctx.params;

      const category = await strapi.documents("api::category.category").findMany({ filters: { slug }, limit: 1 });

      const firstCategory = category.at(0);

      if (!firstCategory) {
        throw new NotFoundError("Category not found");
      }

      const articles = await strapi.documents("api::article.article").findMany({
        filters: {
          category: { id: firstCategory.id },
          stage: "Ready_to_publish",
        },
        populate: ["category", "mainImage"],
        limit: 2,
      });

      return this.transformResponse(articles);
    },
    async getArticleSubtitles(ctx) {
      const { slug } = ctx.params;

      const articles = await strapi.documents("api::article.article").findMany({ filters: { slug }, limit: 1 });

      const article = articles.at(0);

      if (!article) {
        throw new NotFoundError("Article not found");
      }

      const { document } = new JSDOM(article.content).window;
      const subtitles = Array.from(document.querySelectorAll("h2")).map(
        (subtitle) => subtitle.textContent
      );

      if (subtitles.length) return subtitles;

      // as a fallback find 5 sentences that contain min 15 and max 30 letters sentences and return as a array.

      const sentences = document.body.textContent.match(
        /([A-Z].*?[.!?])(?=\s+[A-Z]|$)/g
      );
      const filteredSentences = sentences.filter(
        (sentence) => sentence.length >= 15 && sentence.length <= 75
      );

      const randomSentences = filteredSentences.slice(0, 5);

      return randomSentences;
    },
    async clientFindBySlug(ctx) {
      const { slug } = ctx.params;

      const articles = await strapi.documents("api::article.article").findMany({ filters: { slug }, limit: 1, populate: ["client"] });

      const article = articles.at(0);

      if (!article) {
        throw new NotFoundError("Article not found");
      }

      if (!article.client) {
        return {};
      }

      const { password, resetPasswordToken, confirmationToken, ...safeClient } =
        article.client;

      return safeClient;
    },
    async reviewContent(ctx) {
      const schema = z.object({
        id: z.string(),
        content: z.string(),
      });

      const { data, error } = schema.safeParse(JSON.parse(ctx.request.body));

      if (error) {
        throw new ApplicationError("Invalid request");
      }

      const { content, id } = data;

      const updatedArticle = await strapi.documents("api::article.article").update({
        documentId: "__TODO__",

        data: {
          reviewContent: content,
          stage: "Client_requested_changes",
        },

        populate: ["createdBy"]
      });

      const { formRecipientEmail } = await strapi.documents("api::general.general").findMany();

      if (formRecipientEmail) {
        await strapi
          .plugin("email-designer")
          .service("email")
          .sendTemplatedEmail(
            {
              to: formRecipientEmail,
              from: process.env["SMTP_USERNAME"],
              bcc: updatedArticle.createdBy?.email,
            },
            {
              templateReferenceId: 51,
            },
            {
              article: {
                id,
              },
            }
          );
      }

      return this.transformResponse(updatedArticle);
    },
    async content(ctx) {
      const { slug } = ctx.params;

      const articles = await strapi.documents("api::article.article").findMany({
        filters: { slug },
        limit: 1,
        ...ctx.query,
      });

      const article = articles.at(0);

      if (!article) {
        throw new NotFoundError("Article not found");
      }

      const { reviewContent, content } = article;

      return this.transformResponse({ reviewContent, content });
    },
    async updateSeoLinks(ctx) {
      const schema = z.object({
        id: z.string(),
        links: z.array(z.string()),
      });

      const { data, error } = schema.safeParse(ctx.request.body);

      if (error) {
        throw new ApplicationError("Invalid request");
      }

      const { id, links } = data;

      const updated = await strapi.documents("api::article.article").update({
        documentId: "__TODO__",

        data: {
          seobacklinkLinks: links.map((link) => ({ entry: link })),
        },

        populate: ["createdBy"]
      });

      const { formRecipientEmail } = await strapi.documents("api::general.general").findMany();

      if (formRecipientEmail) {
        await strapi
          .plugin("email-designer")
          .service("email")
          .sendTemplatedEmail(
            {
              to: formRecipientEmail,
              from: process.env["SMTP_USERNAME"],
              bcc: updated.createdBy?.email,
            },
            {
              templateReferenceId: 50,
            },
            {
              links: links.map((link) => ({ link })),
              article: {
                id,
              },
            }
          );
      }

      return { success: true };
    },
    async nextArticles(ctx) {
      const { slug } = ctx.params;
      const { page } = ctx.request.query;

      if (!page || !slug) {
        throw new ApplicationError("Invalid request");
      }

      const article = await strapi.documents("api::article.article").findMany({ filters: { slug }, populate: ["category"], limit: 1 });

      const firstArticle = article.at(0);

      if (!firstArticle) {
        throw new NotFoundError("Article not found");
      }

      const relatedArticles = await strapi.documents("api::article.article").findMany({
        filters: {
          //@ts-ignore
          category: firstArticle.category.id,
          stage: "Ready_to_publish",
        },
        sort: "publishedAt:desc",
        fields: ["slug"],
        start: page,
        limit: 1,
      });

      const nextArticle = relatedArticles.at(0);

      if (!nextArticle) {
        throw new NotFoundError("Article not found");
      }

      return this.transformResponse(nextArticle);
    },
    async getArticlesToSiteMap(ctx) {
      const articles = await strapi.documents("api::article.article").findMany({
        limit: 0,
        populate: ["category"],
        filters: {
          stage: "Ready_to_publish",
        },
      });

      const categories = await strapi.documents("api::category.category").findMany({
        limit: 0,
      });

      const categoriesSlugs = categories.map((category) => `/${category.slug}`);

      const articlesSlugs = articles
        .filter((article) => article.category)
        .map((article) => {
          const { slug, category } = article;

          return `/${category.slug}/${slug}`;
        });

      return {
        articles: articlesSlugs,
        categories: categoriesSlugs,
      };
    },
    async acceptArticle(ctx) {
      const schema = z.object({
        id: z.string(),
      });

      const { data, error } = schema.safeParse(JSON.parse(ctx.request.body));

      if (error) {
        throw new ApplicationError("Invalid request");
      }

      const { id } = data;

      const updatedArticle = await strapi.documents("api::article.article").update({
        documentId: "__TODO__",

        data: {
          stage: "Client_approved",
        },

        populate: ["createdBy"]
      });

      const { formRecipientEmail } = await strapi.documents("api::general.general").findMany();

      if (formRecipientEmail) {
        await strapi
          .plugin("email-designer")
          .service("email")
          .sendTemplatedEmail(
            {
              to: formRecipientEmail,
              from: process.env["SMTP_USERNAME"],
              bcc: updatedArticle.createdBy?.email,
            },
            {
              templateReferenceId: 53,
            },
            {
              article: {
                id,
              },
            }
          );
      }

      return this.transformResponse(updatedArticle);
    },
  })
);
