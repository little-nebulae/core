import {
  cancel,
  intro,
  isCancel,
  log,
  multiline,
  note,
  select,
  text,
} from "@clack/prompts";
import { addNote } from "@playground/cli/ops/add-note";
import { listNotes } from "@playground/cli/ops/list-notes";
import { NoteContentSchema, NoteTitleSchema } from "@playground/shared/schemas";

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

if (action === "ADD") {
  const title = await text({
    message: "What's the new note's title?",
    validate: NoteTitleSchema,
  });
  if (isCancel(title)) {
    cancel("Operation canceled.");
    process.exit(0);
  }

  const content = await multiline({
    message: "What's the new note's content?",
    validate: NoteContentSchema,
    showSubmit: true,
  });
  if (isCancel(content)) {
    cancel("Operation canceled.");
    process.exit(0);
  }

  const addNoteResult = addNote({
    title: NoteTitleSchema.assert(title),
    content,
  });
  if (!addNoteResult.success) {
    log.error(addNoteResult.error.message);
    process.exit(1);
  }
  log.success("A new note has been added!");
  note(content, title);
}
