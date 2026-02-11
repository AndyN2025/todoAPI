import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';

@Controller('tasks')
export class TasksController {
    constructor( private readonly taskService: TasksService){ }

    @Get()
    getAll(){
        return this.taskService.getAll()
    }

    @Post()
    create(@Body() createTaskDto: CreateTaskDto){
        return this.taskService.create(createTaskDto.title)
    }

    @Post(':id/toggle')
    toggle(@Param('id') id: string){
        return this.taskService.toogle(Number(id))
    }

}
