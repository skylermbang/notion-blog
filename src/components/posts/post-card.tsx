'use client';

import Image from 'next/image';
import Link from 'next/link';

import CategoryList from '@/components/category-list';
import { Post } from '@/types/post';
import { getPostCover } from '@/utils/get-post-cover';

export default function PostCard({
  post: { slug, title, date, cover, categories, blurUrl },
  basePath = 'blog',
}: {
  post: Post;
  basePath?: string;
}) {
  return (
    <Link href={`/${basePath}/${slug}`}>
      <article className="mx-auto flex max-w-[25rem] flex-col overflow-hidden rounded-xl shadow-xl shadow-gray-400 transition-all duration-300 hover:scale-[1.05] hover:shadow-2xl dark:shadow-black">
        <div className="relative h-60">
          <Image
            src={getPostCover(cover, slug)}
            alt="cover image"
            fill
            style={{ objectFit: 'cover' }}
            placeholder={blurUrl ? 'blur' : 'empty'}
            blurDataURL={blurUrl}
          />
        </div>
        <div className="flex h-48 flex-col p-4">
          <h3 className="line-clamp-2 h-16 text-2xl font-bold">{title}</h3>
          <time className="mb-4 mt-2 pl-2 text-sm text-gray-400">{date}</time>
          <CategoryList categories={categories} />
        </div>
      </article>
    </Link>
  );
}
