import axiosClient from "../lib/axiosClient";

export const getBlogPosts = async ({
  orderby = "created_at",
  sort = "DESC",
  per_page = 10,
  page = 1,
  lang,
} = {}) => {
  try {
    const response = await axiosClient.get("/blog/posts", {
      params: { orderby, sort, per_page, page },
      headers: {
        "Accept-Language": localStorage.getItem("lang"),
      },
    });
    return response.data;
  } catch (error) {
    return { status: false, data: [], errors: [error.message] };
  }
};
