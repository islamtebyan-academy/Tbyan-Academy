type Translated<T = string> = Record<string, T>;
type Publication = {
  id: string;
  title: Translated;
  image_url: string | null;
  slug: string;
  status: string;
};

type PlanItem = { title: string; desc: string };

export type CourseEntry = Publication & {
  duration: Translated;
  instructor: Translated;
  full_description: Translated;
  short_description: Translated;
  registration_link: string;
  zoom_link: string;
  outcomes: Translated<PlanItem[]>;
  study_plan: Translated<PlanItem[]>;
  what_you_learn: Translated<string[]>;
};

export type ArticleEntry = Publication & {
  date: string;
  read_time: number;
  category_key: string;
  booking_topic: string;
  excerpt: Translated;
  cta_message: Translated;
  content: Translated<{
    intro: string;
    conclusion: string;
    sections: { subtitle: string; body: string; quote?: string }[];
    references: string[];
  }>;
};
