import { z } from "zod";

// User schema for authentication/storage
export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  email: z.string().email().optional(),
});

export const insertUserSchema = userSchema.omit({ id: true });
export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;

export const contactInquirySchema = z.object({
  name: z.string().min(1, "Name is required"),
  school: z.string().optional(),
  standard: z.enum(["8th", "9th", "10th", "11th", "12th", "Other"]).optional(),
  stream: z.enum(["Science", "Commerce", "Arts", "Foundation"]).optional(),
  course: z.string().optional(),
  contact: z.string().regex(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"),
  address: z.string().optional(),
});

export type ContactInquiry = z.infer<typeof contactInquirySchema>;

export const emailResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});

export type EmailResponse = z.infer<typeof emailResponseSchema>;
