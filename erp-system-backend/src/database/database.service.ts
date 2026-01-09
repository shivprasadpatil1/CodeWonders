import { Injectable, OnModuleDestroy, OnApplicationShutdown } from '@nestjs/common';
import { Pool } from 'pg';
@Injectable()
export class DatabaseService implements OnModuleDestroy, OnApplicationShutdown {
    private pool: Pool;
    constructor() {
        // Initialize the connection pool to the default "postgres" database
        this.pool = new Pool({
            user: process.env.DB_USER || 'postgres',
            host: process.env.DB_HOST || 'localhost',
            database: 'postgres', // Default PostgreSQL database
            password: process.env.DB_PASSWORD || 'sanvik',
            port: Number(process.env.DB_PORT) || 5432,
        });
    }
    async createDatabase(dbName: string): Promise<void> {
        try {
            const result = await this.pool.query(
                `SELECT 1 FROM pg_database WHERE datname = $1`,
                [dbName]
            );
            if (result.rowCount === 0) {
                console.log(`Database "${dbName}" does not exist. Creating it...`);
                await this.pool.query(`CREATE DATABASE ${dbName}`);
                console.log(`Database "${dbName}" created successfully.`);
            } else {
                console.log(`Database "${dbName}" already exists.`);
            }
            // Reinitialize the connection pool to use the target database
            await this.pool.end();
            this.pool = new Pool({
                user: process.env.DB_USER || 'postgres',
                host: process.env.DB_HOST || 'localhost',
                database: dbName,
                password: process.env.DB_PASSWORD || 'sanvik',
                port: Number(process.env.DB_PORT) || 5432,
            });
            console.log(`Connected to the database "${dbName}".`);
        } catch (error) {
            console.error('Error during database creation or connection:', error.message);
            throw error;
        }
    }
    async closeConnection(): Promise<void> {
        await this.pool.end();
        console.log('Database connection pool closed.');
    }
    async onModuleDestroy(): Promise<void> {
        await this.closeConnection();
    }
    async onApplicationShutdown(): Promise<void> {
        await this.closeConnection();
    }
}

// import { Injectable, OnModuleDestroy, OnApplicationShutdown } from '@nestjs/common';
// import { createPool, Pool } from 'mysql2/promise';

// @Injectable()
// export class DatabaseService implements OnModuleDestroy, OnApplicationShutdown {
//   private pool: Pool;

//   constructor() {
//     this.pool = createPool({
//       host: 'localhost', // Your MySQL host
//       user: 'root', // Your MySQL username
//       password: '@saniya17041102', // Your MySQL password
//       connectionLimit: 10, // Limit the number of connections in the pool
//     });

//     this.createDatabaseIfNotExists();
//   }

//   async createDatabaseIfNotExists() {
//     const dbName = 'codewonders_erp_system';

//     try {
//       const connection = await this.pool.getConnection();
//       await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
//       console.log(`Database "${dbName}" is ready.`);
//       connection.release(); // Release the connection back to the pool

//       // Update pool to use the new database
//       this.pool = createPool({
//         host: 'localhost',
//         user: 'root',
//         password: '@saniya17041102',
//         database: dbName,
//         connectionLimit: 10,
//       });

//       console.log(`Connected to the database "${dbName}".`);
//     } catch (error) {
//       console.error('Error creating or connecting to the database:', error);
//     }
//   }

//   async closeConnection() {
//     await this.pool.end();
//     console.log('Database connection pool closed.');
//   }

//   async onModuleDestroy() {
//     await this.closeConnection();
//   }

//   async onApplicationShutdown() {
//     await this.closeConnection();
//   }
// }
