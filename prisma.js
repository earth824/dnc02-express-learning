import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client.js';

const adapter = new PrismaPg({
  connectionString:
    'postgres://postgres:123456@localhost:5432/dnc02_prisma_learning'
});
const prisma = new PrismaClient({ adapter });

const run = async () => {
  // CREATE DATA
  // create => return new row
  // const result = await prisma.user.create({
  //   data: {
  //     username: 'bic',
  //     password: '123456',
  //     isActive: true,
  //     birthdate: new Date('2000-04-11'),
  //     gender: 'MALE'
  //   }
  // });

  // create many => return { count: total created row }
  // const result = await prisma.user.createMany({
  //   data: [
  //     { username: 'ann', password: '123456' },
  //     { username: 'zid', password: '123456' }
  //   ]
  // });

  // createManyAndReturn => return array of new created row
  const result = await prisma.user.createManyAndReturn({
    data: [
      { username: 'job', password: '123456' },
      { username: 'cole', password: '123456' }
    ]
  });

  console.log(result);
};

run();
