import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./about.module.css";

const EMAIL = "sendy.a.suryana@gmail.com";

const roles = [
  {
    meta: "Day job",
    title: "Web frontend developer at Gojek",
    text: "I work with designers and engineers to build web interfaces that are clear, responsive, and pleasant to use. I care about the details that make a product feel effortless, from the first screen to the small interaction states.",
    href: "https://www.gojek.com/",
    linkLabel: "Visit Gojek",
  },
  {
    meta: "Keyboard design",
    title: "Designer at Keyboard Kasep",
    text: "I design ergonomic mechanical keyboards, from layout ideas and PCB design to firmware and the small choices that make a board comfortable to type on. Euy and Euis are two of the projects I have been working on.",
    href: "https://www.instagram.com/kbdkspco/",
    linkLabel: "Visit Keyboard Kasep",
  },
];

const principles = [
  {
    number: "01",
    title: "Useful first",
    text: "I start with what someone needs to get done, then remove anything that gets in the way.",
  },
  {
    number: "02",
    title: "Clear over clever",
    text: "Good interfaces and good keyboards should explain themselves. I try to keep both simple, predictable, and easy to learn.",
  },
  {
    number: "03",
    title: "Mind the details",
    text: "A focus state, a key that feels right, or a page that opens quickly can change how something feels to use.",
  },
];

const timeline = [
  {
    year: "Now",
    title: "Frontend developer and keyboard designer",
    text: "Building web interfaces at Gojek and designing ergonomic keyboards with Keyboard Kasep.",
  },
  {
    year: "2026",
    title: "From Steam to Epic: A Practical Guide to Linux Gaming",
    text: "Talk at openSUSE Asia Summit 2026.",
    href: "https://opensuse.github.io/slides/presentations/opensuse-asia-summit-2026-year-of-linux-gaming-from-steam-to-epic-a-pra-sendy-aditya-suryana.pdf",
  },
  {
    year: "2023",
    title: "Build Your Own Custom Mechanical Keyboard in Ubuntu",
    text: "Talk at UbuCon Asia 2023 in Solo, Indonesia.",
    href: "https://louca2024.libreoffice.id/sessions/?id=18",
  },
  {
    year: "2019",
    title: "Programmer Performance Influencing Factors with Sequential Explanatory Model",
    text: "Co-authored paper with Siska R. A. Iskandar, Sumarsono, and Norma L. Fitriyani, published in the International Journal on Informatics for Development.",
    href: "http://dx.doi.org/10.14421/ijid.2018.07207",
  },
  {
    year: "2016, 2017",
    title: "Student communities and volunteers in open source",
    text: "Spoke at openSUSE Asia Summit 2016 in Yogyakarta and 2017 in Tokyo about student communities and managing volunteers.",
  },
];

