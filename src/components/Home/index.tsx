import React from "react";
import Link from "@docusaurus/Link";
import useBaseUrl, { useBaseUrlUtils } from "@docusaurus/useBaseUrl";
import { usePluginData } from "@docusaurus/useGlobalData";
import styles from "./Home.module.css";

const EMAIL = "sendy.a.suryana@gmail.com";

type Work = {
  name: string;
  description: React.ReactNode;
  tags: string[];
  image: string;
  url?: string;
  linkLabel?: string;
};

type Post = {
  title: string;
  date: string;
  permalink: string;
  readingMinutes: number;
};

type Talk = {
  year: string;
  venue: string;
  title: string;
  href?: string;
};

const works: Work[] = [
  {
    name: "Euy Ortholinear Keyboard",
    description: (
      <>
        Euy <em>(a Sundanese word)</em> is a 40% ortholinear keyboard and 4×4
        macropad. They work as separate devices or as one interconnected setup.
      </>
    ),
    tags: ["Hardware", "PCB Design", "KiCad", "QMK"],
    image: "/img/keyboard_euy40.webp",
    url: "/euy-keyboard",
    linkLabel: "View project",
  },
  {
    name: "Euis 40% Ergonomic Keyboard",
    description: (
      <>
        Euis <em>(a Sundanese name for a girl)</em> is a 40% Alice-layout
        keyboard. It is built around an RP2040 soldered directly to the PCB and
        runs QMK, KMK, or ZMK.
      </>
    ),
    tags: ["Hardware", "Alice Layout", "RP2040", "KiCad"],
    image: "/img/euis.webp",
    url: "/euis-keyboard",
    linkLabel: "View project",
  },
];

const talks: Talk[] = [
  {
    year: "2026",
    venue: "openSUSE Asia Summit 2026",
    title: "From Steam to Epic: A Practical Guide to Linux Gaming",
    href: "https://opensuse.github.io/slides/presentations/opensuse-asia-summit-2026-year-of-linux-gaming-from-steam-to-epic-a-pra-sendy-aditya-suryana.pdf",
  },
  {
    year: "2023",
    venue: "UbuCon Asia 2023 · Solo, Indonesia",
    title: "Build Your Own Custom Mechanical Keyboard in Ubuntu",
    href: "https://louca2024.libreoffice.id/sessions/?id=18",
  },
  {
    year: "2017",
    venue: "openSUSE Asia Summit 2017 · Tokyo, Japan",
    title: "How to Manage Volunteers in openSUSE Asia Summit",
    href: "https://www.slideshare.net/SendyAdityaSuryana/how-to-manage-volunteers-in-opensuse-asia-summit-2016",
  },
  {
    year: "2016",
    venue: "openSUSE Asia Summit 2016 · Yogyakarta, Indonesia",
    title: "How Student-based Community Promoting Open Source for Education",
    href: "https://www.slideshare.net/SendyAdityaSuryana/how-studentbased-community-promoting-open-source-for-education",
  },
];

const dateFormatter = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function formatDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}

function SectionIntro({
  index,
  label,
  title,
  link,
}: {
  index: string;
  label: string;
  title: string;
  link?: { to: string; label: string };
}) {
  return (
    <header className={styles.sectionHeader}>
      <div>
        <p className={styles.sectionLabel}>
          <span aria-hidden="true">{index}</span>
          {label}
        </p>
        <h2 className={styles.sectionTitle}>{title}</h2>
      </div>
      {link && (
        <Link to={link.to} className={styles.sectionLink}>
          {link.label} <span aria-hidden="true">→</span>
        </Link>
      )}
    </header>
  );
}

