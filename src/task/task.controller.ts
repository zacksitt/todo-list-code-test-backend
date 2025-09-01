import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  HttpCode,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import {
  TaskResponseDto,
  TaskListResponseDto,
} from '../common/dto/api-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('tasks')
@ApiBearerAuth('JWT-auth')
@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new task' })
  @ApiBearerAuth('JWT-auth')
  @ApiBody({ type: CreateTaskDto })
  @ApiResponse({
    status: 201,
    description: 'Task created successfully',
    type: TaskResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  create(
    @Body() createTaskDto: CreateTaskDto,
    @Request() req: { user: { _id: string } },
  ) {
    return this.taskService.create(createTaskDto, req.user._id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tasks for the authenticated user' })
  @ApiBearerAuth('JWT-auth')
  @ApiResponse({
    status: 200,
    description: 'List of user tasks',
    type: TaskListResponseDto,
  })
  findAll(@Request() req: { user: { _id: string } }) {
    return this.taskService.findAll(req.user._id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a task by ID (user-specific)' })
  @ApiBearerAuth('JWT-auth')
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiResponse({
    status: 200,
    description: 'Task found',
    type: TaskResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
  findOne(@Param('id') id: string, @Request() req: { user: { _id: string } }) {
    return this.taskService.findOne(id, req.user._id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update a task',
    description:
      'Update task properties including title, completed status, or both',
  })
  @ApiBearerAuth('JWT-auth')
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiBody({ type: UpdateTaskDto })
  @ApiResponse({
    status: 200,
    description: 'Task updated successfully',
    type: TaskResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 400, description: 'Invalid update data' })
  update(
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskDto,
    @Request() req: { user: { _id: string } },
  ) {
    return this.taskService.update(id, updateTaskDto, req.user._id);
  }

  @Patch(':id/title')
  @ApiOperation({
    summary: 'Update task title',
    description: 'Update only the title of a specific task',
  })
  @ApiBearerAuth('JWT-auth')
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          description: 'New title for the task',
          example: 'Updated task title',
        },
      },
      required: ['title'],
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Task title updated successfully',
    type: TaskResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
  @ApiResponse({ status: 400, description: 'Invalid title data' })
  updateTitle(
    @Param('id') id: string,
    @Body() body: { title: string },
    @Request() req: { user: { _id: string } },
  ) {
    return this.taskService.update(id, { title: body.title }, req.user._id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a task' })
  @ApiBearerAuth('JWT-auth')
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiResponse({
    status: 200,
    description: 'Task deleted successfully',
    type: TaskResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Task not found' })
  remove(@Param('id') id: string, @Request() req: { user: { _id: string } }) {
    return this.taskService.remove(id, req.user._id);
  }
}
