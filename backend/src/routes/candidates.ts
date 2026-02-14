import express, { Request, Response } from 'express';
import {
  fetchCandidates,
  fetchCandidateById,
  createCandidate,
  updateCandidate,
  deleteCandidate,
  CandidateFilters,
} from '../lib/candidates';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Fetch all candidates with optional filters
router.get('/', async (req: Request, res: Response) => {
  try {
    const filters: CandidateFilters = {
      role: req.query.role as string,
      skill: req.query.skill as string,
      country: req.query.country as string,
      city: req.query.city as string,
      experienceLevel: req.query.experienceLevel as any,
      jobType: req.query.jobType as any,
    };

    if (req.query.skills) {
      const skillsParam = req.query.skills;
      filters.skills = Array.isArray(skillsParam) ? skillsParam as string[] : [skillsParam as string];
    }

    const candidates = await fetchCandidates(filters);
    // console.log(`Found ${candidates.length} candidates`);
    return res.json({ success: true, candidates });
  } catch (error) {
    console.error('Fetch candidates error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const candidate = await fetchCandidateById(id);

    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    return res.json({ success: true, candidate });
  } catch (error) {
    console.error('Get candidate error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const candidateData = req.body;

    // basic validation - we should probably use a validation library
    if (!candidateData.name || !candidateData.email || !candidateData.primaryRole) {
      return res.status(400).json({
        error: 'Name, email, and primary role are required',
      });
    }

    const newCandidate = await createCandidate(candidateData);
    console.log('Created candidate:', newCandidate.id);

    return res.status(201).json({
      success: true,
      candidate: newCandidate,
    });
  } catch (error) {
    console.error('Create candidate error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedCandidate = await updateCandidate(id, updates);

    if (!updatedCandidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    console.log('Updated:', id);
    return res.json({ success: true, candidate: updatedCandidate });
  } catch (error) {
    console.error('Update candidate error:', error);
    res.status(500).json({ error: 'Could not update candidate' });
  }
});

router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await deleteCandidate(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    console.log('Deleted candidate:', id);
    return res.json({ success: true, message: 'Candidate deleted' });
  } catch (error) {
    console.error('Delete failed:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
