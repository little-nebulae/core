import type { NoteTitle } from "@playground/shared/schemas";

import {
  cancel,
  intro,
  isCancel,
  log,
  multiline,
  note,
  outro,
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
  let title: NoteTitle | undefined = undefined;
  let content: string | undefined = undefined;
  while (true) {
    const titleInput = await text({
      message: "What's the new note's title?",
      initialValue: title ?? "",
      validate: NoteTitleSchema,
    });
    if (isCancel(titleInput)) {
      cancel("Operation canceled.");
      process.exit(0);
    }
    title = NoteTitleSchema.assert(titleInput);

    const contentInput = await multiline({
      message: "What's the new note's content?",
      initialValue: content ?? "",
      validate: NoteContentSchema,
      showSubmit: true,
    });
    if (isCancel(contentInput)) {
      cancel("Operation canceled.");
      process.exit(0);
    }
    content = contentInput;

    const addNoteResult = addNote({ title, content });
    if (addNoteResult.success) {
      log.success("A new note has been added!");
      note(content, title);
      break;
    }
    const addNoteError = addNoteResult.error;
    if (addNoteError.code === "NOTE_ALREADY_EXISTED_ERROR") {
      continue;
    }
    log.error(addNoteResult.error.message);
    process.exit(1);
  }
}

outro("Goodbye!");
