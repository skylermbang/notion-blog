import { ReactNode } from 'react';

export const metadata = {
  title: 'Projects',
  description: 'Projects by Skyler Minsu Bang.',
};

function ProjectCard({
  id,
  title,
  url,
  stack = [],
  children,
}: {
  id?: string;
  title: string;
  url?: string;
  stack?: string[];
  children?: ReactNode;
}) {
  return (
    <article id={id} className="p-6 mt-6 scroll-mt-24 border border-gray-300 rounded-lg shadow-md">
      <div className="flex items-center gap-3 flex-wrap">
        <h2 className="text-xl font-semibold">{title}</h2>
        {url && (
          <a
            href={`https://${url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline text-sm"
          >
            {url}
          </a>
        )}
      </div>
      {stack.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
      {children && <div className="mt-3">{children}</div>}
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="mt-12 text-center text-3xl font-bold">Projects</h1>
      <div className="mt-8">
        <ProjectCard id="personal-ai-team" title="Personal AI Team">
          <p className="text-sm font-semibold">In progress</p>
          <p className="mt-2 text-sm">
            I’m exploring how AI assistants can work together as a personal team for everyday tasks.
          </p>
        </ProjectCard>

        <ProjectCard
          title="StoryAI"
          url="storyai.study"
          stack={['NestJS', 'Next.js', 'TypeScript', 'Prisma', 'AWS', 'OpenAI']}
        >
          <p className="text-sm">
            A reading platform for children that pairs AI-generated stories with illustrations,
            audio, and quizzes. Readers can track their progress as they work through each book.
          </p>
          <ul className="mt-3 ml-4 list-disc space-y-1 text-sm">
            <li>Built the reading and quiz flows in Next.js and used server-rendered pages for search indexing and initial page loads.</li>
            <li>Designed the NestJS APIs, Prisma models, and media workflows for books, pages, quizzes, and reader progress.</li>
            <li>Automated testing and deployment with GitHub Actions.</li>
          </ul>
        </ProjectCard>

        <ProjectCard
          title="StoryVault"
          url="storyvault.study"
          stack={['NestJS', 'Next.js', 'TypeScript', 'Prisma', 'AWS', 'OpenAI']}
        >
          <p className="text-sm">
            Built a server-rendered Next.js frontend and a NestJS backend with separate
            controllers, services, and repositories for request handling, application logic, and data access.
          </p>
        </ProjectCard>

        <ProjectCard
          title="Sprout Learning"
          url="sproutlearning.xyz"
          stack={['React', 'Express']}
        >
          <p className="text-sm">
            Built a learning platform with a React frontend and a REST API in Express.
            Used JWTs for authentication and MVC to structure the backend.
          </p>
        </ProjectCard>
      </div>
    </div>
  );
}
