import { NotFoundError } from "../errors/NotFoundError";
import { Article, CreateArticleDto, FiltersArticleDto, UpdateArticleDto } from "../schemas/article.schema";

let articles: Article[] = [];
let nextId = 1;

const detachAuthor = async (authorId: number) => {
  articles = articles.map(item => item.authorId === authorId ? { ...item, authorId: null } : item)
}

const get = async (id: number) => {
  const article = articles.find(t => t.id === id);
  if (!article) throw new NotFoundError(`Статья ${id} не найдена`);
  return article;
};

const remove = async (id: number) => {
  const isArticleExist = articles.find(item => item.id === id)

  if (!isArticleExist) {
    throw new NotFoundError(`Статья ${id} не найдена`)
  }
  articles = articles.filter(item => item.id !== id)
};

const getAll = async (filters: FiltersArticleDto) => {
  const search = filters.search?.toLowerCase()
  const status = filters.status
  const author = filters.author
  const cursor = filters.cursor
  const limit =  filters.limit


  const filtered = search ? articles.filter(item => item.title.toLowerCase().includes(search)) : articles
  const filteredByStatus = status ? filtered.filter(item => item.status === status) : filtered
  const filteredByAuthor = author ? filteredByStatus.filter(item => item.authorId === author) : filteredByStatus

  const sorted = [...filteredByAuthor].sort((a, b) => b.id - a.id)
  const articlesWithCursor = cursor ? sorted.filter(item => item.id < cursor) : sorted

  const hasNext = articlesWithCursor.slice(0, limit + 1).length > limit
  const dataWithCursor = articlesWithCursor.slice(0, limit)

  const response = {
    data: dataWithCursor,
    meta: {
      hasNext,
      nextCursor: hasNext ? dataWithCursor[dataWithCursor.length - 1]?.id : null,
      limit,
    }
  }
  return response
}

const update = async (id: number, body: UpdateArticleDto) => {
  const index = articles.findIndex(item => item.id === id);

  const article = articles[index]

  if (!article) {
    throw new NotFoundError(`Статья ${id} не найдена`)
  }
  const dateNow = new Date().toISOString()
  const updated = { ...article, ...body, updatedAt: dateNow };
  articles[index] = updated

  return updated
}

const create = async (body: CreateArticleDto) => {
  const dateNow = new Date().toISOString()
  const article = { ...body, id: nextId++, createdAt: dateNow, updatedAt: dateNow }
  articles.push(article)

  return article
}

export default { get, remove, getAll, update, create, detachAuthor }