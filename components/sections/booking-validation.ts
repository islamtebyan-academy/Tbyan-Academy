import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { validPhone, internationalPhone, findCountryByValue, DEFAULT_COUNTRY } from '@/lib/countries';
import { preferredTimes } from '@/lib/portal';

const formSchema = z.object({
  program: z.enum(['quran', 'arabic', 'islamic']),
  frequency: z.enum(['1x', '2x', '3x']),
  duration: z.enum(['30min', '45min', '60min']),
  preferredTime: z.enum(preferredTimes),
  timezone: z.string().min(1, 'Timezone is required'),
  genderPreference: z.enum(['any', 'male', 'female']),
  studentName: z.string().min(2, 'Name must be at least 2 characters'),
  studentEmail: z.string().email('Please enter a valid email address'),
  studentAge: z.enum(['child', 'teen', 'adult']),
  studentGoals: z.string().min(10, 'Please write a brief summary (min 10 characters)'),
  whatsapp: z.string().min(5, 'WhatsApp number is required'),
  country: z.string().min(1, 'Country is required'),
}).refine(data => validPhone(internationalPhone(data.whatsapp, findCountryByValue(data.country) || DEFAULT_COUNTRY)), {
  path: ['whatsapp'], message: 'Invalid WhatsApp number',
});

export type FormData = z.infer<typeof formSchema>;

export const bookingResolver = zodResolver(formSchema);
