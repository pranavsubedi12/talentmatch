import express, { Request, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { Candidate } from '../models/Candidate';

const router = express.Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const query: any = {};
    if (req.query.email) {
      query.email = req.query.email;
    }
    
    if (req.query.experienceLevel) {
      query.experienceLevel = req.query.experienceLevel;
    }
    
    if (req.query.skill) {
      query['skills.name'] = { $regex: req.query.skill, $options: 'i' };
    }
    
    if (req.query.location) {
      query.location = { $regex: req.query.location, $options: 'i' };
    }

    const candidates = await Candidate.find(query).sort({ createdAt: -1 });
    
    // Transform _id to id for all candidates
    const transformedCandidates = candidates.map(candidate => {
      const obj = candidate.toObject();
      return {
        ...obj,
        id: obj._id.toString(),
      };
    });
    
    return res.json({ success: true, candidates: transformedCandidates });
  } catch (error) {
    console.error('Error fetching candidates:', error);
    return res.status(500).json({ error: 'Failed to fetch candidates' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    
    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    
    return res.json({ success: true, candidate });
  } catch (error) {
    console.error('Error fetching candidate:', error);
    return res.status(500).json({ error: 'Failed to fetch candidate' });
  }
});

router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    console.log('Creating candidate with email:', req.user?.email);
    console.log('Request body keys:', Object.keys(req.body));
    
    const candidateData = {
      ...req.body,
      email: req.user!.email,
    };
    const existingCandidate = await Candidate.findOne({ email: candidateData.email });
    
    if (existingCandidate) {
      console.log('Candidate already exists for:', candidateData.email);
      return res.status(400).json({ 
        error: 'Candidate profile already exists for this email' 
      });
    }

    const candidate = new Candidate(candidateData);
    await candidate.save();
    
    const candidateObj = candidate.toObject();
    const responseCandidate = {
      ...candidateObj,
      id: candidateObj._id.toString(),
    };
    
    console.log(`Candidate created successfully: ${candidate._id}`);
    return res.status(201).json({ success: true, candidate: responseCandidate });
  } catch (error) {
    console.error('Error creating candidate:', error);
    return res.status(500).json({ error: 'Failed to create candidate', details: error instanceof Error ? error.message : 'Unknown error' });
  }
});

router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    console.log(`PUT request for candidate ID: ${req.params.id}`);
    console.log(`Request body:`, req.body);
    console.log(`Authenticated user:`, req.user?.email);
    
    const candidate = await Candidate.findById(req.params.id);
    
    if (!candidate) {
      console.log(`Candidate not found for ID: ${req.params.id}`);
      return res.status(404).json({ error: 'Candidate not found' });
    }

    console.log(`Found candidate with email: ${candidate.email}`);
    console.log(`User email: ${req.user!.email}`);

    if (candidate.email !== req.user!.email) {
      console.log(`Email mismatch - candidate: ${candidate.email}, user: ${req.user!.email}`);
      return res.status(403).json({ error: 'Not authorized to update this profile' });
    }

    const oldData = candidate.toObject();
    
    // Update fields properly for Mongoose
    Object.keys(req.body).forEach(key => {
      candidate.set(key, req.body[key]);
    });
    
    // Mark nested objects as modified if they exist
    if (req.body.skills) candidate.markModified('skills');
    if (req.body.education) candidate.markModified('education');
    if (req.body.workExperiences) candidate.markModified('workExperiences');
    if (req.body.additionalInfo) candidate.markModified('additionalInfo');
    
    const savedCandidate = await candidate.save();
    
    console.log(`Old data:`, JSON.stringify(oldData, null, 2));
    console.log(`New data after save:`, JSON.stringify(savedCandidate.toObject(), null, 2));
    
    const candidateObj = savedCandidate.toObject();
    const responseCandidate = {
      ...candidateObj,
      id: candidateObj._id.toString(),
    };
    
    console.log(`Candidate updated successfully: ${candidate._id}`);
    console.log(`Updated fields:`, Object.keys(req.body));
    return res.json({ success: true, candidate: responseCandidate });
  } catch (error) {
    console.error('Error updating candidate:', error);
    return res.status(500).json({ error: 'Failed to update candidate', details: error instanceof Error ? error.message : 'Unknown error' });
  }
});

router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    
    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    if (candidate.email !== req.user!.email) {
      return res.status(403).json({ error: 'Not authorized to delete this profile' });
    }

    await Candidate.findByIdAndDelete(req.params.id);
    
    console.log(`Candidate deleted: ${req.params.id}`);
    return res.json({ success: true, message: 'Candidate deleted successfully' });
  } catch (error) {
    console.error('Error deleting candidate:', error);
    return res.status(500).json({ error: 'Failed to delete candidate' });
  }
});

export default router;
