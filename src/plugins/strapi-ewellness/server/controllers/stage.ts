//@ts-nocheck

export default {
  async set(ctx: {
    request: { body: { id: number; stage: string; reviewContent: string } };
  }) {
    const { id, stage, reviewContent } = ctx.request.body;

    console.log(ctx.request.body);

    try {
      await strapi.documents("api::article.article").update({
        documentId: "__TODO__",

        data: {
          stage,
          reviewContent,
        }
      });
      return { success: true };
    } catch (error) {
      throw { success: false };
    }
  },
};
