import mongoose from 'mongoose';
export interface IUser {
  name: string;
  email: string;
  phone: string;
  password: string;
  image: string;
  instagram: string;
  facebook: string;
  twitter: string;
  linkedin: string;
  github: string;
  website: string;
  bio: string;
}
const userSchema = new mongoose.Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, default: '' },
    password: { type: String, required: true },
    image: { type: String, default: '' },
    instagram: { type: String, default: '' },
    facebook: { type: String, default: '' },
    twitter: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    github: { type: String, default: '' },
    website: { type: String, default: '' },
    bio: { type: String, default: '' },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model<IUser>('User', userSchema);

export default User;
