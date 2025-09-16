import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getBlogDetail, getPopularPosts } from "../../../services/blogApi";
import Image from "next/image";
import { useTranslation } from "react-i18next";

const BlogDetail = () => {
  const router = useRouter();
  const { slug } = router.query;
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [popular, setPopular] = useState([]);
  const lang = router.locale || 'ru';
  const { t } = useTranslation();

  useEffect(() => {
    if (!slug) return;
    const fetchBlog = async () => {
      setLoading(true);
      const res = await getBlogDetail(slug, lang);
      if (res.status) {
        setBlog(res.data);
      } else {
        setBlog(null);
      }
      setLoading(false);
    };
    fetchBlog();
  }, [slug, lang]);

  useEffect(() => {
    const fetchPopular = async () => {
      const res = await getPopularPosts();
      if (res.status) setPopular(res.data);
    };
    fetchPopular();
  }, []);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-8">{t('blog_loading')}</div>;
  if (!blog) return <div className="max-w-7xl mx-auto px-4 py-8">{t('blog_not_found')}</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <article className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-8 pb-0">
              <div className="mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-[rgb(239,48,94)]/10 text-[rgb(239,48,94)]">
                  {blog.category?.name}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">{blog.title}</h1>
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[rgb(239,48,94)] rounded-full flex items-center justify-center">
                    <i className="ri-user-fill text-white text-sm"></i>
                  </div>
                  <span className="font-medium">{t('blog_author')}: {blog.author?.first_name} {blog.author?.last_name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-calendar-line text-gray-400"></i>
                  </div>
                  <span>{t('blog_date')}: {blog.created_at ? blog.created_at.slice(0, 10).split('-').reverse().join('/') : ''}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-eye-line text-gray-400"></i>
                  </div>
                  <span>{t('blog_views')}: {blog.view_count}</span>
                </div>
              </div>
            </div>
            <div className="px-8 mb-8">
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-gray-100">
                <Image alt={blog.title} className="w-full h-full object-cover object-top" src={blog.featured_image} width={800} height={450} priority={false} />
              </div>
            </div>
            <div className="px-8 pb-8">
              <div className="prose prose-lg max-w-none mb-8" style={{
                '--tw-prose-body': 'rgb(55, 65, 81)',
                '--tw-prose-headings': 'rgb(17, 24, 39)',
                '--tw-prose-lead': 'rgb(75, 85, 99)',
                '--tw-prose-links': 'rgb(239, 48, 94)',
                '--tw-prose-bold': 'rgb(17, 24, 39)',
                '--tw-prose-counters': 'rgb(107, 114, 128)',
                '--tw-prose-bullets': 'rgb(209, 213, 219)',
                '--tw-prose-hr': 'rgb(229, 231, 235)',
                '--tw-prose-quotes': 'rgb(17, 24, 39)',
                '--tw-prose-quote-borders': 'rgb(229, 231, 235)',
                '--tw-prose-captions': 'rgb(107, 114, 128)',
                '--tw-prose-code': 'rgb(17, 24, 39)',
                '--tw-prose-pre-code': 'rgb(229, 231, 235)',
                '--tw-prose-pre-bg': 'rgb(31, 41, 55)',
                '--tw-prose-th-borders': 'rgb(209, 213, 219)',
                '--tw-prose-td-borders': 'rgb(229, 231, 235)',
              }}>
                <div dangerouslySetInnerHTML={{ __html: blog.full_content }} />
              </div>
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('blog_tags')}</h3>
                <div className="flex flex-wrap gap-2">
                  {blog.hashtags?.map((tag) => (
                    <span key={tag.id} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-[rgb(239,48,94)]/10 hover:text-[rgb(239,48,94)] transition-colors cursor-pointer">
                      #{tag.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <div className="w-6 h-6 flex items-center justify-center mr-2">
                <i className="ri-time-line text-[rgb(239,48,94)]"></i>
              </div>
              {t('blog_popular')}
            </h3>
            <div className="space-y-4">
              {popular.map((item) => (
                <article key={item.id} className="group cursor-pointer border-b border-gray-100 last:border-b-0 pb-4 last:pb-0" onClick={() => router.push(`/blog/${item.slug}`)}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                        <Image alt={item.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300" src={item.featured_image} width={64} height={64} priority={false} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 group-hover:text-[rgb(239,48,94)] transition-colors mb-2 leading-snug">{item.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><i className="ri-calendar-line"></i>{t('blog_date')}: {item.created_at ? item.created_at.slice(0, 10).split('-').reverse().join('/') : ''}</span>
                        <span className="flex items-center gap-1"><i className="ri-eye-line"></i>{t('blog_views')}: {item.view_count}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t">
              <button className="w-full bg-[rgb(239,48,94)] text-white px-4 py-2 rounded-lg hover:bg-[rgb(240,127,97)] transition-colors font-medium text-sm whitespace-nowrap cursor-pointer" onClick={() => router.push('/blog')}>
                {t('see_all')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
