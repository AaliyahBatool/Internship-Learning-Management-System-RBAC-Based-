import { Request, Response } from "express";
import { User } from "../users/user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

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
    },
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  if (user.role === "mentor" && user.isApproved !== true) {
    return res.status(403).json({ message: "Mentor not approved yet" });
  }

  const token = jwt.sign(
    {
      id: user._id.toString(),
      role: user.role,
    },
    process.env.JWT_SECRET as string,
    { expiresIn: "1d" }
  );

  res.status(200).json({ token, role: user.role });
};
