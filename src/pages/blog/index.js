import React, { useEffect, useState } from "react";
import { Typography } from "@material-tailwind/react";
import { getBlogPosts } from "../../serives/blogAPi";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      const res = await getBlogPosts();
      if (res.status) {
        setBlogs(res.data);
      }
      setLoading(false);
    };
    fetchBlogs();
  }, []);

  return (
    <div className="w-[85%] mx-auto py-3">
      <Typography variant="h1" className="font-semibold text-2xl lg:text-[50px] mb-10 font-outfit">
        Blog
      </Typography>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <div>Загрузка...</div>
        ) : blogs.length === 0 ? (
          <div>Нет новостей</div>
        ) : (
          blogs.map((item) => (
            <article key={item.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => window.location.href = `/blog/${item.slug}`}
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  alt={item.title}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                  src={item.featured_image}
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[rgb(250,137,107)]/10 text-[rgb(250,137,107)]">
                    {item.category?.name}
                  </span>
                  <span className="text-xs text-gray-500">
                    {item.created_at ? item.created_at.slice(0, 10).split('-').reverse().join('/') : ''}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{item.title}</h3>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{item.author?.first_name} {item.author?.last_name}</span>
                  <span className="flex items-center gap-1">
                    <i className="ri-eye-line"></i>{item.view_count}
                  </span>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
};

export default Blog;
