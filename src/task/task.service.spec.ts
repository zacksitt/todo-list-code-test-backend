/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { TaskService } from './task.service';
import { Task } from './schemas/task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

describe('TaskService', () => {
  let service: TaskService;
  let mockTaskModel: any;

  const mockTask = {
    _id: '507f1f77bcf86cd799439011',
    title: 'Test Task',
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: {
      _id: '507f1f77bcf86cd799439012',
      name: 'Test User',
      email: 'test@example.com',
    },
  };

  beforeEach(async () => {
    mockTaskModel = jest.fn().mockImplementation(() => ({
      save: jest.fn().mockResolvedValue(mockTask),
    }));
    mockTaskModel.find = jest.fn();
    mockTaskModel.findOne = jest.fn();
    mockTaskModel.findById = jest.fn();
    mockTaskModel.findByIdAndUpdate = jest.fn();
    mockTaskModel.findOneAndUpdate = jest.fn();
    mockTaskModel.findByIdAndDelete = jest.fn();
    mockTaskModel.findOneAndDelete = jest.fn();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskService,
        {
          provide: getModelToken(Task.name),
          useValue: mockTaskModel,
        },
      ],
    }).compile();

    service = module.get<TaskService>(TaskService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new task', async () => {
      const createTaskDto: CreateTaskDto = { title: 'New Task' };
      const userId = '507f1f77bcf86cd799439012';
      const expectedResult = { ...mockTask, ...createTaskDto };

      const mockSave = jest.fn().mockResolvedValue(expectedResult);
      mockTaskModel.mockImplementation(() => ({
        save: mockSave,
      }));

      const result = await service.create(createTaskDto, userId);

      expect(result).toEqual(expectedResult);
      expect(mockTaskModel).toHaveBeenCalledWith({
        ...createTaskDto,
        createdBy: userId,
      });
      expect(mockSave).toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('should return an array of tasks for a user', async () => {
      const userId = '507f1f77bcf86cd799439012';
      const expectedResult = [mockTask];
      mockTaskModel.find.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(expectedResult),
        }),
      });

      const result = await service.findAll(userId);

      expect(result).toEqual(expectedResult);
      expect(mockTaskModel.find).toHaveBeenCalledWith({ createdBy: userId });
    });
  });

  describe('findOne', () => {
    it('should return a single task by id for a user', async () => {
      const taskId = '507f1f77bcf86cd799439011';
      const userId = '507f1f77bcf86cd799439012';
      mockTaskModel.findOne.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(mockTask),
        }),
      });

      const result = await service.findOne(taskId, userId);

      expect(result).toEqual(mockTask);
      expect(mockTaskModel.findOne).toHaveBeenCalledWith({ _id: taskId, createdBy: userId });
    });
  });

  describe('update', () => {
    it('should update a task for a user', async () => {
      const taskId = '507f1f77bcf86cd799439011';
      const userId = '507f1f77bcf86cd799439012';
      const updateTaskDto: UpdateTaskDto = { title: 'Updated Task' };
      const expectedResult = { ...mockTask, ...updateTaskDto };

      mockTaskModel.findOneAndUpdate.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(expectedResult),
        }),
      });

      const result = await service.update(taskId, updateTaskDto, userId);

      expect(result).toEqual(expectedResult);
      expect(mockTaskModel.findOneAndUpdate).toHaveBeenCalledWith(
        { _id: taskId, createdBy: userId },
        updateTaskDto,
        { new: true },
      );
    });
  });

  describe('remove', () => {
    it('should delete a task for a user', async () => {
      const taskId = '507f1f77bcf86cd799439011';
      const userId = '507f1f77bcf86cd799439012';
      mockTaskModel.findOneAndDelete.mockReturnValue({
        exec: jest.fn().mockResolvedValue(mockTask),
      });

      const result = await service.remove(taskId, userId);

      expect(result).toEqual(mockTask);
      expect(mockTaskModel.findOneAndDelete).toHaveBeenCalledWith({ _id: taskId, createdBy: userId });
    });
  });
});
