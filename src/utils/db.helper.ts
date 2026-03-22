import { DataSource } from 'typeorm';
import { TodoEntity } from '../entities/todo.entity';
import dotenv from 'dotenv';
import path from 'path';

// Load .env from project root
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

let dataSource: DataSource | null = null;

/**
 * Get or create a TypeORM DataSource connection.
 * Reuses the same connection if already initialized.
 */
export async function getDataSource(): Promise<DataSource> {
  if (dataSource && dataSource.isInitialized) {
    return dataSource;
  }

  dataSource = new DataSource({
    type: 'mysql',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [TodoEntity],
    synchronize: false, // NEVER auto-sync on a shared/remote DB
    logging: false,
  });

  await dataSource.initialize();
  console.log('📦 Database connection established');
  return dataSource;
}

/**
 * Close the DataSource connection if it is initialized.
 */
export async function closeDataSource(): Promise<void> {
  if (dataSource && dataSource.isInitialized) {
    await dataSource.destroy();
    dataSource = null;
    console.log('📦 Database connection closed');
  }
}
