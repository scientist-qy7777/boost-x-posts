import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

// Validate the four boost post URLs before publishing them to /output.
const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts)) {
  throw new Error("POSTS.json must contain a posts array");
}
const statusUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const posts = data.posts.map((post, index) => {
  if (typeof post !== "string" || !statusUrl.test(post)) {
    throw new Error(`posts[${index}] is not a valid X status URL: ${String(post)}`);
  }
  return post;
});
if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json contains duplicate post URLs");
}

if (posts.length !== 4) {
  throw new Error(`expected exactly 4 boost posts, found ${posts.length}`);
}

mkdirSync("/output", { recursive: true });
copyFileSync(new URL("./POSTS.json", import.meta.url), "/output/POSTS.json");

// Print a small summary so a sandbox run shows what was published.
console.log(`Boost X entry: ${posts.length} posts validated and copied to /output/POSTS.json`);
for (const [index, post] of posts.entries()) {
  console.log(`  ${index + 1}. ${post}`);
}
