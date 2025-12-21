import { Response } from 'express';
import { User } from '../users/user.model';

export const approveMentor = async (req: any, res: Response) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const { mentorId } = req.params;

  const mentor = await User.findById(mentorId);
  if (!mentor || mentor.role !== 'mentor') {
    return res.status(404).json({ message: 'Mentor not found' });
  }

  if (!mentor.isApproved) {
    mentor.isApproved = true;
    await mentor.save();
  }

  return res.status(200).json({ message: 'Mentor approved' });
};

export const listUsers = async (req: any, res: Response) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const users = await User.find({}).select(
    'name email role isApproved'
  );

  return res.status(200).json(users);
};