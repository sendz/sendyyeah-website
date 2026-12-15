import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import styles from "./404.module.css";

export default function NotFoundPage(): JSX.Element {
  return (
    <Layout
      title="Page not found"
      description="The page you are looking for could not be found."
    >
      <div className={styles.page}>
        <main className={styles.main}>
          <div className={styles.container}>
            <div className={styles.keys} aria-hidden="true">
              <span className={`${styles.key} ${styles.keyLeft}`}>4</span>
              <span className={`${styles.key} ${styles.keyAccent}`}>0</span>
              <span className={`${styles.key} ${styles.keyRight}`}>4</span>
            </div>

            <p className={styles.eyebrow}>Error 404</p>
            <h1 className={styles.title}>This page isn&apos;t on the map.</h1>
            <p className={styles.text}>
              It may have moved, or the link might be out of date. Try one of
              these instead.
            </p>

            <div className={styles.actions}>
              <Link to="/" className={styles.buttonPrimary}>
                Back to home <span aria-hidden="true">→</span>
              </Link>
              <Link to="/blog" className={styles.buttonSecondary}>
                Read the blog
              </Link>
            </div>

            <nav className={styles.links} aria-label="Helpful pages">
              <span>Or visit</span>
              <Link to="/docs/intro">Tutorial</Link>
              <Link to="/the-lazy-projects">Lazy Projects</Link>
              <Link to="/about">About</Link>
            </nav>
          </div>
        </main>
      </div>
    </Layout>
  );
}
