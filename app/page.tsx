import Image from 'next/image';
import type { ReactNode } from 'react';
import Approach from '@/components/Approach';
import Cipher from '@/components/Cipher';
import Deploy from '@/components/Deploy';
import LagoonSplit from '@/components/LagoonSplit';
import Log from '@/components/Log';
import Nav from '@/components/Nav';
import Pin from '@/components/Pin';
import Scaffold from '@/components/Scaffold';
import Scene from '@/components/Scene';
import Stack from '@/components/Stack';
import { companyWork, projects, type ProjectId } from '@/content/projects';

const EMAIL = 'dobi.peter@proton.me';

const Shot = ({
  src,
  alt,
  sizes,
  height = 900,
}: {
  src: string;
  alt: string;
  sizes: string;
  height?: number;
}) => (
  <Image
    src={src}
    alt={alt}
    width={1440}
    height={height}
    sizes={sizes}
    className="rise rounded-lg"
  />
);

const demos: Record<ProjectId, ReactNode> = {
  summon: (
    <Shot
      src="/work/summon-gg.webp"
      alt="The Summon.gg home page"
      sizes="(min-width: 1024px) 680px, 100vw"
    />
  ),
  keywarden: (
    <Cipher
      rows={[
        { label: 'Service', value: 'github.com' },
        { label: 'Username', value: 'ada@example.com' },
        { label: 'Password', value: 'correct-horse-battery-staple' },
      ]}
    />
  ),
  musix: (
    <Shot
      src="/work/musix.webp"
      alt="Musix playing a song from a playlist"
      sizes="(min-width: 1024px) 680px, 100vw"
      height={771}
    />
  ),
  lagoon: <LagoonSplit />,
};

