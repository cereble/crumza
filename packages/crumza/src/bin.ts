import { main } from './cli.ts';
import { quietWhenClosed } from './ui.ts';

quietWhenClosed();
process.exitCode = await main(process.argv.slice(2));
