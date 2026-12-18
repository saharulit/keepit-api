import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
    const uri = process.env.MONGODB_URI;
    const user = process.env.MONGODB_USER;
    const pass = process.env.MONGODB_PASS;
    const dbName = process.env.MONGODB_DB_NAME;

    if (!uri) {
        throw new Error('MONGODB_URI environment variable is not set');
    }

    await mongoose.connect(uri, {
        ...(user && { user }),
        ...(pass && { pass }),
        ...(dbName && { dbName }),
    });
    console.log(`Connected to MongoDB (db: ${mongoose.connection.name})`);
};
