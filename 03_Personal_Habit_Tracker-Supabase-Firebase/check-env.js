const fs = require('fs');
const env = fs.existsSync('.env') ? fs.readFileSync('.env', 'utf8') : '';
if (!env || /your-project-ref|sb_publishable_xxxx/.test(env)) {
  console.error('\nPut your Supabase URL and publishable key in the .env file, then run: npm run make\n');
  process.exit(1);
}
