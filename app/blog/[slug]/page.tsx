import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { remark } from 'remark';
import html from 'remark-html';
import { getAllPosts, getPostBySlug } from '@/lib/posts';
import { CATEGORIES } from '@/lib/types';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: 'Post Not Found' };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const processed = await remark().use(html).process(post.content);
  const contentHtml = processed.toString();

  const category = CATEGORIES.find((c) => c.slug === post.category);
  const categoryName = category ? category.name : post.category;

  // NOTE: contentHtml is derived from local MDX files we control (not user
  // input), so dangerouslySetInnerHTML is safe here. No external / untrusted
  // content is rendered.
  return (
    <>
      <div className="post-header">
        <div className="content-width">
          <Link
            href={`/category/${post.category}`}
            className="post-header-tag"
          >
            {categoryName}
          </Link>
          <h1 className="post-single-title">{post.title}</h1>
          <p className="post-single-meta">
            {post.date} // {post.readingTime}
          </p>
        </div>
      </div>

      <article className="post-content content-width">
        <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
      </article>
    </>
  );
}
