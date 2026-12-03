const { execSync } = require('child_process');
if (!process.env.DATABASE_URL) { console.log('DATABASE_URL not set; skipping database preparation.'); process.exit(0); }
execSync('npx prisma db push --skip-generate', { stdio: 'inherit' });
execSync('node prisma/seed.js', { stdio: 'inherit' });
