import { useCMEditViewDataManager } from "@strapi/helper-plugin";
import { isEqual } from "lodash";
import { request } from "@strapi/helper-plugin";
import { useEffect, useState } from "react";

export const useGetArticleLink = () => {
  const { initialData } = useCMEditViewDataManager();

  const [link, setLink] = useState<string | null>(null);

  useEffect(() => {
    const get = async () => {
      const { link: newLink } = await request(`/strapi-ewellness/getlink`, {
        method: "POST",
        body: {
          id: initialData.id,
        },
      });
      setLink(newLink);
    };

    get();
  }, []);

  return { link };
};
