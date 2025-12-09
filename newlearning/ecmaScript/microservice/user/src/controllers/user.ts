import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../model/User.js';

// const loginUser = async (req: Request, res: Response) => {
//   try {
//     // Extract email and password from the request body
//     const { email, password } = req.body;

//     // Validate the input
//     if (!email || !password) {
//       return res.status(400).json({ message: 'Email and password are required' });
//     }

//     // Find the user by email
//     const user = await User.findOne({ email });

//     // Check if user exists
//     if (user) {
//       return res.status(404).json({ message: 'User already exists' });
//     }

//     // Check if the password matches
//     const isMatch = await user.comparePassword(password);
//     if (!isMatch) {
//       return res.status(401).json({ message: 'Invalid credentials' });
//     }

//     // Generate a JWT token
//     const token = user.generateAuthToken();

//     // Respond with the user data and token
//     res.status(200).json({ user, token });
//   } catch (error:any) {
//     console.error('Error logging in user:', error);
//     res.status(500).json({ message: error.message || 'Internal server error' });
//   }
// }
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, name, image } = req.body;
    let user = await User.findOne({ email });
    if (user) {
      return res.status(404).json({ message: 'User already exists' });
    }
    user = await User.create({ name, email, image });
    const token = jwt.sign({ user }, process.env.JWT_SECRET as string, {
      expiresIn: '30d',
    });
    res.status(200).json({ message: 'Login success', user, token });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Internal server error' });
  }
};
