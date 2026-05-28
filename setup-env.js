#!/usr/bin/env node
const fs   = require("fs");
const path = require("path");
const REQUIRED = ["NEXT_PUBLIC_SUPABASE_URL","NEXT_PUBLIC_SUPABASE_ANON_KEY","NEXT_PUBLIC_SITE_URL"];
const envPath   = path.join(__dirname, "..", ".env.local");
const envExPath = path.join(__dirname, "..", ".env.example");
console.log("\n🔍 Nexsure Co — Environment Check\n" + "─".repeat(40));
if (!fs.existsSync(envPath)) {
  fs.copyFileSync(envExPath, envPath);
  console.log("✅ Created .env.local from .env.example");
  console.log("⚠️  Fill in your Supabase credentials before running npm run dev\n");
}
const env = Object.fromEntries(
  fs.readFileSync(envPath,"utf8").split("\n")
    .filter(l=>!l.startsWith("#")&&l.includes("="))
    .map(l=>l.split("=").map(p=>p.trim()))
);
let ok = true;
REQUIRED.forEach(k => {
  const v = env[k];
  const bad = !v||v.includes("your-")||v.includes("YOUR_");
  console.log(`${bad?"❌":"✅"} ${k}`);
  if (bad) ok = false;
});
if (!ok) { console.log("\n📖 Set values in .env.local — see .env.example\n"); process.exit(1); }
else       console.log("\n✅ Ready — run: npm run dev\n");
