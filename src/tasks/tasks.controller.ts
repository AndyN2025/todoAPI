import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt/jwt.guard';

@Controller('tasks')
export class TasksController {
    constructor( private readonly taskService: TasksService){ }

    @UseGuards(JwtAuthGuard)
    @Get()
    async getAll(){
        return this.taskService.getAll()
    }

    @Post()
    async create(@Body() createTaskDto: CreateTaskDto){
        return this.taskService.create(createTaskDto)
    }

    @Post(':id/toggle')
    async toggle(@Param('id') id: string){
        return this.taskService.toggle(Number(id))
    }

}
