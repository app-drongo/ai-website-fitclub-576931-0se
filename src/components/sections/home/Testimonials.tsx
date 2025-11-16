'use client';

import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  badge: 'Member Success Stories',
  title: 'Transforming Lives Every Day',
  description:
    "Real stories from real members who've achieved incredible results with our fitness programs and personal training.",
  testimonials: [
    {
      name: 'Marcus Thompson',
      role: 'Fitness Enthusiast',
      company: 'PowerFit Gym',
      avatar: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Lost 30 pounds in 4 months! The trainers here are incredible and the community support keeps me motivated every single day.',
    },
    {
      name: 'Sarah Mitchell',
      role: 'Working Professional',
      company: 'PowerFit Gym',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Finally found a gym that fits my busy schedule. The 24/7 access and flexible training programs changed my life completely.',
    },
    {
      name: 'Jake Rodriguez',
      role: 'Former Athlete',
      company: 'PowerFit Gym',
      avatar: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        "After my sports injury, I thought I'd never get back in shape. The rehabilitation programs here got me stronger than ever.",
    },
    {
      name: 'Amanda Chen',
      role: 'New Mom',
      company: 'PowerFit Gym',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'The postnatal fitness classes helped me regain my confidence and strength. The childcare service is a game-changer!',
    },
    {
      name: 'Robert Johnson',
      role: 'Senior Member',
      company: 'PowerFit Gym',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        "At 55, I'm in the best shape of my life. The senior-friendly programs and supportive staff make all the difference.",
    },
    {
      name: 'Lisa Park',
      role: 'Fitness Beginner',
      company: 'PowerFit Gym',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Never stepped foot in a gym before joining here. The beginner-friendly approach and patient trainers made it so welcoming.',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <Star className="size-4 fill-primary" />
            <span data-editable="badge">{config.badge}</span>
          </div>

          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            data-editable="title"
          >
            {config.title}
          </h2>

          <p className="mt-4 text-lg text-muted-foreground" data-editable="description">
            {config.description}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {config.testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md"
            >
              <Quote className="absolute right-6 top-6 size-8 text-primary/10" />

              <div className="relative">
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-primary text-primary" />
                  ))}
                </div>

                <blockquote
                  className="text-base leading-relaxed text-foreground"
                  data-editable={`testimonials[${idx}].quote`}
                >
                  &quot;{testimonial.quote}&quot;
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  <div className="relative size-12 overflow-hidden rounded-full border-2 border-primary/10">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                  </div>
                  <div>
                    <p
                      className="font-semibold text-foreground"
                      data-editable={`testimonials[${idx}].name`}
                    >
                      {testimonial.name}
                    </p>
                    <p
                      className="text-sm text-muted-foreground"
                      data-editable={`testimonials[${idx}].role`}
                    >
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
