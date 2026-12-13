import path from 'node:path';
import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { readText } from '../services/inputs.js';

const FILE_MAX = 200;
const AVAILABLE_MANIFESTS = new Set(['manifest-101.txt', 'manifest-201.txt']);

export function createManifestsRouter({ manifestDir }) {
  const router = express.Router();

  router.get('/manifests/download', requireAuth, (req, res) => {
    const file = readText(req.query.f, FILE_MAX);
    if (file === null) {
      return res.status(400).type('text').send('Choose a packing sheet to download.');
    }
    if (!AVAILABLE_MANIFESTS.has(file)) {
      return res.status(404).type('text').send('That packing sheet is unavailable.');
    }
    return res.sendFile(path.join(manifestDir, file));
  });

  return router;
}
