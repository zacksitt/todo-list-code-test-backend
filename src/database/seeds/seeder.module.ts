import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../../user/schemas/user.schema';
import { Task, TaskSchema } from '../../task/schemas/task.schema';
import { UserSeeder } from './user.seeder';
import { TaskSeeder } from './task.seeder';
import { SeederService } from './seeder.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Task.name, schema: TaskSchema },
    ]),
  ],
  providers: [UserSeeder, TaskSeeder, SeederService],
  exports: [SeederService],
})
export class SeederModule {}
