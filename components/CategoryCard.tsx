import Link from 'next/link';
import type { Category } from '@/lib/types';

interface CategoryCardProps {
  category: Category;
  index: number;
}

export default function CategoryCard({ category, index }: CategoryCardProps) {
  const num = String(index + 1).padStart(2, '0');

  return (
    <Link href={`/category/${category.slug}`} className="category-card">
      <p className="category-number">{num}</p>
      <h3 className="category-name">{category.name}</h3>
      <p className="category-desc">{category.description}</p>
      <p className="category-count">
        {category.count} {category.count === 1 ? 'post' : 'posts'}
      </p>
    </Link>
  );
}
