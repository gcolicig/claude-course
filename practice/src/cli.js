#!/usr/bin/env node
// Usage: node src/cli.js <minutes> <city|ebike|cargo> [--member] [--helmet]
import { price } from './price.js';

const [minutes, type, ...flags] = process.argv.slice(2);
try {
  const total = price({
    minutes: Number(minutes),
    type,
    member: flags.includes('--member'),
    helmet: flags.includes('--helmet')
  });
  console.log(total);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
