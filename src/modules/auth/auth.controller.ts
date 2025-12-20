import { Request, Response } from "express";
import { User } from "../users/user.model";
import bcrypt from "bcrypt";

export const registerStudent = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(400).json({ message: "Email already exists " });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const student = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "student",
  });

  res.status(201).json({
    user: {
      id: student._id,
      name: student.name,
      email: student.email,
      role: student.role,
    }
  });
};
