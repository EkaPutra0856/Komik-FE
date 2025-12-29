"use client"

import { Check, Zap, Crown, Gift, CreditCard, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface SubscriptionPageProps {
  onNavigate?: (page: string) => void
}

export function SubscriptionPage({ onNavigate }: SubscriptionPageProps) {
  const plans = [
    {
      name: "Free",
      price: "0",
      billing: "Forever",
      icon: Gift,
      description: "Perfect for casual readers",
      features: [
        { text: "Access to free comics", included: true },
        { text: "Limited chapters daily", included: true },
        { text: "Standard quality (720p)", included: true },
        { text: "Ads included", included: false },
        { text: "Offline reading", included: false },
        { text: "Early access to new chapters", included: false },
      ],
      cta: "Current Plan",
      highlighted: false,
    },
    {
      name: "Premium",
      price: "9.99",
      billing: "per month",
      icon: Crown,
      description: "Best for manga enthusiasts",
      features: [
        { text: "Access to all comics", included: true },
        { text: "Unlimited chapters", included: true },
        { text: "HD quality (1080p)", included: true },
        { text: "No ads", included: true },
        { text: "Offline reading", included: true },
        { text: "Early access to new chapters", included: false },
      ],
      cta: "Choose Plan",
      highlighted: true,
    },
    {
      name: "Annual",
      price: "89.99",
      billing: "per year",
      icon: Zap,
      description: "Save 25% with annual plan",
      features: [
        { text: "Access to all comics", included: true },
        { text: "Unlimited chapters", included: true },
        { text: "Full HD quality (1440p)", included: true },
        { text: "No ads", included: true },
        { text: "Offline reading (all comics)", included: true },
        { text: "Early access to new chapters", included: true },
      ],
      cta: "Choose Plan",
      highlighted: false,
    },
  ]

  const paymentMethods = [
    { icon: CreditCard, label: "Credit Card", logos: ["Visa", "Mastercard", "Amex"] },
    { icon: Wallet, label: "Apple Pay / Google Pay", logos: [] },
  ]

  return (
    <main className="md:ml-64 md:pt-0 pt-16 pb-24 md:pb-8">
      <div className="p-6 md:p-12 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Choose Your Plan</h1>
          <p className="text-xl text-muted-foreground">
            Unlock unlimited access to thousands of manga and comics from around the world
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <Card
                key={plan.name}
                className={`relative flex flex-col transition-all duration-300 hover:shadow-xl ${
                  plan.highlighted
                    ? "md:scale-105 bg-linear-to-br from-primary/10 to-accent/10 border-primary"
                    : "bg-card"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-8 flex-1 flex flex-col">
                  {/* Plan Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="text-primary" size={28} />
                    <h3 className="text-2xl font-bold text-foreground">{plan.name}</h3>
                  </div>

                  <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                      <span className="text-muted-foreground">{plan.billing}</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button
                    className={`w-full mb-8 font-semibold py-6 transition-all ${
                      plan.highlighted
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-secondary text-foreground hover:bg-secondary/80 border border-border"
                    }`}
                  >
                    {plan.cta}
                  </Button>

                  {/* Features List */}
                  <div className="space-y-3 flex-1">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        {feature.included ? (
                          <Check className="text-primary shrink-0 mt-0.5" size={20} />
                        ) : (
                          <div className="w-5 h-5 rounded border border-border shrink-0 mt-0.5"></div>
                        )}
                        <span
                          className={`text-sm ${
                            feature.included ? "text-foreground font-medium" : "text-muted-foreground line-through"
                          }`}
                        >
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Comparison and Payment Methods Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Feature Comparison */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Why Choose Premium?</h2>
            <div className="space-y-4">
              {[
                { title: "No Ads", description: "Enjoy uninterrupted reading without advertisements" },
                { title: "Offline Access", description: "Download and read anywhere, even without internet" },
                { title: "Early Chapters", description: "Get access to new chapters 7 days early" },
                { title: "HD Quality", description: "Read comics in stunning high-definition quality" },
              ].map((item) => (
                <Card key={item.title} className="bg-card p-4">
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Payment Methods</h2>
            <div className="space-y-4">
              {paymentMethods.map((method) => {
                const MethodIcon = method.icon
                return (
                  <Card key={method.label} className="bg-card p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="flex items-center gap-4">
                      <MethodIcon className="text-primary shrink-0" size={28} />
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{method.label}</h3>
                        {method.logos.length > 0 && (
                          <p className="text-xs text-muted-foreground">{method.logos.join(" • ")}</p>
                        )}
                      </div>
                      <Check className="text-primary" size={20} />
                    </div>
                  </Card>
                )
              })}
            </div>

            {/* FAQ Section */}
            <div className="mt-8">
              <h3 className="font-semibold text-foreground mb-3">Have Questions?</h3>
              <div className="space-y-2 text-sm">
                <p className="text-muted-foreground">
                  All subscriptions auto-renew. You can cancel anytime from your account settings.
                </p>
                <p className="text-muted-foreground">We offer a 7-day free trial for Premium and Annual plans.</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 pt-12 border-t border-border">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              {
                q: "Can I cancel my subscription anytime?",
                a: "Yes, you can cancel your subscription at any time from your account settings.",
              },
              {
                q: "Is there a free trial?",
                a: "Yes, we offer a 7-day free trial for both Premium and Annual plans.",
              },
              {
                q: "What happens after the trial ends?",
                a: "Your subscription will automatically renew at the selected plan's price.",
              },
              {
                q: "Can I upgrade or downgrade?",
                a: "Yes, you can change your plan at any time. Changes take effect immediately.",
              },
            ].map((faq, i) => (
              <Card key={i} className="bg-card p-4">
                <h4 className="font-semibold text-foreground mb-2">{faq.q}</h4>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
