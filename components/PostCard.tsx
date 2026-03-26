import Link from 'next/link';
import type { Post } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const category = CATEGORIES.find((c) => c.slug === post.category);
  const categoryName = category ? category.name : post.category;

  return (
    <Link href={`/blog/${post.slug}`} className="post-card">
      <span className="post-tag">{categoryName}</span>
      <h3 className="post-card-title">{post.title}</h3>
      <p className="post-excerpt">{post.excerpt}</p>
      <p className="post-meta">
        {post.date} // {post.readingTime}
      </p>
    </Link>
  );
}
