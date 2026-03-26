import Link from 'next/link';
import Hero from '@/components/Hero';
import PostCard from '@/components/PostCard';
import CategoryCard from '@/components/CategoryCard';
import AboutSection from '@/components/AboutSection';
import Newsletter from '@/components/Newsletter';
import { getAllPosts } from '@/lib/posts';
import { CATEGORIES } from '@/lib/types';
import type { Category } from '@/lib/types';

export default function HomePage() {
  const posts = getAllPosts();
  const featuredPost = posts[0];
  const recentPosts = posts.slice(1, 4);

  // Build categories with live counts
  const categoriesWithCounts: Category[] = CATEGORIES.map((cat) => ({
    ...cat,
    count: posts.filter((p) => p.category === cat.slug).length,
  }));

  return (
    <>
      <Hero />

      {featuredPost && (
        <section className="section-padding animate-on-scroll">
          <div className="wide-width">
            <p className="section-heading">Latest</p>
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="featured-post-card"
            >
              <span className="featured-tag">
                {CATEGORIES.find((c) => c.slug === featuredPost.category)
                  ?.name ?? featuredPost.category}
              </span>
              <h2 className="featured-title">{featuredPost.title}</h2>
              <p className="featured-excerpt">{featuredPost.excerpt}</p>
              <p className="featured-meta">
                {featuredPost.date} // {featuredPost.readingTime}
              </p>
            </Link>
          </div>
        </section>
      )}

      <section className="section-padding animate-on-scroll">
        <div className="wide-width">
          <p className="section-heading">Categories</p>
          <h2 className="section-title">Explore by Topic</h2>
          <div className="categories-grid stagger-children">
            {categoriesWithCounts.map((cat, i) => (
              <CategoryCard key={cat.slug} category={cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {recentPosts.length > 0 && (
        <section className="section-padding animate-on-scroll">
          <div className="wide-width">
            <p className="section-heading">Recent</p>
            <h2 className="section-title">Recent Posts</h2>
            <div className="posts-grid stagger-children">
              {recentPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="animate-on-scroll">
        <AboutSection />
      </section>

      <section className="animate-on-scroll">
        <Newsletter />
      </section>
    </>
  );
}