export default function Home() {
  return (
    <div id="top" className="overflow-clip">
      <Nav />
      <Pin>
        <div className="hero">
          <Scene name="sea" className="sea" />
          <div className="wrap grid flex-1 items-center gap-x-8 pt-8 lg:grid-cols-2 lg:pt-0">
            <div>
              <h1 className="display">
                <span className="reveal">
                  <span>I trained as an immunologist.</span>
                </span>{' '}
                <span className="reveal">
                  <span style={{ animationDelay: '140ms' }}>Now I build software.</span>
                </span>
              </h1>
              <p className="mt-8 max-w-[46ch] text-xl leading-relaxed">
                I’m Péter Dobi, a full-stack developer at{' '}
                <a href="https://vandslab.com" className="link">
                  VandsLAB
                </a>{' '}
                in Hungary. I start with the data and the API, then build the web, desktop
                or mobile app on top.
              </p>
              <a href={`mailto:${EMAIL}`} className="button mt-8">
                Email me
              </a>
            </div>
            <Stack />
          </div>
        </div>
      </Pin>

      <main>
        <Pin>
          <section id="work" className="band band-work">
            <div className="wrap md:pb-24">
              <h2 className="h2">Work at VandsLAB</h2>
              <p className="mt-5 max-w-[58ch]">
                VandsLAB is a full-stack studio. These are client products I’ve worked on
                with the team.
              </p>
              <ul className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2">
                {companyWork.map((item) => (
                  <li key={item.name} className="md:even:translate-y-24">
                    <a href={item.href} className="shot block">
                      <Shot
                        src={item.image}
                        alt=""
                        sizes="(min-width: 768px) 560px, 100vw"
                      />
                      <span className="mt-6 block text-3xl leading-tight font-semibold tracking-tight">
                        <span className="link">{item.name}</span>
                      </span>
                    </a>
                    <p className="mt-3 max-w-[46ch]">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Pin>

        <Pin>
          <section className="band band-tools">
            <div className="wrap">
              <h2 className="h2">Tools I built for the team</h2>
              <div className="mt-16 space-y-28">
                <article className="row">
                  <div>
                    <h3 className="h3">create-vandslab-app</h3>
                    <p className="mt-4 max-w-[46ch]">
                      An npm package that starts our new projects. Pick a frontend and a
                      backend, and it sets up a Turborepo with both, Dockerfiles included.
                    </p>
                    <p className="mt-4">
                      <a
                        href="https://www.npmjs.com/package/create-vandslab-app"
                        className="link"
                      >
                        See it on npm
                      </a>
                    </p>
                  </div>
                  <Scaffold />
                </article>
                <article className="row">
                  <div>
                    <h3 className="h3">Deployment automation</h3>
                    <p className="mt-4 max-w-[46ch]">
                      One run in Semaphore sets up a new service. It creates the project
                      in TeamCity, generates the k3s and Argo files, and creates the
                      GitOps repo.
                    </p>
                  </div>
                  <Deploy />
                </article>
                <article className="row">
                  <div>
                    <h3 className="h3">Env store</h3>
                    <p className="mt-4 max-w-[46ch]">
                      An encrypted store where the company keeps its environment
                      variables. The values here are made up.
                    </p>
                  </div>
                  <Cipher
                    rows={[
                      {
                        label: 'DATABASE_URL',
                        value: 'postgres://app:example@db.internal/app',
                      },
                      { label: 'MAIL_API_KEY', value: 'example-key-not-a-real-one' },
                    ]}
                  />
                </article>
              </div>
            </div>
          </section>
        </Pin>

        <Pin>
          <section id="projects" className="band">
            <div className="wrap">
              <h2 className="h2">My own projects</h2>
              <div className="deck mt-16">
                {projects.map((project) => (
                  <article
                    key={project.id}
                    id={project.id}
                    className={`card card-${project.id} row`}
                  >
                    <div>
                      <h3 className="h3">{project.name}</h3>
                      <p className="mt-4 max-w-[46ch]">{project.text}</p>
                      {project.tools && (
                        <p className="mt-3 text-muted">Built with {project.tools}.</p>
                      )}
                      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                        {project.links.map((link) => (
                          <a key={link.href} href={link.href} className="link">
                            {link.label}
                          </a>
                        ))}
                      </p>
                    </div>
                    <div className="min-w-0">{demos[project.id]}</div>
                  </article>
                ))}
              </div>
              <article className="row mt-24">
                <h3 className="h3">Keyboard firmware</h3>
                <p className="max-w-[58ch]">
                  A side project: taking a mechanical keyboard’s ARM firmware apart in
                  Ghidra to add custom lighting effects.
                </p>
              </article>
            </div>
          </section>
        </Pin>

        <Pin>
          <section id="approach" className="band band-ink">
            <div className="wrap">
              <h2 className="h2">How I build things</h2>
              <p className="mt-5 max-w-[58ch]">
                The steps I go through, and the tools I use at each one.
              </p>
              <Approach />
            </div>
          </section>
        </Pin>

        <section id="about" className="band band-about">
          <div className="wrap about">
            <div className="about-me">
              <h2 className="h2">How I got here</h2>
              <p className="about-lead">
                I like learning new things and getting better in many areas, because I
                want to see how everything fits together.
              </p>
              <p className="mt-6 text-xl leading-relaxed">
                That’s how I started coding: I wanted to know how websites work behind the
                scenes. It’s also why I’m learning C++ as a hobby, and why immunology and
                molecular biology still interest me, especially where they meet software.
              </p>
              <p className="mt-6 text-muted">
                Away from work I read, look for new ideas, and take my time over a good
                coffee.
              </p>
            </div>
            <Log />
          </div>
        </section>
      </main>

      <footer id="contact" className="band band-footer">
        <Scene name="sea" className="sea" />
        <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div>
            <h2 className="text-xl">Write to me</h2>
            <p className="mt-1 text-[clamp(1.45rem,3.2vw,2.5rem)] leading-tight font-semibold tracking-tight">
              <a href={`mailto:${EMAIL}`} className="link">
                {EMAIL}
              </a>
            </p>
          </div>
          <p className="flex gap-x-3">
            <a href="https://github.com/Skaikru0518" className="button">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/p%C3%A9ter-dobi-917347160/"
              className="button"
            >
              LinkedIn
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
