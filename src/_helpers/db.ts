// src/_helpers/db.ts
import config from '../../config.json';
import { Sequelize } from 'sequelize';

export interface Database {
    User: any;
}

export const db: Database = {} as Database;

export async function initialize(): Promise<void> {
    const sequelize = new Sequelize({
        dialect: 'sqlite',
        storage: './database.sqlite',
        logging: false
    });

    const { default: userModel } = await import('../users/user.model');

    db.User = userModel(sequelize);

    await sequelize.sync({ alter: true });

    console.log('Database initialized and models synced');
}