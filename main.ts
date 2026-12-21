import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });
copyFileSync(new URL("./POSTS.json", import.meta.url), "/output/POSTS.json");
