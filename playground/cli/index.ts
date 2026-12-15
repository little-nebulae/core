import { intro, log } from "@clack/prompts";
import { listNotes } from "@playground/cli/ops/list-notes";

intro("Note taking CLI");

const listNotesResult = listNotes();
if (!listNotesResult.success) {
  log.error(listNotesResult.error.message);
  process.exit(1);
}
const notes = listNotesResult.data;
log.info(`You have ${notes.length} notes.`);
