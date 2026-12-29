set -eu
pnpm exec tsc src/shared/lib/migrate-keys.ts --target es2020 --module commonjs --skipLibCheck --outDir .next/calendar-test
node --test tests/calendar.test.mjs
