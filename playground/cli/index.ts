import { cancel, intro, isCancel, log, select } from "@clack/prompts";
import { listNotes } from "@playground/cli/ops/list-notes";

intro("Note taking CLI");

const listNotesResult = listNotes();
if (!listNotesResult.success) {
  log.error(listNotesResult.error.message);
  process.exit(1);
}
const notes = listNotesResult.data;
log.info(`You have ${notes.length} notes.`);

const action = await select({
  message: "What would you like to do?",
  options: [
    { label: "Browse", value: "BROWSE", disabled: notes.length === 0 },
    { label: "Add", value: "ADD" },
    { label: "Delete", value: "DELETE", disabled: notes.length === 0 },
  ],
});
if (isCancel(action)) {
  cancel("Operation canceled.");
  process.exit(0);
}
