import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Users, 
  Target, 
  Zap, 
  Award, 
  Globe, 
  TrendingUp,
  Shield,
  Clock,
  ArrowRight
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 md:py-32 lg:py-40">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="container mx-auto text-center">
          <div className="mx-auto max-w-4xl">
            <Badge variant="outline" className="mb-6">
              About Keywordeep
            </Badge>
            
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6">
              SEO intelligence for <br />
              <span className="text-primary">data-driven teams</span>
            </h1>
            
            <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl max-w-3xl mx-auto">
              We're building the future of SEO with AI-powered insights, comprehensive keyword research, 
              and intelligent automation that helps teams make data-driven decisions and achieve measurable results.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button size="lg" asChild>
                <Link href="/register">
                  Start your journey
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">
                  Get in touch
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                At Keywordeep, we believe that every business deserves access to enterprise-level SEO intelligence. 
                Our mission is to democratize SEO data and make it actionable for teams of all sizes.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                We're passionate about helping digital marketers, content creators, and business owners 
                unlock their website's potential through data-driven SEO strategies and AI-powered insights.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4">
                  <div className="text-3xl font-bold text-primary mb-2">10K+</div>
                  <div className="text-sm text-muted-foreground">Active Users</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-3xl font-bold text-primary mb-2">50M+</div>
                  <div className="text-sm text-muted-foreground">Keywords Analyzed</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg" 
                alt="Team collaboration" 
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at Keywordeep
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ValueCard
              icon={<Target className="h-6 w-6 text-primary" />}
              title="Data-Driven Decisions"
              description="We believe in the power of accurate data to drive meaningful SEO strategies and measurable business outcomes."
            />
            <ValueCard
              icon={<Users className="h-6 w-6 text-primary" />}
              title="Team Collaboration"
              description="SEO success requires teamwork. We build tools that bring teams together and streamline collaboration."
            />
            <ValueCard
              icon={<Zap className="h-6 w-6 text-primary" />}
              title="Innovation First"
              description="We're constantly pushing the boundaries of what's possible with AI and machine learning in SEO."
            />
            <ValueCard
              icon={<Shield className="h-6 w-6 text-primary" />}
              title="Privacy & Security"
              description="Your data is sacred. We implement enterprise-grade security to protect your SEO intelligence."
            />
            <ValueCard
              icon={<Clock className="h-6 w-6 text-primary" />}
              title="Efficiency Focused"
              description="We automate the tedious parts of SEO so you can focus on strategy and creative problem-solving."
            />
            <ValueCard
              icon={<Globe className="h-6 w-6 text-primary" />}
              title="Global Perspective"
              description="SEO is global. Our tools work across markets, languages, and search engines worldwide."
            />
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Our Story
              </h2>
              <p className="text-lg text-muted-foreground">
                How Keywordeep came to be
              </p>
            </div>

            <div className="prose prose-lg dark:prose-invert mx-auto">
              <p>
                Keywordeep was born from frustration. As digital marketers and SEO professionals, 
                we were tired of juggling multiple expensive tools, dealing with inaccurate data, 
                and spending hours on manual analysis that could be automated.
              </p>
              
              <p>
                In 2024, we set out to build the SEO platform we wished existed – one that combines 
                the power of AI with comprehensive data sources, intuitive design, and collaborative 
                features that actually help teams work better together.
              </p>
              
              <p>
                Today, Keywordeep serves thousands of marketers, agencies, and businesses worldwide, 
                helping them make smarter SEO decisions and achieve better results. But we're just 
                getting started.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Meet the Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The passionate individuals building the future of SEO intelligence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TeamMember
              name="Sarah Chen"
              role="CEO & Co-founder"
              image="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg"
              description="Former Head of SEO at a Fortune 500 company with 10+ years of experience in digital marketing."
            />
            <TeamMember
              name="Marcus Rodriguez"
              role="CTO & Co-founder"
              image="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"
              description="AI/ML engineer with expertise in natural language processing and search algorithm analysis."
            />
            <TeamMember
              name="Emily Watson"
              role="Head of Product"
              image="https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg"
              description="Product strategist focused on creating intuitive experiences for SEO professionals."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Ready to transform your SEO strategy?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of teams who trust Keywordeep for their SEO intelligence needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/register">
                Start free trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link href="/contact">
                Contact sales
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ValueCard({ icon, title, description }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
}) {
  return (
    <Card className="transition-all duration-200 hover:shadow-md">
      <CardHeader>
        <div className="mb-2 bg-primary/10 p-3 rounded-full w-fit">
          {icon}
        </div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardContent>
    </Card>
  );
}

function TeamMember({ name, role, image, description }: {
  name: string;
  role: string;
  image: string;
  description: string;
}) {
  return (
    <Card className="text-center">
      <CardContent className="pt-6">
        <img
          src={image}
          alt={name}
          className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
        />
        <h3 className="text-lg font-semibold mb-1">{name}</h3>
        <p className="text-primary font-medium mb-3">{role}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}