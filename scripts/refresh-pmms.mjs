// Usage: node scripts/refresh-pmms.mjs /path/to/verified-paired-release.json
// Input must pair the 13 observations by their actual Freddie Mac release dates
// and include the latest official release's year-ago figures. No auto-publishing.
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { derivePmms, selectPmmsSnapshot } from '../src/lib/pmms-snapshot.ts';
const target = new URL('../src/lib/pmms-current.json', import.meta.url);
const temp = new URL('../src/lib/pmms-current.json.tmp', import.meta.url);
try {
    const verified = JSON.parse(readFileSync(target, 'utf8'));
    derivePmms(verified);
    const candidate = JSON.parse(readFileSync(process.argv[2], 'utf8'));
    const next = selectPmmsSnapshot(verified, candidate);
    if (next === verified) throw new Error('Candidate is incomplete, invalid, or not newer.');
    const { observations, yearAgo } = next;
    writeFileSync(temp, '{"observations":[\n' + observations.map(row => '  ' + JSON.stringify(row)).join(',\n') + '\n],"yearAgo":' + JSON.stringify(yearAgo) + '}\n');
    renameSync(temp, target);
    console.log('Updated verified PMMS snapshot to ' + derivePmms(next).date);
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
