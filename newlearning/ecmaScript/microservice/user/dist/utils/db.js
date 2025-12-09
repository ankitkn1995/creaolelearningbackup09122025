import mongoose from 'mongoose';
const connectToDatabase = async () => {
    try {
        const mongoUri = process.env.MONGO_URI;
        await mongoose.connect(mongoUri);
        console.log('MongoDB connected successfully');
    }
    catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error; // Re-throw the error to handle it in the calling function
    }
};
// Export the connectToDatabase function
export default connectToDatabase;
