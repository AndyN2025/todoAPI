import { Injectable } from '@nestjs/common';
import { Task } from './task.interface';

@Injectable()
export class TasksService {
    private tasks: Task[] = [];
    private idCounter = 1;

    getAll(): Task[]{
        return this.tasks
    }

    create(title: string): Task{
        const newTask: Task = {
            id: this.idCounter++,
            title,
            completed: false
        }

        this.tasks.push(newTask);
        return newTask
    }

    toogle(id: number): Task | undefined{
        const task = this.tasks.find( t => t.id === id)
        if(task){
            task.completed = !task.completed
        }
        return task
    }
}
