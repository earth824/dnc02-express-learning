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
  // const result = await prisma.user.createManyAndReturn({
  //   data: [
  //     { username: 'job', password: '123456' },
  //     { username: 'cole', password: '123456' }
  //   ]
  // });

  // create with foreign key
  // const result = await prisma.todo.create({
  //   data: {
  //     userId: 100,
  //     title: 'Learning Prisma'
  //   }
  // });

  // nested create
  const result = await prisma.user.create({
    data: {
      username: 'bill',
      password: '123456',
      todos: {
        create: {
          title: 'Created with nested user'
        }
      }
    }
  });

  // UPDATE DATA
  // update => return object after updated
  // UPDATE users SET password = '111111' WHERE id = 1
  // const result = await prisma.user.update({
  //   data: {
  //     password: '111111'
  //   },
  //   where: {
  //     id: 1
  //   }
  // });

  // updateMany => return { count: total updated row }
  // const result = await prisma.user.updateMany({
  //   data: {
  //     password: '333333'
  //   },
  //   where: {
  //     isActive: false
  //   }
  // });

  // DELETE DATA
  // delete => return deleted row object
  // const result = await prisma.user.delete({
  //   where: {
  //     id: 1
  //   }
  // });

  // deleteMany => return { count: number of deleted row }
  // const result = await prisma.user.deleteMany({
  //   where: {
  //     password: '111111'
  //   }
  // });

  console.log(result);
};

run();
