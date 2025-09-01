import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from '../../task/schemas/task.schema';

@Injectable()
export class TaskSeeder {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  async seed() {
    const tasks = [
      {
        title: 'Complete project documentation',
        completed: false,
      },
      {
        title: 'Review code changes',
        completed: true,
      },
      {
        title: 'Setup development environment',
        completed: true,
      },
      {
        title: 'Write unit tests',
        completed: false,
      },
      {
        title: 'Deploy to production',
        completed: false,
      },
    ];

    for (const taskData of tasks) {
      const existingTask = await this.taskModel.findOne({
        title: taskData.title,
      });

      if (!existingTask) {
        const task = new this.taskModel(taskData);
        await task.save();
        console.log(`✅ Created task: ${taskData.title}`);
      } else {
        console.log(`⏭️  Task already exists: ${taskData.title}`);
      }
    }

    console.log('🎉 Task seeding completed!');
  }

  async clear() {
    await this.taskModel.deleteMany({});
    console.log('🗑️  All tasks cleared from database');
  }
}
