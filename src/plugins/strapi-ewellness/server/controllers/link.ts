//@ts-nocheck

export default {
  async get(ctx: { request: { body: { id: number } } }) {
    const { id } = ctx.request.body;

    try {
      const article = await strapi.documents("api::article.article").findOne({
        documentId: "__TODO__",
        populate: ["category"]
      });

      if (article.category === null) return { link: false };

      const categorySlug = article.category.slug;
      const articleSlug = article.slug;

      const link = `${process.env.FRONTEND_URL}/${categorySlug}/${articleSlug}`;

      return { link };
    } catch (error) {
      console.log(error);
      return { link: false };
    }
  },
};
