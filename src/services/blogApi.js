import axiosClient from '../lib/axiosClient';

export const getBlogDetail = async (slug, lang = 'ru') => {
  try {
    const res = await axiosClient.get(`/blog/posts/${slug}`, {
      headers: {
        'Accept': 'application/json',
        'Accept-Language': lang,
      },
    });
    return res.data;
  } catch (error) {
    return { status: false, data: null, errors: [error.message] };
  }
};

export const getPopularPosts = async () => {
  try {
    const res = await axiosClient.get('/blog/popular?limit=5', {
      headers: {
        'Accept': 'application/json',
      },
    });
    return res.data;
  } catch (error) {
    return { status: false, data: [], errors: [error.message] };
  }
};

