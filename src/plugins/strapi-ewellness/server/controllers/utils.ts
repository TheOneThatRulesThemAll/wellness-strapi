import { diff } from "diffblazer";

export default {
  compare(ctx: { request: { body: { oldHtml: string; newHtml: string } } }) {
    const { newHtml, oldHtml } = ctx.request.body;

    const difference = diff(oldHtml, newHtml);

    return { diff: difference.toString() };
  },
};
