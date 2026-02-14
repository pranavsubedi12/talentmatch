import express, { Response } from 'express';
import { Application } from '../models/Application';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Fetch user's applications
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const candidateEmail = req.user!.email;
    
    const applications = await Application.find({ candidateEmail })
      .sort({ appliedDate: -1 });
    
    return res.json({
      success: true,
      applications,
    });
  } catch (error) {
    console.error('Error fetching applications:', error);
    return res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// Submit application
router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const candidateEmail = req.user!.email;
    const {
      jobRequestId,
      companyName,
      companyLogo,
      recruiterName,
      jobTitle,
      location,
      jobType,
      salary,
      description,
      requiredSkills,
      status = 'interested',
    } = req.body;

    // quick validation - could be improved
    if (!jobRequestId || !companyName || !recruiterName || !jobTitle || !location || !jobType) {
      return res.status(400).json({ 
        error: 'Missing required fields' 
      });
    }

    // Check if application already exists
    const existingApplication = await Application.findOne({
      candidateEmail,
      jobRequestId,
    });
    // console.log('existing app check:', existingApplication ? 'found' : 'none');

    if (existingApplication) {
      return res.status(409).json({ 
        error: 'You have already applied to this job',
        application: existingApplication,
      });
    }

    // create and save
    const application = new Application({
      candidateEmail,
      jobRequestId,
      companyName,
      companyLogo,
      recruiterName,
      jobTitle,
      location,
      jobType,
      salary,
      description,
      requiredSkills,
      status,
      appliedDate: new Date(),
    });

    await application.save();
    console.log('New application created for', candidateEmail);

    return res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      application,
    });
  } catch (error) {
    console.error('Create application error:', error);
    return res.status(500).json({ error: 'Something went wrong' });
  }
});

// Update status
router.patch('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const candidateEmail = req.user!.email;
    const applicationId = req.params.id;
    const { status } = req.body;

    // validate status value
    if (!status || !['interested', 'applied', 'not-interested', 'accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const application = await Application.findOne({
      _id: applicationId,
      candidateEmail,
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    application.status = status;
    await application.save();
    console.log(`Status updated to ${status} for app ${applicationId}`);

    return res.json({
      success: true,
      message: 'Application status updated',
      application,
    });
  } catch (error) {
    console.error('Update status error:', error);
    return res.status(500).json({ error: 'Could not update status' });
  }
});

router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const candidateEmail = req.user!.email;
    const applicationId = req.params.id;

    const application = await Application.findOneAndDelete({
      _id: applicationId,
      candidateEmail, // ensures user can only delete their own
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ success: true, message: 'Deleted' });
  } catch (error) {
    console.error('Delete application failed:', error);
    res.status(500).json({ error: 'Failed to delete application' });
  }
});

export default router;
