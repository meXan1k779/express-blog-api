import { NotFoundError } from "../errors/NotFoundError";
import { CreateUserDto, UpdateUserDto, User } from "../schemas/user.schema";
import { ConflictError } from "../errors/ConflictError";

let users: User[] = [];
let nextId = 1;

const assertUnique = (data: UpdateUserDto, excludeId?: number) => {
  for (const user of users) {
    if (user.id === excludeId) continue;           // себя не проверяем

    if (data.email && user.email === data.email) {
      throw new ConflictError(`Почта ${data.email}`);
    }

     if (data.phoneNumber && user.phoneNumber === data.phoneNumber) {
      throw new ConflictError(`Телефон ${data.phoneNumber}`);
    }

    if (
      data.nickname &&
      user.nickname.toLowerCase() === data.nickname.toLowerCase()
    ) {
      throw new ConflictError(`Никнейм ${data.nickname}`);
    }
  }
};

const get = async (id: number) => {
  const user = users.find(t => t.id === id);
  if (!user) throw new NotFoundError(`Пользователь ${id} не найден`);
  return user;
};

const remove = async (id: number) => {
        const isUserExist = users.find(item => item.id === id)

        if(!isUserExist){
            throw new NotFoundError(`Пользователь ${id} не найден`)
        }
        users = users.filter(item => item.id !== id)
};

const getAll = async () => {
    return users
} // TO DO cursor

const update = async (id: number, body: UpdateUserDto) => {
    const index = users.findIndex(item => item.id === id);

    const user = users[index]

    if(!user){
        throw new NotFoundError(`Пользователь ${id} не найден`)
    }
    assertUnique(body, id)
    const updated = { ...user, ...body };
    users[index] = updated

    return updated
}

const create = async (body: CreateUserDto) => {
    assertUnique(body)
    const user = {...body, id: nextId++, createdAt: new Date().toISOString(), avatarUrl: null}
    users.push(user)

    return user
}

const setAvatar = async (id: number, url: string) => {
 const index = users.findIndex(item => item.id === id);

    const user = users[index]

    if(!user){
        throw new NotFoundError(`Пользователь ${id} не найден`)
    }

    const updated = { ...user, avatarUrl: url };
    users[index] = updated

    return updated
}

export default {get, remove, getAll, update, create, setAvatar}