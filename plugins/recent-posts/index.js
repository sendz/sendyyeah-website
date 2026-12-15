const fs = require('fs');
const path = require('path');

const BLOG_DIR = path.resolve(__dirname, '../../blog');
const FRONT_MATTER_PATTERN = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
const DATED_NAME_PATTERN = /^(\d{4})-(\d{2})-(\d{2})-(.+)$/;

function unquote(value) {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

function parsePost(source) {
  const match = source.match(FRONT_MATTER_PATTERN);
  if (!match) {
    return { data: {}, body: source };
  }

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (field) {
      data[field[1]] = unquote(field[2].trim());
    }
  }

  return { data, body: match[2] };
}

function readingMinutes(body) {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function collectPosts() {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const posts = [];

  for (const entry of fs.readdirSync(BLOG_DIR, { withFileTypes: true })) {
    let sourcePath;
    let name;

    if (entry.isDirectory()) {
      const candidates = ['index.md', 'index.mdx'];
      const file = candidates
        .map((candidate) => path.join(BLOG_DIR, entry.name, candidate))
        .find((candidate) => fs.existsSync(candidate));

      if (!file) {
        continue;
      }

      sourcePath = file;
      name = entry.name;
    } else if (/\.mdx?$/.test(entry.name)) {
      sourcePath = path.join(BLOG_DIR, entry.name);
      name = entry.name.replace(/\.mdx?$/, '');
    } else {
      continue;
    }

    const datedName = name.match(DATED_NAME_PATTERN);
    if (!datedName) {
      continue;
    }

    const source = fs.readFileSync(sourcePath, 'utf8');
    const { data, body } = parsePost(source);

    if (data.draft === 'true' || data.published === 'false' || data.unlisted === 'true') {
      continue;
    }

    const [, year, month, day, nameSlug] = datedName;
    const date = /^\d{4}-\d{2}-\d{2}/.test(data.date || '')
      ? data.date.slice(0, 10)
      : `${year}-${month}-${day}`;
    const slug = (data.slug || nameSlug).replace(/^\/+|\/+$/g, '');

    posts.push({
      title: data.title || nameSlug.replace(/-/g, ' '),
      date,
      permalink: `/blog/${year}/${month}/${day}/${slug}`,
      readingMinutes: readingMinutes(body),
    });
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

/** Exposes a small, build-time list of recent posts to the homepage. */
function recentPostsPlugin() {
  return {
    name: 'recent-posts',
    async loadContent() {
      return { posts: collectPosts() };
    },
    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content);
    },
  };
}

module.exports = recentPostsPlugin;
module.exports.collectPosts = collectPosts;
