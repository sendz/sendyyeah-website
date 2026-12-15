import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from "./project.module.css";

const EMAIL = "sendy.a.suryana@gmail.com";

const tags = ["40% ortholinear", "4×4 macropad", "ProMicro", "QMK", "VIAL"];

const specs = [
  { label: "Form factor", value: "40% ortholinear" },
  { label: "Companion", value: "Euy Pad, a 4×4 macropad" },
  { label: "Setup", value: "Separate or connected" },
  { label: "Microcontroller", value: "ProMicro" },
  { label: "Firmware", value: "QMK" },
  { label: "Remapping", value: "VIAL" },
];

const designNotes = [
  {
    number: "01",
    title: "40% ortholinear",
    text: "The keys sit in a straight grid instead of staggered rows. The layout keeps the board compact while every key stays within easy reach.",
  },
  {
    number: "02",
    title: "Two pieces, one setup",
    text: "Euy works on its own, and so does the 4×4 Euy Pad. Connect them when you want more keys without giving up the small footprint.",
  },
  {
    number: "03",
    title: "Firmware you can make your own",
    text: "QMK handles the keyboard logic, and VIAL gives you a way to remap keys and layers without rebuilding firmware for every change.",
  },
];

export default function EuyKeyboardPage(): JSX.Element {
  const heroImage = useBaseUrl("/img/keyboard_euy40.webp");

  return (
    <Layout
      title="Euy 40% Ortholinear Keyboard"
      description="Euy is a 40% ortholinear keyboard and 4×4 Euy Pad macropad that can be used separately or connected as one setup. Powered by ProMicro, QMK, and VIAL."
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
                <span aria-current="page">Euy</span>
              </nav>

              <div className={styles.heroGrid}>
                <div>
                  <p className={styles.eyebrow}>
                    <span className={styles.eyebrowDot} aria-hidden="true" />
                    Project · Mechanical keyboard
                  </p>
                  <h1 className={styles.title}>
                    Euy <span className={styles.titleAccent}>40%</span>{" "}
                    Ortholinear Keyboard
                  </h1>
                </div>

                <div className={styles.heroAside}>
                  <p className={styles.lead}>
                    Euy is a compact 40% ortholinear keyboard and a 4×4 macropad
                    called Euy Pad. Use them as separate devices, or connect
                    them together as one setup.
                  </p>
                  <ul className={styles.tags} aria-label="Project details">
                    {tags.map((tag) => (
                      <li className={styles.tag} key={tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <figure className={styles.heroFigure}>
                <div className={styles.imageFrame}>
                  <img
                    className={styles.heroImage}
                    src={heroImage}
                    width={1280}
                    height={577}
                    alt="Euy 40% ortholinear keyboard and Euy Pad 4×4 macropad connected together"
                  />
                </div>
                <figcaption className={styles.heroCaption}>
                  <span>Euy and Euy Pad connected as one setup.</span>
                  <span>Photo: Sendy</span>
                </figcaption>
              </figure>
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
                    A small keyboard with room to adapt.
                  </h2>
                  <div className={styles.prose}>
                    <p>
                      Euy is a keyboard project built around a simple idea: a
                      small board should still be comfortable, flexible, and
                      easy to make your own. The main board uses a 40%
                      ortholinear layout, with every key arranged in a straight
                      grid.
                    </p>
                    <p>
                      The 4×4 Euy Pad adds a set of extra keys for layers,
                      shortcuts, or macros. It can sit beside Euy as a separate
                      device, or connect to the main board when you want the two
                      pieces to work as one keyboard.
                    </p>
                  </div>
                </div>

                <aside className={styles.specCard} aria-labelledby="euy-specs-title">
                  <h2 className={styles.specTitle} id="euy-specs-title">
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
              <header className={styles.sectionHeader}>
                <p className={styles.sectionLabel}>
                  <span aria-hidden="true">02</span>
                  Design notes
                </p>
                <h2 className={styles.sectionTitle}>A few choices behind Euy</h2>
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
                    <span aria-hidden="true">03</span>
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
                    Ask about Euy <span aria-hidden="true">↗</span>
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
