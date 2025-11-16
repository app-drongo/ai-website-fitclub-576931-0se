'use client';

import { Sparkles, Zap, Shield, Rocket, Globe, HeadphonesIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const DEFAULT_SERVICES = {
  badge: 'Our Services',
  title: 'Transform Your Fitness Journey',
  description:
    'Comprehensive fitness solutions designed to help you achieve your goals and build lasting healthy habits.',
  services: [
    {
      icon: 'Zap',
      title: 'High-Intensity Training',
      description:
        'Experience explosive workouts designed to maximize results. Our HIIT programs boost metabolism and build strength efficiently.',
    },
    {
      icon: 'Shield',
      title: 'Injury Prevention & Recovery',
      description:
        'Stay safe with our certified trainers and recovery protocols. Proper form guidance and rehabilitation support keep you training.',
    },
    {
      icon: 'Rocket',
      title: 'Quick Start Programs',
      description:
        'Begin your fitness journey immediately with our beginner-friendly programs. Get results from day one with structured guidance.',
    },
    {
      icon: 'Globe',
      title: '24/7 Gym Access',
      description:
        'Train on your schedule with round-the-clock facility access. Multiple locations ensure you never miss a workout.',
    },
    {
      icon: 'HeadphonesIcon',
      title: 'Personal Training Support',
      description:
        'Get expert guidance from certified personal trainers. One-on-one coaching and group classes available daily.',
    },
    {
      icon: 'Sparkles',
      title: 'Smart Fitness Tracking',
      description:
        'Monitor your progress with advanced fitness technology. Track workouts, nutrition, and goals with our integrated app.',
    },
  ],
} as const;

type ServicesProps = Partial<typeof DEFAULT_SERVICES>;

const iconMap = {
  Sparkles,
  Zap,
  Shield,
  Rocket,
  Globe,
  HeadphonesIcon,
};

export default function Services(props: ServicesProps) {
  const config = { ...DEFAULT_SERVICES, ...props };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="size-4" />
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
          {config.services.map((service, idx) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];

            return (
              <Card key={idx} className="group relative transition-all hover:shadow-md">
                <CardHeader>
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" />
                  </div>
                  <CardTitle className="text-xl" data-editable={`services[${idx}].title`}>
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription
                    className="text-base leading-relaxed"
                    data-editable={`services[${idx}].description`}
                  >
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
