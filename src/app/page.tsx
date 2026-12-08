import Link from 'next/link';

import PostCard from '@/components/posts/post-card';
import { getAllPostsFromNotion as getAlgoPosts } from '@/services/algo';
import { getAllPostsFromNotion as getBlogPosts } from '@/services/posts';

export const metadata = {
  title: 'Home',
  description: 'Software projects and notes on what I’m learning, by Skyler Minsu Bang.',
};

export const revalidate = 3600;

export default async function HomePage() {
  const [blogPosts, algoPosts] = await Promise.all([getBlogPosts(), getAlgoPosts()]);
  const recentPosts = [
    ...blogPosts.map((post) => ({ post, basePath: 'blog' })),
    ...algoPosts.map((post) => ({ post, basePath: 'algo' })),
  ]
    .filter(({ post }) => post.published)
    .sort((a, b) => b.post.date.localeCompare(a.post.date))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl space-y-12 pt-12 md:pt-20">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Skyler Minsu Bang</h1>
        <p className="max-w-xl text-lg">
          I’m a software engineer sharing what I build and what I learn along the way.
        </p>
      </header>

      <section aria-labelledby="recent-work">
        <h2 id="recent-work" className="text-2xl font-semibold">Recent work</h2>
        <div className="mt-4 rounded-xl border border-gray-300 p-6 dark:border-gray-700">
          <h3 className="text-xl font-semibold">
            <Link href="/projects#personal-ai-team" className="hover:underline">Personal AI Team</Link>
          </h3>
          <p className="mt-2">My current side project explores how AI assistants can work together on everyday tasks.</p>
          <Link href="/projects" className="mt-3 inline-block underline">View all projects</Link>
        </div>
      </section>

      <section aria-labelledby="latest-posts">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="latest-posts" className="text-2xl font-semibold">Latest posts</h2>
          <div className="flex gap-4">
            <Link href="/blog" className="underline">Blog</Link>
            <Link href="/algo" className="underline">Algo</Link>
          </div>
        </div>
        {recentPosts.length ? (
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {recentPosts.map(({ post, basePath }) => (
              <li key={`${basePath}/${post.slug}`}>
                <PostCard post={post} basePath={basePath} />
              </li>
            ))}
          </ul>
        ) : (
          <p>New posts will appear here when published.</p>
        )}
      </section>
    </div>
  );
}
