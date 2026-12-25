const fs = require('node:fs')
const text = fs.existsSync('.env') ? fs.readFileSync('.env', 'utf8') : ''
const has = k => process.env[k] || new RegExp(`^\\s*${k}\\s*=(?!.*YOUR)\\s*\\S+`, 'm').test(text)
if (!has('VITE_SUPABASE_URL') || !has('VITE_SUPABASE_ANON_KEY')) {
  console.error('\nMissing Supabase settings. Put your .env file (see .env.example) in the project folder, then run again.\n')
  process.exit(1)
}
