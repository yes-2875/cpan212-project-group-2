import mongoose from 'mongoose';
import { HttpError } from '../lib/httpError.js';
import { SAMPLE_USER_ID } from '../lib/constants.js';
import Watchlist from '../models/Watchlist.js';
import WatchlistEntry from '../models/WatchlistEntry.js';
import { pickFields } from '../lib/pickFields.js';
import { checkWatchlistCreator } from '../middleware/requireAuth.js';

// Finds a watchlist or throws a 404.
// A malformed id ("abc") and a well-formed id that doesn't exist both get the same 404.
async function findWatchlistOr404(id) {
  if (!mongoose.isObjectIdOrHexString(id)) {
    throw new HttpError(404, 'Watchlist not found', { id });
  }

  const watchlist = await Watchlist.findById(id);

  if (!watchlist) {
    throw new HttpError(404, 'Watchlist not found', { id });
  }

  return watchlist;
}

// GET /api/watchlists?q=&sort=&page=&limit=
// Get one page of watchlists, filtered and sorted.
// The query string was already checked by parseWatchlistListQuery (middleware/watchlistListQuery.js).
export async function getAllWatchlists(req, res) {
  const { filter, sort, page, limit } = res.locals.listQuery;

  // One page of watchlists and the total number that match, fetched at the same time.
  const [watchlists, total] = await Promise.all([
    Watchlist.find(filter)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit),
    Watchlist.countDocuments(filter)
  ]);

  // How many entries each watchlist on this page has, in one query instead of one per watchlist.
  // $group counts the entries per watchlistId; watchlists with no entries just don't appear in counts.
  const counts = await WatchlistEntry.aggregate([
    { $match: { watchlistId: { $in: watchlists.map((watchlist) => watchlist._id) } } },
    { $group: { _id: '$watchlistId', count: { $sum: 1 } } }
  ]);
  const countById = new Map(counts.map(({ _id, count }) => [String(_id), count]));

  // A page past the end isn't an error: data is just empty.
  res.status(200).json({
    // toJSON() gives the plain object (without __v), so entryCount can be added next to the fields.
    data: watchlists.map((watchlist) => ({
      ...watchlist.toJSON(),
      entryCount: countById.get(String(watchlist._id)) ?? 0
    })),
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit)
  });
}

// GET /api/watchlists/:id
// Get one watchlist by ID
export async function getWatchlistById(req, res) {
  const watchlist = await findWatchlistOr404(req.params.id);

  res.status(200).json(watchlist);
}

// The fields a client may send when creating or updating a watchlist.
const WATCHLIST_FIELDS = ['name', 'description'];

// POST /api/watchlists
// Create a new watchlist
export async function createWatchlist(req, res) {
  // pickFields copies only name and description, so a client can't choose its own _id or userId.
  // create() runs the schema rules; a failure becomes a 400 in the error handler.
  const watchlist = await Watchlist.create({
    ...pickFields(req.body, WATCHLIST_FIELDS),
    userId: req.user._id
  });

  res.location('/api/watchlists/' + watchlist._id);
  // Same shape as GET /api/watchlists/:id, so the frontend can read body._id.
  res.status(201).json(watchlist);
}

// PUT /api/watchlists/:id
// Update a watchlist
export async function updateWatchlist(req, res) {
  const changes = pickFields(req.body, WATCHLIST_FIELDS);

  if (Object.keys(changes).length === 0) {
    throw new HttpError(400, 'Validation failed', {
      body: 'Provide at least one field to update'
    });
  }

  const watchlist = await findWatchlistOr404(req.params.id);
  
  // Make sure to throw a 403 if user is trying to update a watchlist that they didn't create
  checkWatchlistCreator(watchlist, req.user);

  // set() + save() runs the schema rules on the changed document, and a bad value
  // comes back as a ValidationError with field details, the same as on create.
  watchlist.set(changes);
  await watchlist.save();

  res.status(200).json(watchlist);
}

// DELETE /api/watchlists/:id
// Delete a watchlist and the entries inside it
export async function deleteWatchlist(req, res) {
  const watchlist = await findWatchlistOr404(req.params.id);
  
  // Make sure to throw a 403 if user is trying to delete a watchlist that they didn't create
  checkWatchlistCreator(watchlist, req.user);
  
  // Remove the watchlist's entries first, so none are left pointing at a missing watchlist.
  await WatchlistEntry.deleteMany({ watchlistId: watchlist._id });
  await watchlist.deleteOne();

  res.status(204).end();
}
