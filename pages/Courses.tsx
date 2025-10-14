import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Heart, Calculator, DollarSign } from "lucide-react";

export function Courses() {
  const courseStreams = [
    {
      title: "Foundation Courses",
      icon: BookOpen,
      description: "Building strong fundamentals for future success",
      color: "primary",
      courses: [
        {
          name: "8th/9th/10th CBSE",
          description: "Complete board preparation with conceptual clarity",
        },
        {
          name: "ICSE Foundation",
          description: "ICSE curriculum with focused approach",
        },
        {
          name: "Olympiad Preparation",
          description: "NSO, NCO, IMO, and other Olympiads",
        },
        { name: "NTSE", description: "National Talent Search Examination" },
        { name: "KVPY", description: "Kishore Vaigyanik Protsahan Yojana" },
        {
          name: "All Competitive Exams",
          description: "Comprehensive competitive exam preparation",
        },
      ],
    },
    {
      title: "Medical Stream",
      icon: Heart,
      description: "Specialized coaching for medical aspirants",
      color: "accent",
      courses: [
        {
          name: "Pre-Medical (NEET-UG)",
          description: "Complete NEET preparation with mock tests",
        },
        {
          name: "CBSE/ICSE Medical",
          description: "Board + competitive exam preparation",
        },
        {
          name: "State Boards",
          description: "State board medical stream preparation",
        },
        {
          name: "B.Sc Nursing",
          description: "Nursing entrance exam preparation",
        },
        {
          name: "CUET Medical",
          description: "Common University Entrance Test",
        },
        {
          name: "PUCET/B.Sc Agriculture",
          description: "Punjab University entrance tests",
        },
      ],
    },
    {
      title: "Non-Medical Stream",
      icon: Calculator,
      description: "Engineering and technical education pathway",
      color: "secondary",
      courses: [
        {
          name: "JEE Main + Advanced",
          description: "Complete IIT-JEE preparation program",
        },
        {
          name: "Mathematics",
          description: "Advanced mathematics for competitive exams",
        },
        { name: "NDA", description: "National Defence Academy preparation" },
        { name: "BITSAT", description: "BITS Pilani entrance examination" },
        { name: "CUET/PUCET", description: "University entrance tests" },
        {
          name: "IISER/VITSAT/NATA",
          description: "Specialized entrance examinations",
        },
      ],
    },
    {
      title: "Commerce Stream",
      icon: DollarSign,
      description: "Business and commerce education excellence",
      color: "primary",
      courses: [
        {
          name: "11th/12th Commerce",
          description: "Complete commerce board preparation",
        },
        {
          name: "CA Foundation",
          description: "Chartered Accountancy foundation course",
        },
        {
          name: "BBA Entrance",
          description: "Bachelor of Business Administration",
        },
        {
          name: "Economics",
          description: "Advanced economics for competitive exams",
        },
        {
          name: "Business Studies",
          description: "Comprehensive business studies program",
        },
        { name: "Accountancy", description: "Advanced accountancy concepts" },
      ],
    },
  ];

  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1
            className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
            data-testid="text-courses-title"
          >
            Our Courses
          </h1>
          <p
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            data-testid="text-courses-description"
          >
            Comprehensive coaching programs designed to excel in competitive
            exams and board examinations.
          </p>
        </div>

        <div className="space-y-12">
          {courseStreams.map((stream, streamIndex) => (
            <Card
              key={stream.title}
              className="shadow-lg"
              data-testid={`card-stream-${streamIndex}`}
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className={`bg-${stream.color}/10 p-2 rounded-lg mr-4`}>
                    <stream.icon className={`h-6 w-6 text-${stream.color}`} />
                  </div>
                  <div>
                    <h2
                      className="text-2xl font-bold text-card-foreground"
                      data-testid={`text-stream-title-${streamIndex}`}
                    >
                      {stream.title}
                    </h2>
                    <p
                      className="text-muted-foreground"
                      data-testid={`text-stream-description-${streamIndex}`}
                    >
                      {stream.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {stream.courses.map((course, courseIndex) => (
                    <div
                      key={course.name}
                      className="bg-muted p-6 rounded-lg hover:shadow-md transition-shadow"
                      data-testid={`card-course-${streamIndex}-${courseIndex}`}
                    >
                      <h3
                        className="font-semibold mb-2 text-foreground"
                        data-testid={`text-course-name-${streamIndex}-${courseIndex}`}
                      >
                        {course.name}
                      </h3>
                      <p
                        className="text-sm text-muted-foreground"
                        data-testid={`text-course-description-${streamIndex}-${courseIndex}`}
                      >
                        {course.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
