'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  badge: 'Membership Plans',
  mainTitle: 'Transform Your Body',
  mainTitleHighlight: 'Affordable Pricing',
  mainDescription:
    'Choose the perfect membership plan that fits your fitness goals and budget. No hidden fees, flexible options, and world-class facilities.',
  billingMonthly: 'Monthly',
  billingAnnual: 'Annual',
  billingAnnualBadge: 'Save 25%',

  plans: [
    {
      name: 'Basic',
      description: 'Perfect for fitness beginners starting their journey',
      price: '$29',
      period: '/month',
      badge: null,
      cta: 'Start Your Journey',
      ctaHref: '/signup',
      trial: null,
      popular: false,
      features: [
        'Access to gym floor',
        'Basic cardio equipment',
        'Locker room access',
        'Free fitness assessment',
        'Mobile app access',
      ],
    },
    {
      name: 'Premium',
      description: 'Most popular choice for serious fitness enthusiasts',
      price: '$59',
      period: '/month',
      badge: 'Most Popular',
      cta: 'Get Premium Access',
      ctaHref: '/signup',
      trial: '7-day free trial • Cancel anytime',
      popular: true,
      features: [
        'Everything in Basic',
        'Group fitness classes',
        'Personal training session',
        'Sauna & steam room',
        'Nutrition consultation',
        'Guest passes (2/month)',
        'Priority booking',
        'Towel service',
      ],
    },
    {
      name: 'Elite',
      description: 'Ultimate fitness experience with premium amenities',
      price: '$99',
      period: '/month',
      badge: 'Premium',
      cta: 'Go Elite',
      ctaHref: '/signup',
      trial: null,
      popular: false,
      features: [
        'Everything in Premium',
        'Unlimited personal training',
        'VIP locker room',
        'Massage therapy sessions',
        'Meal prep service',
        '24/7 gym access',
        'Private training area',
        'Concierge service',
      ],
    },
  ],

  bottomTitle: 'Corporate & Group Memberships',
  bottomDescription:
    'Looking for corporate wellness programs or group memberships? We offer customized fitness solutions for businesses and organizations of all sizes.',
  bottomCTA: 'Contact Our Team',
  bottomCTAHref: '/contact',
};

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  // Get plan count for responsive grid
  const planCount = config.plans.length;

  return (
    <section className="py-24 bg-background" data-editable="pricing">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            <span data-editable="badge">{config.badge}</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="mainTitle">{config.mainTitle}</span>
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              <span data-editable="mainTitleHighlight">{config.mainTitleHighlight}</span>
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            <span data-editable="mainDescription">{config.mainDescription}</span>
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all',
                billingCycle === 'monthly'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <span data-editable="billingMonthly">{config.billingMonthly}</span>
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2',
                billingCycle === 'annual'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <span data-editable="billingAnnual">{config.billingAnnual}</span>
              <Badge variant="secondary" className="text-xs">
                <span data-editable="billingAnnualBadge">{config.billingAnnualBadge}</span>
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards - Dynamic grid based on plan count */}
        <div
          className={cn(
            'grid gap-8 max-w-7xl mx-auto',
            planCount <= 2 && 'grid-cols-1 md:grid-cols-2 max-w-5xl',
            planCount === 3 && 'grid-cols-1 lg:grid-cols-3',
            planCount >= 4 && 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          )}
        >
          {config.plans.map((plan, index) => (
            <Card
              key={index}
              className={cn(
                'relative overflow-hidden transition-all duration-300 hover:shadow-lg',
                plan.popular
                  ? 'border-primary/50 shadow-lg shadow-primary/10 lg:scale-105'
                  : 'border-border/50 hover:border-primary/20'
              )}
            >
              {/* Popular Badge */}
              {plan.popular && plan.badge && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1 shadow-lg">
                    <Star className="size-3 mr-1 fill-current" />
                    <span>{plan.badge}</span>
                  </Badge>
                </div>
              )}

              {/* Background Gradient */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
              )}

              <CardHeader className={cn('relative text-center pb-8', plan.popular && 'pt-10')}>
                {plan.badge && !plan.popular && (
                  <Badge variant="outline" className="mb-4 mx-auto w-fit">
                    <span>{plan.badge}</span>
                  </Badge>
                )}

                <CardTitle className="text-2xl mb-2">
                  <span>{plan.name}</span>
                </CardTitle>
                <CardDescription className="text-base mb-6">
                  <span>{plan.description}</span>
                </CardDescription>

                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold">
                    <span>{plan.price}</span>
                  </span>
                  {plan.period && (
                    <span className="text-muted-foreground mb-1">
                      <span>{plan.period}</span>
                    </span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="size-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className={cn(
                    'w-full text-base py-6',
                    plan.popular && 'bg-primary hover:bg-primary/90'
                  )}
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={() => navigate(plan.ctaHref)}
                  data-editable-href={`plan${index + 1}CTAHref`}
                  data-href={plan.ctaHref}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  <span>{plan.cta}</span>
                </Button>

                {/* Trial text */}
                {plan.trial && (
                  <p className="text-center text-sm text-muted-foreground">
                    <span>{plan.trial}</span>
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">
            <span data-editable="bottomTitle">{config.bottomTitle}</span>
          </h3>
          <p className="text-muted-foreground mb-6">
            <span data-editable="bottomDescription">{config.bottomDescription}</span>
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate(config.bottomCTAHref)}
            data-editable-href="bottomCTAHref"
            data-href={config.bottomCTAHref}
          >
            <span data-editable="bottomCTA">{config.bottomCTA}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
