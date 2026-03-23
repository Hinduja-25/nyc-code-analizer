import prisma from './src/lib/prisma';

async function main() {
  try {
    const userCount = await prisma.user.count();
    console.log(`[DB SUCCESS] We currently have ${userCount} users registered!`);
  } catch (err) {
    console.error(`[DB ERROR] Database connection is failing!`);
    console.error(err);
  } finally {
    await prisma.$disconnect();
  }
}

main();
