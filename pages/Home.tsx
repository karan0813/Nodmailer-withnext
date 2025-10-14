import { CheckCircle, Zap, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export function Home() {
  const features = [
    {
      icon: CheckCircle,
      title: "Expert Faculty",
      description:
        "Highly qualified teachers with proven track records in competitive exams.",
    },
    {
      icon: Zap,
      title: "Proven Results",
      description:
        "10 years of consistent results in NEET, JEE, and other competitive exams.",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      description:
        "Complete coverage of all subjects with regular assessments and doubt clearing.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative hero-bg py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-primary-foreground fade-in">
              <h1
                className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
                data-testid="text-hero-title"
              >
                Build Your Future with{" "}
                <span className="text-accent">THE PILLARS</span>
              </h1>
              <p
                className="text-xl mb-8 text-primary-foreground/90"
                data-testid="text-hero-description"
              >
                Premier coaching institute for Medical, Non-Medical, and
                Commerce streams. 10 years of educational excellence in shaping
                future leaders.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button
                    className="btn-primary px-8 py-3 hover:scale-105 transition-transform"
                    data-testid="button-enroll-now"
                  >
                    Enroll Now
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    variant="outline"
                    className="px-8 py-3 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 hover:scale-105 transition-transform"
                    data-testid="button-learn-more"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="fade-in">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80"
                alt="Students in modern classroom environment"
                className="rounded-xl shadow-2xl w-full h-auto"
                data-testid="img-hero-classroom"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
              data-testid="text-why-choose-title"
            >
              Why Choose THE PILLARS?
            </h2>
            <p
              className="text-xl text-muted-foreground max-w-3xl mx-auto"
              data-testid="text-why-choose-description"
            >
              We provide comprehensive coaching across multiple streams with
              expert faculty and proven methodologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className="card-hover"
                data-testid={`card-feature-${index}`}
              >
                <CardContent className="p-8 text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3
                    className="text-xl font-semibold mb-4 text-card-foreground"
                    data-testid={`text-feature-title-${index}`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-muted-foreground"
                    data-testid={`text-feature-description-${index}`}
                  >
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
