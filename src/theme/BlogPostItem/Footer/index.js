import React from "react";
import { useBlogPost } from "@docusaurus/theme-common/internal";
import OriginalFooter from "@theme-original/BlogPostItem/Footer";
import Comments from "@site/src/components/Comments";

export default function BlogPostItemFooterWrapper(props) {
  const { metadata, isBlogPostPage } = useBlogPost();
  const commentsEnabled =
    isBlogPostPage && metadata.frontMatter.comments !== false;

  return (
    <>
      <OriginalFooter {...props} />
      {commentsEnabled && <Comments />}
    </>
  );
}
