import { Router } from 'express';
import multer from 'multer';
import { protect } from '../middleware/auth.middleware';
import { checkUsageLimit } from '../middleware/usage.middleware';
import { OCRService } from '../services/ocr.service';
import { AIService } from '../services/ai.service';
import prisma from '../lib/prisma';
import { io } from '../app';

const router = Router();

// Multer Storage Config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

router.post('/upload', protect, checkUsageLimit, upload.single('plan'), async (req: any, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const { id: userId } = req.user;
  const filePath = req.file.path;
  const fileName = req.file.originalname;

  try {
    // Create DB entry (status: processing)
    const plan = await prisma.plan.create({
      data: {
        userId,
        fileName,
        fileUrl: filePath,
        status: 'processing',
      },
    });

    // START ASYNC BACKGROUND PROCESS
    setImmediate(async () => {
      try {
        console.log(`[JOB] Starting scan for plan: ${plan.id}`);
        
        // 1. OCR Start
        io.emit('analysis-status', { planId: plan.id, status: 'OCR_STARTING', progress: 10 });
        const text = await OCRService.extractText(filePath, req.file.mimetype);
        
        // 2. AI Start
        io.emit('analysis-status', { planId: plan.id, status: 'AI_ANALYZING', progress: 40 });
        const report = await AIService.analyzeCompliance(text);
        
        // 3. Finalize
        await prisma.plan.update({
          where: { id: plan.id },
          data: {
            status: 'analyzed',
            analysisResult: report as any,
          },
        });

        io.emit('analysis-status', { planId: plan.id, status: 'COMPLETE', progress: 100, report });
        console.log(`[JOB] Scan complete for plan: ${plan.id}`);
      } catch (err) {
        console.error("Scan error:", err);
        await prisma.plan.update({
          where: { id: plan.id },
          data: { status: 'failed' },
        });
        io.emit('analysis-status', { planId: plan.id, status: 'FAILED', error: "Scan processing failed." });
      }
    });

    res.status(202).json({ 
      message: 'Plan uploaded successfully. AI analysis started.', 
      planId: plan.id 
    });

  } catch (error) {
    res.status(500).json({ message: 'Upload error', error });
  }
});

// GET all plans for user
router.get('/', protect, async (req: any, res) => {
  const plans = await prisma.plan.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
    select: { id: true, fileName: true, status: true, analysisResult: true, createdAt: true }
  });
  res.json(plans);
});

// GET single plan by ID
router.get('/:id', protect, async (req: any, res) => {
  try {
    const plan = await prisma.plan.findUnique({
      where: { id: req.params.id },
    });

    if (!plan || plan.userId !== req.user.id) {
       return res.status(404).json({ message: 'Plan not found' });
    }

    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching plan' });
  }
});

// PATCH update plan analysis result (resolve issues)
router.patch('/:id', protect, async (req: any, res) => {
  try {
    const { analysisResult } = req.body;
    const plan = await prisma.plan.update({
      where: { id: req.params.id },
      data: { analysisResult }
    });
    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: 'Error updating plan' });
  }
});

// DELETE a plan
router.delete('/:id', protect, async (req: any, res) => {
  try {
    const plan = await prisma.plan.findUnique({
      where: { id: req.params.id }
    });

    if (!plan || plan.userId !== req.user.id) {
       return res.status(404).json({ message: 'Plan not found' });
    }

    await prisma.plan.delete({
      where: { id: req.params.id }
    });

    res.json({ message: 'Plan deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting plan' });
  }
});

export default router;
