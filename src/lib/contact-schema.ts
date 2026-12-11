import { z } from "zod";

export const contactTopics = ["Job role", "Internship", "Project", "Just saying hi"] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(80, "Name must be 80 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email is too long."),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(4000, "Message must be 4,000 characters or fewer."),
  topic: z.enum(contactTopics),
  _gotcha: z.string().max(0, "Please leave this field empty.").optional(),
});

export type ContactTopic = (typeof contactTopics)[number];
