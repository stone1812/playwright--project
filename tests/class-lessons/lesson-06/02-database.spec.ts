import { test, expect } from '@playwright/test';
import { DataSource, Repository } from 'typeorm';
import { TodoEntity } from '../../../src/entities/todo.entity';
import { getDataSource, closeDataSource } from '../../../src/utils/db.helper';

let dataSource: DataSource;
let todoRepo: Repository<TodoEntity>;

test.describe('Database Testing - Todo', () => {
  test.beforeAll(async () => {
    dataSource = await getDataSource();
    todoRepo = dataSource.getRepository(TodoEntity);
  });

  test.afterAll(async () => {
    await closeDataSource();
  });

  test('should connect to the database successfully', async () => {
    expect(dataSource.isInitialized).toBe(true);
  });

  test('should query all todos', async () => {
    const todos = await todoRepo.find();

    console.log(`Found ${todos.length} todos`);
    expect(Array.isArray(todos)).toBe(true);
  });

  test('should query todos with limit', async () => {
    const todos = await todoRepo.find({ take: 5 });

    console.log('First 5 todos:', JSON.stringify(todos, null, 2));
    expect(todos.length).toBeLessThanOrEqual(5);
  });

  test('should query a specific todo by ID', async () => {
    // First get any existing todo
    const [firstTodo] = await todoRepo.find({ take: 1 });

    if (!firstTodo) {
      console.log('No todos found in the database, skipping...');
      test.skip();
      return;
    }

    const todo = await todoRepo.findOneBy({ id: firstTodo.id });

    expect(todo).not.toBeNull();
    expect(todo!.id).toBe(firstTodo.id);
    expect(todo!.title).toBeDefined();
    expect(todo!.userId).toBeDefined();
    console.log('Queried todo:', JSON.stringify(todo, null, 2));
  });

  test('should query todos by status', async () => {
    const pendingTodos = await todoRepo.findBy({ status: 'pending' });

    console.log(`Found ${pendingTodos.length} pending todos`);
    expect(Array.isArray(pendingTodos)).toBe(true);

    for (const todo of pendingTodos) {
      expect(todo.status).toBe('pending');
    }
  });

  test('should query todos by priority', async () => {
    const highPriorityTodos = await todoRepo.findBy({ priority: 'high' });

    console.log(`Found ${highPriorityTodos.length} high-priority todos`);
    expect(Array.isArray(highPriorityTodos)).toBe(true);

    for (const todo of highPriorityTodos) {
      expect(todo.priority).toBe('high');
    }
  });

  test('should insert, verify, and delete a todo', async () => {
    // INSERT
    const newTodo = todoRepo.create({
      userId: 1,
      title: 'Test Todo from Playwright',
      description: 'This is a test todo created by Playwright database testing',
      status: 'pending',
      priority: 'low',
    });

    const savedTodo = await todoRepo.save(newTodo);
    console.log('Inserted todo:', JSON.stringify(savedTodo, null, 2));

    expect(savedTodo.id).toBeDefined();
    expect(savedTodo.title).toBe('Test Todo from Playwright');

    // VERIFY by querying back
    const foundTodo = await todoRepo.findOneBy({ id: savedTodo.id });
    expect(foundTodo).not.toBeNull();
    expect(foundTodo!.title).toBe('Test Todo from Playwright');
    expect(foundTodo!.description).toBe('This is a test todo created by Playwright database testing');
    expect(foundTodo!.status).toBe('pending');
    expect(foundTodo!.priority).toBe('low');

    // CLEANUP — delete the test record
    await todoRepo.delete({ id: savedTodo.id });

    const deletedTodo = await todoRepo.findOneBy({ id: savedTodo.id });
    expect(deletedTodo).toBeNull();
    console.log('Test todo cleaned up successfully');
  });

  test('should update a todo and verify changes', async () => {
    // INSERT a test record
    const newTodo = todoRepo.create({
      userId: 1,
      title: 'Todo to Update',
      status: 'pending',
      priority: 'medium',
    });
    const savedTodo = await todoRepo.save(newTodo);

    // UPDATE
    await todoRepo.update(savedTodo.id, {
      title: 'Updated Todo Title',
      status: 'in_progress',
      priority: 'high',
    });

    // VERIFY
    const updatedTodo = await todoRepo.findOneBy({ id: savedTodo.id });
    expect(updatedTodo).not.toBeNull();
    expect(updatedTodo!.title).toBe('Updated Todo Title');
    expect(updatedTodo!.status).toBe('in_progress');
    expect(updatedTodo!.priority).toBe('high');
    console.log('Updated todo:', JSON.stringify(updatedTodo, null, 2));

    // CLEANUP
    await todoRepo.delete({ id: savedTodo.id });
  });

  test('should count total todos', async () => {
    const count = await todoRepo.count();
    console.log(`Total todos in DB: ${count}`);
    expect(count).toBeGreaterThanOrEqual(0);
  });
});
