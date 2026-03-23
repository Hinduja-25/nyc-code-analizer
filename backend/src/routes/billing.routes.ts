import { Router } from 'express';
import { protect } from '../middleware/auth.middleware';
import prisma from '../lib/prisma';

const router = Router();

// GET billing usage
router.get('/usage', protect, async (req: any, res) => {
  const { id: userId, subStatus } = req.user;

  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const used = await prisma.plan.count({
    where: {
      userId,
      createdAt: { gte: startOfMonth },
    },
  });

  res.json({
    status: subStatus, // free, pro
    limit: subStatus === 'free' ? 2 : Infinity,
    used,
    resetDate: new Date(startOfMonth.getFullYear(), startOfMonth.getMonth() + 1, 1)
  });
});

// POST create checkout session (Stripe Hooks)
router.post('/create-checkout', protect, async (req: any, res) => {
  const { id: userId, email } = req.user;
  
  console.log(`[STRIPE] Creating checkout session for user: ${userId} (${email})`);
  
  // STRIPE_SKELETON_HOOK
  // In a real app, you would do:
  // const session = await stripe.checkout.sessions.create({ ... })
  
  res.json({ 
    url: 'https://checkout.stripe.com/demo_placeholder', 
    message: 'Redirecting to secure payment portal...' 
  });
});

export default router;
