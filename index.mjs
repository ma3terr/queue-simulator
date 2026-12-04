import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";

export function run(input) {
  if (!Number.isSafeInteger(input.workers) || input.workers < 1) throw new Error("Invalid worker count");
  const available = Array(input.workers).fill(0);
  return [...input.jobs].sort((a, b) => a.arrival - b.arrival).map(job => {
    const worker = available.reduce((best, end, index) => end < available[best] ? index : best, 0);
    const start = Math.max(job.arrival, available[worker]);
    const end = start + job.duration;
    available[worker] = end;
    return {id:job.id, start, end};
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error("Usage: node index.mjs INPUT.json");
    const input = JSON.parse(readFileSync(process.argv[2], "utf8"));
    console.log(JSON.stringify(run(input), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