export default function AboutPage(): JSX.Element {
  const avatar = useBaseUrl("/img/avatar.webp");

  return (
    <Layout
      title="About"
      description="About Sendy: a web frontend developer at Gojek and mechanical keyboard designer at Keyboard Kasep, based in Indonesia."
    >
      <div className={styles.page}>
        <main>
          <section className={styles.hero}>
            <div className={styles.container}>
              <div className={styles.heroGrid}>
                <div>
                  <p className={styles.eyebrow}>
                    <span className={styles.eyebrowDot} aria-hidden="true" />
                    About
                  </p>
                  <h1 className={styles.title}>
                    Hi, I&apos;m Sendy. I make interfaces and{" "}
                    <span className={styles.titleAccent}>keyboards.</span>
                  </h1>
                  <p className={styles.lead}>
                    I&apos;m a web frontend developer at Gojek and a designer at
                    Keyboard Kasep. I spend my working days building web
                    interfaces that are clear and responsive, and my free time
                    designing small mechanical keyboards from scratch.
                  </p>
                  <div className={styles.actions}>
                    <a href={`mailto:${EMAIL}`} className={styles.buttonPrimary}>
                      Email me <span aria-hidden="true">↗</span>
                    </a>
                    <Link to="/euy-keyboard" className={styles.buttonSecondary}>
                      See the Euy keyboard <span aria-hidden="true">→</span>
                    </Link>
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

              <dl className={styles.facts}>
                <div className={styles.fact}>
                  <dt className={styles.factLabel}>Day job</dt>
                  <dd className={styles.factValue}>Web frontend developer at Gojek</dd>
                </div>
                <div className={styles.fact}>
                  <dt className={styles.factLabel}>Keyboard work</dt>
                  <dd className={styles.factValue}>Designer at Keyboard Kasep</dd>
                </div>
                <div className={styles.fact}>
                  <dt className={styles.factLabel}>Also into</dt>
                  <dd className={styles.factValue}>
                    PCB design, firmware, and open-source communities
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.container}>
              <header className={styles.sectionHeader}>
                <p className={styles.sectionLabel}>
                  <span aria-hidden="true">01</span>
                  What I do
                </p>
                <h2 className={styles.sectionTitle}>Two sides of the same habit</h2>
              </header>
              <div className={styles.roleGrid}>
                {roles.map((role) => (
                  <article className={styles.roleCard} key={role.title}>
                    <p className={styles.roleMeta}>{role.meta}</p>
                    <h3 className={styles.roleTitle}>{role.title}</h3>
                    <p className={styles.roleText}>{role.text}</p>
                    <a
                      className={styles.textLink}
                      href={role.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {role.linkLabel} <span aria-hidden="true">↗</span>
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.container}>
              <header className={styles.sectionHeader}>
                <p className={styles.sectionLabel}>
                  <span aria-hidden="true">02</span>
                  How I work
                </p>
                <h2 className={styles.sectionTitle}>A few things I keep coming back to</h2>
              </header>
              <div className={styles.principleGrid}>
                {principles.map((principle) => (
                  <article className={styles.principle} key={principle.number}>
                    <p className={styles.principleNumber} aria-hidden="true">
                      {principle.number}
                    </p>
                    <h3 className={styles.principleTitle}>{principle.title}</h3>
                    <p className={styles.principleText}>{principle.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.container}>
              <div className={styles.timelineLayout}>
                <div className={styles.timelineIntro}>
                  <p className={styles.sectionLabel}>
                    <span aria-hidden="true">03</span>
                    Background
                  </p>
                  <h2 className={styles.sectionTitle}>A short version</h2>
                  <p>
                    Most of my time goes into building software and keyboards,
                    but I also enjoy sharing what I learn with the wider
                    open-source community.
                  </p>
                  <p>
                    You can find more notes and experiments on the{" "}
                    <Link to="/blog">blog</Link>, or follow along on{" "}
                    <a
                      href="https://github.com/sendz"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                    .
                  </p>
                </div>

                <ol className={styles.timeline}>
                  {timeline.map((item) => (
                    <li className={styles.timelineItem} key={`${item.year}-${item.title}`}>
                      <span className={styles.timelineYear}>{item.year}</span>
                      <div>
                        <h3 className={styles.timelineTitle}>
                          {item.href ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.title} <span aria-hidden="true">↗</span>
                            </a>
                          ) : (
                            item.title
                          )}
                        </h3>
                        <p className={styles.timelineText}>{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <section className={styles.contactSection}>
            <div className={styles.container}>
              <div className={styles.contactCard}>
                <div>
                  <p className={styles.sectionLabel}>
                    <span aria-hidden="true">04</span>
                    Say hello
                  </p>
                  <h2 className={styles.contactTitle}>Let&apos;s make something.</h2>
                  <p className={styles.contactText}>
                    Have a project in mind, a question about keyboards, or just
                    want to say hi? Email is the best way to reach me.
                  </p>
                </div>
                <a href={`mailto:${EMAIL}`} className={styles.contactButton}>
                  {EMAIL} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}
