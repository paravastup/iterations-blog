import type { Metadata } from 'next';
import PostCard from '@/components/PostCard';
import { getAllPosts } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'All Posts',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <div className="page-title-section">
        <div className="wide-width">
          <h1 className="page-title">All Posts</h1>
          <p className="page-description">
            Every post, from AI engineering deep-dives to project retrospectives.
          </p>
        </div>
      </div>

      <section className="section-padding">
        <div className="wide-width">
          {posts.length > 0 ? (
            <div className="posts-grid">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="section-subtitle">No posts yet. Check back soon.</p>
          )}
        </div>
      </section>
    </>
  );
}
