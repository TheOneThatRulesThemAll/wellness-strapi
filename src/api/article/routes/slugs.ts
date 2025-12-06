/**
 * article router
 */

export default {
  routes: [
    {
      method: "GET",
      path: "/article/slugs",
      handler: "slugs.getSlugs",
    },
    {
      method: "GET",
      path: "/article/slug/:slug",
      handler: "slugs.findOneBySlug",
    },
    {
      method: "GET",
      path: "/article/slug/:slug/premium",
      handler: "slugs.isArticlePremium",
    },
    {
      method: "GET",
      path: "/article/slug/:slug/related",
      handler: "slugs.relatedArticles",
    },
    {
      method: "GET",
      path: "/article/slug/:slug/category",
      handler: "slugs.getCategoryArticle",
    },
    {
      method: "GET",
      path: "/article/categories/:slug",
      handler: "slugs.getRandomArticleByCategorySlug",
    },
    {
      method: "GET",
      path: "/article/subtitles/:slug",
      handler: "slugs.getArticleSubtitles",
    },
    {
      method: "GET",
      path: "/article/:slug/client",
      handler: "slugs.clientFindBySlug",
    },
    {
      method: "POST",
      path: "/article/reviewcontent",
      handler: "slugs.reviewContent",
    },
    {
      method: "GET",
      path: "/article/:slug/content",
      handler: "slugs.content",
    },
    {
      method: "POST",
      path: "/article/updateseolinks",
      handler: "slugs.updateSeoLinks",
    },
    {
      method: "GET",
      path: "/article/nextarticles/:slug",
      handler: "slugs.nextArticles",
    },
    {
      method: "GET",
      path: "/sitemap/articles",
      handler: "slugs.getArticlesToSiteMap",
    },
    {
      method: "POST",
      path: "/article/accept",
      handler: "slugs.acceptArticle",
    },
  ],
};
