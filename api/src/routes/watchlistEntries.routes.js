import { Router } from 'express';
import {
    getAllEntries,
    getEntryById,
    createEntry,
    updateEntry,
    deleteEntry
} from '../controllers/watchlistEntries.controller.js';
import requireAuth from '../middleware/requireAuth.js';

import { parseEntryListQuery } from '../middleware/entryListQuery.js';

const router = Router();

// Filter, sort and paginate: ?status=&watchlistId=&q=&sort=&page=&limit=
router.get('/', parseEntryListQuery, getAllEntries);
router.get('/:id', getEntryById);

// Body validation happens in the Mongoose schema (models/), not in a middleware.
router.post('/', requireAuth, createEntry);
router.put('/:id', requireAuth, updateEntry);

router.delete('/:id', requireAuth, deleteEntry);

export default router;