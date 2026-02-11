import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  async getAll(): Promise<Task[]> {
    return this.taskRepository.find();
  }

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = this.taskRepository.create(createTaskDto);
    return this.taskRepository.save(task);
  }

  async toggle(id: number): Promise<Task | null> {
    const task = await this.taskRepository.findOneBy({ id });

    if (!task) return null;

    task.completed = !task.completed;

    return this.taskRepository.save(task);
  }
}
