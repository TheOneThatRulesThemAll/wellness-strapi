import pluginId from "../admin/src/pluginId";

export default ({ strapi }: { strapi: any }) => {
  strapi.customFields.register({
    name: "readingtime",
    plugin: pluginId,
    type: "integer",
  });
};
