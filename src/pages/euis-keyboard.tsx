import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./project.module.css";

const EMAIL = "sendy.a.suryana@gmail.com";

const tags = [
  "40% ergonomic",
  "Alice layout",
  "RP2040",
  "QMK",
  "KMK",
  "ZMK",
  "KiCad",
];

const specs = [
  { label: "Form factor", value: "40% ergonomic" },
  { label: "Layout", value: "Alice" },
  { label: "Microcontroller", value: "RP2040" },
  { label: "MCU mounting", value: "Soldered directly to PCB" },
  { label: "Firmware", value: "QMK, KMK, ZMK" },
  { label: "PCB design", value: "KiCad" },
];

const designNotes = [
  {
    number: "01",
    title: "Alice layout",
    text: "The keys are divided into two angled groups instead of straight rows. That split shape is the heart of the Alice layout and gives Euis its distinct silhouette.",
  },
  {
    number: "02",
    title: "RP2040 on board",
    text: "The RP2040 is soldered directly to the PCB. Keeping the microcontroller on the board itself gives Euis a hardware foundation that is quite different from Euy.",
  },
  {
    number: "03",
    title: "Firmware choice",
    text: "Euis supports QMK, KMK, and ZMK. That gives you room to pick the firmware workflow that fits how you want to build and use the board.",
  },
];

