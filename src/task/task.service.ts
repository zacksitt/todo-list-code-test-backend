import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  async create(createTaskDto: CreateTaskDto, userId: string): Promise<Task> {
    try {
      const createdTask = new this.taskModel({
        ...createTaskDto,
        createdBy: userId,
      });
      return await createdTask.save();
    } catch {
      throw new InternalServerErrorException('Failed to create task');
    }
  }

  async findAll(userId: string): Promise<Task[]> {
    try {
      return await this.taskModel
        .find({ createdBy: userId })
        .populate('createdBy', 'name email')
        .exec();
    } catch {
      throw new InternalServerErrorException('Failed to fetch tasks');
    }
  }

  async findOne(id: string, userId: string): Promise<Task> {
    try {
      const task = await this.taskModel
        .findOne({ _id: id, createdBy: userId })
        .populate('createdBy', 'name email')
        .exec();
      if (!task) {
        throw new NotFoundException('Task not found');
      }
      return task;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to fetch task');
    }
  }

  async update(
    id: string,
    updateTaskDto: UpdateTaskDto,
    userId: string,
  ): Promise<Task> {
    try {
      const task = await this.taskModel
        .findOneAndUpdate({ _id: id, createdBy: userId }, updateTaskDto, {
          new: true,
        })
        .populate('createdBy', 'name email')
        .exec();
      if (!task) {
        throw new NotFoundException('Task not found');
      }
      return task;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to update task');
    }
  }

  async remove(id: string, userId: string): Promise<Task> {
    try {
      const task = await this.taskModel
        .findOneAndDelete({ _id: id, createdBy: userId })
        .exec();
      if (!task) {
        throw new NotFoundException('Task not found');
      }
      return task;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to delete task');
    }
  }
}
