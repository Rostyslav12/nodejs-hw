import { Router } from 'express';
import { celebrate } from 'celebrate';

import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} from '../controllers/notesController.js';

import { authenticate } from '../middleware/authenticate.js';

import {
  getAllNotesSchema,
  createNoteSchema,
  updateNoteSchema,
  noteIdSchema,
} from '../validations/notesValidation.js';

const router = Router();

router.use('/notes', authenticate);

router.get(
  '/notes',
  celebrate(getAllNotesSchema),
  getAllNotes,
);

router.get(
  '/notes/:noteId',
  celebrate(noteIdSchema),
  getNoteById,
);

router.post(
  '/notes',
  celebrate(createNoteSchema),
  createNote,
);

router.patch(
  '/notes/:noteId',
  celebrate({
    ...noteIdSchema,
    ...updateNoteSchema,
  }),
  updateNote,
);

router.delete(
  '/notes/:noteId',
  celebrate(noteIdSchema),
  deleteNote,
);

export default router;