import React from "react";
import Layout from "@theme/Layout";
import Home from "../components/Home";

export default function HomePage(): JSX.Element {
  return (
    <Layout
      title="Frontend developer & keyboard maker"
      description="Sendy is a web frontend developer and mechanical keyboard designer based in Indonesia. Explore selected projects, recent writing, talks, and ways to get in touch."
    >
      <Home />
    </Layout>
  );
}
