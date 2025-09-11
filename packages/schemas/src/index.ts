import { z } from 'zod';

export const Job = z.object({
  id: z.string(),
  title: z.string(),
  company: z.string(),
  description: z.string().optional(),
  url: z.string().url().optional()
});
export type Job = z.infer<typeof Job>;

export const Profile = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email()
});
export type Profile = z.infer<typeof Profile>;

export const TailoredResume = z.object({
  profile: Profile,
  job: Job,
  changes: z.array(
    z.object({
      field: z.string(),
      before: z.string().optional(),
      after: z.string().optional()
    })
  )
});
export type TailoredResume = z.infer<typeof TailoredResume>;

export const CoverLetter = z.object({
  jobId: z.string(),
  content: z.string()
});
export type CoverLetter = z.infer<typeof CoverLetter>;
