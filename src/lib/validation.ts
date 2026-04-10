import { z } from "zod";

export const dataset1Schema = z.object({
  temperature: z.number().min(-20).max(150),
  pressure: z.number().min(0).max(500),
  vibration: z.number().min(0).max(100),
  humidity: z.number().min(0).max(100),
  equipment_type: z.enum(["Pump", "Turbine"]),
  location: z.enum(["Chicago", "Houston", "New York", "San Francisco"]),
});

export const dataset2Schema = z.object({
  temperature: z.number(),
  air_temperature: z.number(),
  rotational_speed: z.number().min(0).max(3000),
  torque: z.number().min(0).max(100),
  tool_wear: z.number().min(0).max(500),
  equipment_type: z.enum(["L", "M"]),
});

export type Dataset1Schema = z.infer<typeof dataset1Schema>;
export type Dataset2Schema = z.infer<typeof dataset2Schema>;
