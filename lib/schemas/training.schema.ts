import { z } from "zod";

export const createTrainingSchema = z.object({
  title: z.string().min(1, "Title is required"),
  price: z.number("Price is required").int().nonnegative("Price must be non-negative"),
  startDate: z.string().datetime("Invalid startDate format, use ISO 8601"),
  eventDuration: z.number("Event duration is required").int().positive("Event duration must be positive"),
  location: z.string().min(3, "Location is required"),
  regisStartDate: z.string().datetime("Invalid regisStartDate format, use ISO 8601"),
  regisDuration: z.number("Registration duration is required").int().positive("Registration duration must be positive"),
});

export const trainingIdSchema = z.object({
  id: z.string().uuid("Invalid training ID format"),
});

export type CreateTrainingInput = z.infer<typeof createTrainingSchema>;