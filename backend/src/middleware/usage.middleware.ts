import { Request, Response, NextFunction } from 'express';
import prisma from '../lib/prisma';

export const checkUsageLimit = async (req: any, res: Response, next: NextFunction) => {
  const { id: userId, subStatus } = req.user;

  // Free users are limited to 2 scans per month
  if (subStatus === 'free') {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const planCount = await prisma.plan.count({
      where: {
        userId,
        createdAt: { gte: startOfMonth },
      },
    });

    if (planCount >= 2) {
      return res.status(402).json({ 
        message: 'Monthly limit reached.', 
        code: 'LIMIT_REACHED',
        limit: 2,
        current: planCount 
      });
    }
  }

  next();
};