export default function Home() {
  const { posts } = usePluginData("recent-posts") as { posts: Post[] };
  const avatar = useBaseUrl("/img/avatar.webp");
  const { withBaseUrl } = useBaseUrlUtils();

  return (
    <div className={styles.page}>
      <main>
        <section className={styles.hero}>
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div>
                <p className={styles.eyebrow}>
                  <span className={styles.eyebrowDot} aria-hidden="true" />
                  Web frontend developer · Keyboard designer
                </p>
                <h1 className={styles.title}>
                  I build interfaces, and keyboards you can{" "}
                  <span className={styles.titleAccent}>type on.</span>
                </h1>
                <p className={styles.lead}>
                  I&apos;m Sendy, a frontend developer based in Indonesia. I work
                  on web interfaces at Gojek and design ergonomic mechanical
                  keyboards at Keyboard Kasep.
                </p>
                <div className={styles.actions}>
                  <a href="#work" className={styles.buttonPrimary}>
                    View selected work <span aria-hidden="true">↓</span>
                  </a>
                  <a href={`mailto:${EMAIL}`} className={styles.buttonSecondary}>
                    Email me <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              <div className={styles.portraitCard}>
                <div className={styles.portraitFrame}>
                  <img
                    className={styles.portrait}
                    src={avatar}
                    width={640}
                    height={640}
                    alt="Portrait of Sendy"
                  />
                </div>
                <p className={styles.portraitNote}>
                  <span>Sendy Aditya Suryana</span>
                  <span>Indonesia · UTC+7</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="work">
          <div className={styles.container}>
            <SectionIntro
              index="01"
              label="Selected work"
              title="Things I've been making"
            />
            <div className={styles.workGrid}>
              {works.map((work) => (
                <article className={styles.workCard} key={work.name}>
                  <div className={styles.workMedia}>
                    <img
                      className={styles.workImage}
                      src={withBaseUrl(work.image)}
                      alt={work.name}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className={styles.workBody}>
                    <h3 className={styles.workTitle}>{work.name}</h3>
                    <p className={styles.workDescription}>{work.description}</p>
                    <ul className={styles.tagList} aria-label="Technologies and topics">
                      {work.tags.map((tag) => (
                        <li className={styles.tag} key={tag}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                    {work.url && (
                      <Link to={work.url} className={styles.workLink}>
                        {work.linkLabel || "View project"}{" "}
                        <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <SectionIntro
              index="02"
              label="Writing"
              title="Recent notes"
              link={{ to: "/blog", label: "All writing" }}
            />
            <ol className={styles.postList}>
              {posts.slice(0, 3).map((post) => (
                <li className={styles.postItem} key={post.permalink}>
                  <Link to={post.permalink} className={styles.postRow}>
                    <span className={styles.postMeta}>
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span aria-hidden="true">·</span>
                      <span>{post.readingMinutes} min read</span>
                    </span>
                    <span className={styles.postTitle}>{post.title}</span>
                    <span className={styles.postArrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.aboutPanel}>
              <div>
                <p className={styles.sectionLabel}>
                  <span aria-hidden="true">03</span>
                  About
                </p>
                <h2 className={styles.sectionTitle}>A bit about me</h2>
              </div>
              <div className={styles.aboutText}>
                <p>
                  I like making things that are useful, easy to understand, and
                  a little playful, whether that&apos;s an interface used by
                  thousands of people or a 40% keyboard that fits in a small bag.
                </p>
                <p>
                  Away from the screen, I design PCBs, solder tiny components,
                  and help run open-source community events.
                </p>
                <Link to="/about" className={styles.sectionLink}>
                  More about me <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <SectionIntro
              index="04"
              label="Elsewhere"
              title="Talks & paper"
            />
            <div className={styles.notesGrid}>
              <div>
                <h3 className={styles.columnTitle}>Talks</h3>
                <ul className={styles.noteList}>
                  {talks.map((talk) => (
                    <li className={styles.noteItem} key={`${talk.year}-${talk.title}`}>
                      <span className={styles.noteMeta}>
                        {talk.year} · {talk.venue}
                      </span>
                      {talk.href ? (
                        <a
                          className={styles.noteTitle}
                          href={talk.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {talk.title} <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <span className={styles.noteTitle}>{talk.title}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className={styles.columnTitle}>Paper</h3>
                <ul className={styles.noteList}>
                  <li className={styles.noteItem}>
                    <span className={styles.noteMeta}>
                      2019 · International Journal on Informatics for Development
                    </span>
                    <a
                      className={styles.noteTitle}
                      href="http://dx.doi.org/10.14421/ijid.2018.07207"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Programmer Performance Influencing Factors with Sequential
                      Explanatory Model <span aria-hidden="true">↗</span>
                    </a>
                    <span className={styles.noteDetail}>
                      Siska R. A. Iskandar, Sumarsono, Norma L. Fitriyani, and
                      Sendy A. Suryana
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.contactSection} id="contact">
          <div className={styles.container}>
            <div className={styles.contactPanel}>
              <p className={styles.contactLabel}>Get in touch</p>
              <h2 className={styles.contactTitle}>
                Have a project in mind, or just want to say hi?
              </h2>
              <p className={styles.contactText}>
                Email is the best way to reach me. I&apos;ll get back to you as
                soon as I can.
              </p>
              <a href={`mailto:${EMAIL}`} className={styles.contactButton}>
                {EMAIL} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
