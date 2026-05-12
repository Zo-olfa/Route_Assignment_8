import dotenv from "dotenv";
import fs from "fs";
import path from "path";

// Dotenv flexible configuration
let envFile = ".env";
const projectRoot = process.cwd();
const envFilesList = [".env.local", ".env.development", ".env.production"];

for (const file of envFilesList) {
  const filePath = path.resolve(projectRoot, file);
  if (fs.existsSync(filePath)) {
    envFile = file;
    break;
  }
}

console.log(`Loading environment from: ${envFile}`);

dotenv.config({ path: path.resolve(projectRoot, envFile) });
