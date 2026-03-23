import { Router } from 'express';
import prisma from '../lib/prisma';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// POST new lead
router.post('/', async (req, res) => {
  const { name, email, organization } = req.body;

  if (!email || !name) {
    return res.status(400).json({ message: 'Name and email are required' });
  }

  try {
    const newLead = await prisma.lead.create({
      data: {
        id: uuidv4(),
        name,
        email,
        organization: organization || 'Independent',
      },
    });

    res.status(201).json({ success: true, message: 'Lead captured successfully', leadId: newLead.id });
  } catch (error: any) {
    if (error.code === 'P2002') {
       // Unique constraint check if needed, though email isn't strictly unique in schema
       return res.status(400).json({ message: 'Lead already exists' });
    }
    console.error('Lead creation error:', error);
    res.status(500).json({ message: 'Failed to capture lead' });
  }
});

export default router;
