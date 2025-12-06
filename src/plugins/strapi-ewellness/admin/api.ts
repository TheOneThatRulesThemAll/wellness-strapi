import { request } from "@strapi/helper-plugin";
import pluginId from "./src/pluginId";

const compare = async (lh: string, rh: string) => {
  try {
    const data = await request(`/${pluginId}/utils/compare`, {
      method: "POST",
      body: {
        lh,
        rh,
      },
    });
    return data;
  } catch {
    return null;
  }
};

export { compare };
