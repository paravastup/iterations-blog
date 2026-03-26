import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PostCard from '@/components/PostCard';
import { getPostsByCategory } from '@/lib/posts';
import { CATEGORIES } from '@/lib/types';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) {
    return { title: 'Category Not Found' };
  }
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const posts = getPostsByCategory(slug);

  return (
    <>
      <div className="page-title-section">
        <div className="wide-width">
          <p className="section-heading">Category</p>
          <h1 className="page-title">{category.name}</h1>
          <p className="page-description">{category.description}</p>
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
            <p className="section-subtitle">
              No posts in this category yet. Check back soon.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
