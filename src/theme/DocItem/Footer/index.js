import React from "react";
import { useDoc } from "@docusaurus/theme-common/internal";
import OriginalFooter from "@theme-original/DocItem/Footer";
import Comments from "@site/src/components/Comments";

export default function DocItemFooterWrapper(props) {
  const { metadata } = useDoc();
  const commentsEnabled = metadata.frontMatter.comments === true;

  return (
    <>
      <OriginalFooter {...props} />
      {commentsEnabled && <Comments />}
    </>
  );
}