export default function EuisKeyboardPage(): JSX.Element {
  const heroImage = useBaseUrl("/img/euis.webp");
  const pcbImage = useBaseUrl("/img/euis-pcb.webp");

  return (
    <Layout
      title="Euis 40% Ergonomic Keyboard"
      description="Euis is a 40% ergonomic keyboard with an Alice layout and an RP2040 soldered directly to the PCB. Supports QMK, KMK, and ZMK."
    >
      <div className={styles.page}>
        <main>
          <section className={styles.hero}>
            <div className={styles.container}>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link to="/#work">Work</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Euis</span>
              </nav>

              <div className={styles.projectHeroGrid}>
                <div>
                  <p className={styles.eyebrow}>
                    <span className={styles.eyebrowDot} aria-hidden="true" />
                    Project · Ergonomic keyboard
                  </p>
                  <h1 className={styles.title}>
                    Euis <span className={styles.titleAccent}>40%</span>{" "}
                    Ergonomic Keyboard
                  </h1>
                  <p className={styles.lead}>
                    Euis is a 40% ergonomic keyboard with an Alice layout. Built
                    around an RP2040 soldered directly to the PCB, it takes a
                    different hardware path from Euy.
                  </p>
                  <ul className={styles.tags} aria-label="Project details">
                    {tags.map((tag) => (
                      <li className={styles.tag} key={tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <figure className={styles.heroSideFigure}>
                  <div className={styles.imageFrame}>
                    <img
                      className={styles.heroSideImage}
                      src={heroImage}
                      width={1080}
                      height={808}
                      alt="Euis 40% ergonomic keyboard with an Alice layout and white keycaps"
                    />
                  </div>
                  <figcaption className={styles.heroCaption}>
                    <span>Euis with keycaps installed.</span>
                    <span>40% Alice layout</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.container}>
              <div className={styles.overviewGrid}>
                <div>
                  <p className={styles.sectionLabel}>
                    <span aria-hidden="true">01</span>
                    Overview
                  </p>
                  <h2 className={styles.sectionTitle}>
                    An ergonomic take on a 40% board.
                  </h2>
                  <div className={styles.prose}>
                    <p>
                      Euis is a 40% ergonomic keyboard built around the Alice
                      layout. Instead of straight rows, the keys are split into
                      two angled groups. The shape gives your hands a more
                      natural position while keeping the board compact.
                    </p>
                    <p>
                      Where <Link to="/euy-keyboard">Euy</Link> is ortholinear
                      and built around a ProMicro, Euis explores a different
                      shape and a different hardware stack: RP2040, a custom
                      PCB, and support for QMK, KMK, or ZMK.
                    </p>
                  </div>
                </div>

                <aside
                  className={styles.specCard}
                  aria-labelledby="euis-specs-title"
                >
                  <h2 className={styles.specTitle} id="euis-specs-title">
                    Specifications
                  </h2>
                  <dl className={styles.specList}>
                    {specs.map((spec) => (
                      <div className={styles.specRow} key={spec.label}>
                        <dt className={styles.specLabel}>{spec.label}</dt>
                        <dd className={styles.specValue}>{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.container}>
              <div className={styles.hardwareGrid}>
                <figure className={styles.hardwareFigure}>
                  <div className={styles.imageFrame}>
                    <img
                      className={styles.heroSideImage}
                      src={pcbImage}
                      width={1280}
                      height={612}
                      loading="lazy"
                      decoding="async"
                      alt="Euis PCB kit with a white Alice layout plate and blue switches"
                    />
                  </div>
                  <figcaption className={styles.heroCaption}>
                    <span>
                      Euis PCB kit on display at UbuCon Asia 2023.
                    </span>
                    <span>Photo by Teguh Prasetyo</span>
                  </figcaption>
                </figure>

                <div className={styles.hardwareText}>
                  <p className={styles.sectionLabel}>
                    <span aria-hidden="true">02</span>
                    Hardware
                  </p>
                  <h2 className={styles.sectionTitle}>Built around the RP2040.</h2>
                  <div className={styles.prose}>
                    <p>
                      Euis takes a different hardware route from Euy. The RP2040
                      is soldered directly to the PCB instead of using a
                      separate microcontroller module like the ProMicro on{" "}
                      <Link to="/euy-keyboard">Euy</Link>, so the chip becomes
                      part of the board itself.
                    </p>
                    <p>
                      The board supports QMK, KMK, and ZMK. That gives you a
                      choice of firmware for the same hardware, whether you
                      prefer a familiar C-based workflow or something built on
                      CircuitPython or Zephyr.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.container}>
              <header className={styles.sectionHeader}>
                <p className={styles.sectionLabel}>
                  <span aria-hidden="true">03</span>
                  Design notes
                </p>
                <h2 className={styles.sectionTitle}>
                  A few choices behind Euis
                </h2>
              </header>
              <div className={styles.notesGrid}>
                {designNotes.map((note) => (
                  <article className={styles.noteCard} key={note.number}>
                    <p className={styles.noteNumber} aria-hidden="true">
                      {note.number}
                    </p>
                    <h3 className={styles.noteTitle}>{note.title}</h3>
                    <p className={styles.noteText}>{note.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={styles.ctaSection}>
            <div className={styles.container}>
              <div className={styles.buildCard}>
                <div>
                  <p className={styles.sectionLabel}>
                    <span aria-hidden="true">04</span>
                    Learn the process
                  </p>
                  <h2 className={styles.buildTitle}>
                    Want to make a board of your own?
                  </h2>
                  <p className={styles.buildText}>
                    I wrote a tutorial series about designing a mechanical
                    keyboard PCB with KiCad, from the first schematic to the
                    files you need for production.
                  </p>
                </div>
                <div className={styles.buildActions}>
                  <Link
                    to="/docs/mechanical-keyboards/kicad-intro"
                    className={styles.buttonPrimary}
                  >
                    Start the KiCad tutorial <span aria-hidden="true">→</span>
                  </Link>
                  <a href={`mailto:${EMAIL}`} className={styles.buttonSecondary}>
                    Ask about Euis <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <div className={styles.container}>
            <div className={styles.bottomNav}>
              <Link to="/#work" className={styles.backLink}>
                <span aria-hidden="true">←</span> Back to selected work
              </Link>
              <p className={styles.moreWork}>
                More keyboard work on{" "}
                <a
                  href="https://www.instagram.com/kbdkspco/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Keyboard Kasep <span aria-hidden="true">↗</span>
                </a>
              </p>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}
