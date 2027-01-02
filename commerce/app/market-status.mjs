// Read-only: what each country still lacks before it could open.
import {markets,marketFindings} from './country-config.mjs';
for(const [code,market] of Object.entries(markets))console.log(code.padEnd(3),market.status.padEnd(13),marketFindings(code,market).join(', ')||'COMPLETE');
