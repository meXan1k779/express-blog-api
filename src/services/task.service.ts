import { NotFoundError } from "../errors/NotFoundError";
import { CreateTaskDto, ListTaskDto, Task, UpdateTaskDto } from "../schemas/task.schema";

let tasks: Task[] = [];
let nextId = 1;

const getById = async (id: number) => {
  const task = tasks.find(t => t.id === id);
  if (!task) throw new NotFoundError(`Задача ${id}`);
  return task;
};

const removeById = async (id: number) => {
        const isTaskExist = tasks.find(item => item.id === id)

        if(!isTaskExist){
            throw new NotFoundError(`Задача ${id}`)
        }

        tasks = tasks.filter(item => item.id !== id)
};

const list = async (body: ListTaskDto) => {
    const offset = (body.page - 1) * body.limit;
    const search = body.search?.toLowerCase()
    const filtered = search ? tasks.filter(item => item.title.toLowerCase().includes(search)) : tasks
    const data = filtered.slice(offset, offset + body.limit)
    const totalPages = Math.ceil(filtered.length/body.limit)

    const response = { data,
         meta: { total: filtered.length,
             page: body.page,
              limit: body.limit,
               pages: totalPages,
                hasNext: totalPages > body.page 
            } }

    return response
}

const updateTask = async (id: number, body: UpdateTaskDto) => {
    const index = tasks.findIndex(item => item.id === id);

    const task = tasks[index]

    if(!task){
        throw new NotFoundError(`Задача ${id}`)
    }

    const updated = { ...task, ...body };
    tasks[index] = updated

    return updated
}

const createTask = async (body: CreateTaskDto) => {
    const task = {...body, id: nextId++}
    tasks.push(task)

    return task
}

const setImage = async (id: number, url: string) => {
 const index = tasks.findIndex(item => item.id === id);

    const task = tasks[index]

    if(!task){
        throw new NotFoundError(`Задача ${id}`)
    }

    const updated = { ...task, image: url };
    tasks[index] = updated

    return updated
}

export default {getById, removeById, list, updateTask, createTask, setImage}