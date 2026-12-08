'use client';

import React, { ReactNode } from 'react';
import { metadata } from './aboutMetadata';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="mt-12 text-center text-3xl font-bold">Skyler Minsu Bang</h1>
      <p className="text-center text-sm mt-2 text-gray-500">
        bang618@hotmail.com &nbsp;•&nbsp; 0490 881 075 &nbsp;•&nbsp; Melbourne, Australia &nbsp;•&nbsp;{' '}
        <a href="https://linkedin.com/in/skylerminsubang" target="_blank" rel="noopener noreferrer" className="underline">
          linkedin.com/in/skylerminsubang
        </a>{' '}
        &nbsp;•&nbsp;{' '}
        <a href="https://github.com/skylermbang" target="_blank" rel="noopener noreferrer" className="underline">
          github.com/skylermbang
        </a>
      </p>
      <div className="mt-8">
        <Section title="Summary">
          <Summary />
        </Section>
        <Section title="Experience">
          <Experience />
        </Section>
        <Section title="Projects">
          <Projects />
        </Section>
        <Section title="Education">
          <Education />
        </Section>
        <Section title="Skills">
          <Skills />
        </Section>
        <Section title="Honors & Awards">
          <Awards />
        </Section>
      </div>
    </div>
  );
}

type SectionProps = {
  title: string;
  children: ReactNode;
};

function Section({ title, children }: SectionProps) {
  return (
    <div className="p-6 mt-6 border border-gray-300 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      {children}
    </div>
  );
}

function Summary() {
  return (
    <p>
      Backend Software Engineer building and supporting production APIs and services for energy and technology
      platforms. I work with REST APIs, Node.js, TypeScript, SQL, and AWS, and contribute to Gentrack’s migration
      from a proprietary language to C#/.NET through feature development, debugging, and automated testing.
      I investigate production issues across application code, databases, and infrastructure, and own features
      from requirements through deployment and support. I’m also interested in using AI-driven automation to
      improve engineering workflows.
    </p>
  );
}

function Experience() {
  return (
    <div>
      <h3 className="font-semibold">Gentrack — Software Engineer, Delivery Engineering</h3>
      <p className="text-sm text-gray-500 mb-2">Aug 2022 – Present</p>
      <p className="mb-2 text-sm">Energy retail platform covering billing, compliance, and payments</p>
      <ul className="list-disc list-inside ml-4 space-y-1">
        <li>Led root-cause analysis on 100+ production incidents within SLA for a billing and invoicing platform serving 30,000+ customers, and implemented preventive fixes.</li>
        <li>Investigate production SQL performance and data issues, validate fixes with QA, and support nightly performance tests.</li>
        <li>Build and debug backend functionality in C#/.NET alongside the existing system as part of the legacy migration.</li>
        <li>Design backend features and REST API changes for billing, account management, and integrations, including validation, error handling, and retries in payment workflows.</li>
        <li>Own product and regulatory changes from requirements and design through automated testing, deployment, and post-release support.</li>
        <li>Monitor and support EC2, S3, and CloudWatch, including environment setup, alarms, and dashboards.</li>
        <li>Built internal tools and improved CI/CD pipelines, reducing deployment errors from every release cycle to roughly once every few months across multiple client environments.</li>
        <li>Wrote technical runbooks and onboarding guides that reduced ramp-up time and standardised incident response.</li>
      </ul>

      <h3 className="font-semibold mt-6">Underwatch — Backend Developer</h3>
      <p className="text-sm text-gray-500 mb-2">Nov 2021 – Jul 2022</p>
      <ul className="list-disc list-inside ml-4 space-y-1">
        <li>Engineered 45+ RESTful APIs using Node.js, TypeScript, and SQL, improving system reliability by 52% through structured logging and fault-tolerant error handling.</li>
        <li>Architected and operated cost-efficient serverless AWS workloads, including a data crawler, maintaining infrastructure costs under $200/month.</li>
      </ul>
    </div>
  );
}

function Projects() {
  return (
    <div>
      <h3 className="font-semibold">StoryAI — AI Reading Platform</h3>
      <p className="text-sm text-gray-500 mb-1">Personal Project &nbsp;•&nbsp;{' '}
        <a href="https://storyai.study" target="_blank" rel="noopener noreferrer" className="underline text-blue-500">
          storyai.study
        </a>
      </p>
      <ul className="list-disc list-inside ml-4 space-y-1">
        <li>Building an end-to-end reading platform for AI-generated children&apos;s stories, quizzes, images, and audio using Next.js, NestJS, TypeScript, Prisma, MySQL, Redis, and AWS/S3.</li>
        <li>Designed and implemented backend APIs, Prisma data models, and media handling workflows for books, pages, quizzes, user progress, and generated assets.</li>
        <li>Developed frontend reading and quiz flows that integrate with the API and track reader progress.</li>
        <li>Store and serve generated images and audio through AWS S3 as part of the content pipeline.</li>
      </ul>
    </div>
  );
}

function Education() {
  return (
    <div>
      <h3 className="font-semibold">Queensland University of Technology (QUT)</h3>
      <p>Master of Information Technology (Software Development)</p>

      <h3 className="font-semibold mt-4">University of Liverpool</h3>
      <p>Bachelor of Engineering, Electrical Engineering (Honours)</p>
    </div>
  );
}

function Skills() {
  return (
    <div className="space-y-1">
      <p><strong>Backend &amp; APIs:</strong> C#, .NET, REST APIs, SQL, GraphQL, Node.js, TypeScript, Python</p>
      <p><strong>AWS &amp; Infrastructure:</strong> EC2, S3, CloudWatch, Lambda, environment setup and monitoring, Docker, Jenkins, GitHub Actions</p>
      <p><strong>Databases &amp; Tools:</strong> MySQL, MongoDB, Redis, Prisma, Git, Jira</p>
      <p><strong>Other:</strong> JavaScript, NestJS, Next.js, React</p>
    </div>
  );
}

function Awards() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold">Rising Star Award — Gentrack Ltd (Global)</h3>
        <p>Exceptional contributions to Delivery Engineering through incident resolution, documentation, and workflow improvements.</p>
      </div>
      <div>
        <h3 className="font-semibold">People’s Choice Award — Gentrack Shark Tank APC 2026</h3>
        <p>Recognised for developing an AI-driven Environment Diff Check Agent that identifies configuration differences to speed up investigations and reduce manual checks.</p>
      </div>
      <div>
        <h3 className="font-semibold">Creative Award — Chinese Ministry of Education</h3>
        <p>An independent side project demonstrating innovation and creativity in engineering and technology, recognised at a national level.</p>
      </div>
      <div>
        <h3 className="font-semibold">IET Best Poster Award — Institution of Engineering and Technology (IET)</h3>
        <p>Recognised for delivering the best research poster presentation on a Final Year Project, Smart Home Robot, showcasing strong technical and visual communication.</p>
      </div>
    </div>
  );
}
