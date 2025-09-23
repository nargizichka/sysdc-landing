import React, { useEffect, useState } from "react";
import { Typography } from "@material-tailwind/react";
import { getBlogPosts } from "@/serives/blogAPi";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import Image from "next/image";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { t } = useTranslation();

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
        {t('blog_title')}
      </Typography>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <div>{t('blog_loading')}</div>
        ) : blogs.length === 0 ? (
          <div>{t('blog_empty')}</div>
        ) : (
          blogs.map((item) => (
              <article
                  key={item.id}
                  className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => router.push(`/blog/${item.slug}`)}
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <Image
                      alt={item.title}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                      src={item.featured_image}
                      width={800}
                      height={450}
                      priority={false}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[rgb(239,48,94)]/10 text-[rgb(239,48,94)]">
        {item.category?.name}
      </span>
                    <span className="text-xs text-gray-500">
        {item.created_at ? item.created_at.slice(0, 10).split("-").reverse().join("/") : ""}
      </span>
                  </div>

                  {/* Blog title */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Short content (description preview) */}
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {item.short_content}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500">
      <span>
        {t("blog_author")}: {item.author?.first_name} {item.author?.last_name}
      </span>
                    <span className="flex items-center gap-1">
        <i className="ri-eye-line"></i>
                      {t("blog_views")}: {item.view_count}
      </span>
                  </div>
                </div>
              </article>

          ))
        )}
      </div>
      {/*<div className="mt-6 pt-4 border-t">*/}
      {/*  <button className="w-full bg-[rgb(239,48,94)] text-white px-4 py-2 rounded-lg hover:bg-[rgb(240,127,97)] transition-colors font-medium text-sm whitespace-nowrap cursor-pointer" onClick={() => router.push('/blog')}>*/}
      {/*    {t('see_all')}*/}
      {/*  </button>*/}
      {/*</div>*/}
    </div>
  );
};

export default Blog;
