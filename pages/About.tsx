import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function About() {
  const facultyProfiles = [
    {
      name: "Sejal hh",
      role: "Biology Faculty",
      introduction: "Hi, I'm Sejal, your Biology Faculty.",
      qualifications: [
        "🎓 Master's in Biotechnology from Punjab University",
        "🎓 Bachelor's in Life Sciences from Delhi University",
        "🏆 Rank 3 in PUCET",
        "🏅 CSIR NET Life Sciences and GATE XL Qualified",
      ],
      avatar: "/image_1758300056402.png",
    },
    {
      name: "Dolar",
      role: "Chemistry Faculty",
      introduction: "Hi, I am Dolar, your guide for Chemistry.",
      qualifications: [
        "🎓 Master's in Chemistry (Honors) from Panjab University",
        "🎓 Bachelor's in Life Sciences from Delhi University",
        "🏅 GATE Qualified",
        "🏆 AIR 11 in GAT-B",
        "🏆 AIR 12 in PUCET Chemistry",
      ],
      avatar: "/image_1758300068483.png",
    },

    {
      name: "Narinder Kumar",
      role: "Physics Faculty",
      introduction: "Hi, I am Narinder, your guide for Physics.",
      qualifications: [
        "🎓 Master's in Physics",
        "🎓Teaching Physics for 6 years",
      ],
      avatar: "/image_1758300082194.png",
    },

    {
      name: "Ajay Kumar",
      role: "Maths Faculty",
      introduction: "Hi, I am Ajay, your guide for Maths.",
      qualifications: ["🎓 Master's in Maths", "🎓Teaching Maths for 25 years"],
      avatar: "/image_1758300095199.png",
    },

    {
      name: "Priti",
      role: "Counsellor, guide , motivator",
      introduction: "Hi, I am Priti, ",
      qualifications: ["🎓Btech in IT", "🎓been Counsellor for  12 years "],
      avatar: "/image_1758300056402.png",
    },
  ];

  return (
    <div className="py-16 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1
            className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
            data-testid="text-about-title"
          >
            About THE PILLARS
          </h1>
          <p
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            data-testid="text-about-subtitle"
          >
            Inspiring curiosity, nurturing talent, and shaping futures for over
            a decade.
          </p>
        </div>

        {/* Main About Content */}
        <Card className="mb-12" data-testid="card-about-content">
          <CardContent className="p-8">
            <div className="prose prose-lg max-w-none text-card-foreground">
              <p
                className="text-lg leading-relaxed mb-6"
                data-testid="text-about-paragraph-1"
              >
                At THE PILLARS, we believe education is more than just
                learning—it's about inspiring curiosity, nurturing talent, and
                shaping futures. For 10 years, we have been committed to
                providing students with an enriching academic experience in a
                supportive environment where every learner can thrive.
              </p>
              <p
                className="text-lg leading-relaxed mb-6"
                data-testid="text-about-paragraph-2"
              >
                Our institution offers a blend of academic excellence, modern
                teaching methodologies, and holistic development, ensuring that
                students are prepared not only for their careers but also for
                life. With a dedicated team of educators, innovative programs,
                and a focus on values, we strive to empower our students to
                become confident, responsible, and future-ready leaders.
              </p>
              <p
                className="text-lg leading-relaxed"
                data-testid="text-about-paragraph-3"
              >
                Whether you are a parent seeking the right place for your
                child's growth, a student eager to explore opportunities, or a
                partner in education, we welcome you to be part of our vibrant
                learning community.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Faculty Profiles */}
        <div className="mb-12">
          <h2
            className="text-2xl md:text-3xl font-bold text-center mb-12 text-foreground"
            data-testid="text-faculty-title"
          >
            Meet Our Expert Faculty
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facultyProfiles.map((faculty, index) => (
              <Card
                key={faculty.name}
                className="card-hover"
                data-testid={`card-faculty-${index}`}
              >
                <CardContent className="p-8">
                  <div className="flex flex-col items-center text-center">
                    <img
                      src={faculty.avatar}
                      alt={`${faculty.name} - ${faculty.role}`}
                      className="w-24 h-24 rounded-full mb-6 border-4 border-primary/20 object-cover"
                      data-testid={`img-faculty-${index}`}
                    />
                    <h3
                      className="text-xl font-bold mb-2 text-card-foreground"
                      data-testid={`text-faculty-name-${index}`}
                    >
                      {faculty.name}
                    </h3>
                    <Badge
                      variant="secondary"
                      className="mb-4"
                      data-testid={`badge-faculty-role-${index}`}
                    >
                      {faculty.role}
                    </Badge>
                    <p
                      className="text-muted-foreground mb-6"
                      data-testid={`text-faculty-intro-${index}`}
                    >
                      {faculty.introduction}
                    </p>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      {faculty.qualifications.map((qualification, qIndex) => (
                        <p
                          key={qIndex}
                          data-testid={`text-faculty-qualification-${index}-${qIndex}`}
                        >
                          {qualification}
                        </p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card data-testid="card-vision">
            <CardContent className="p-8">
              <h3
                className="text-xl font-bold mb-4 text-card-foreground"
                data-testid="text-vision-title"
              >
                Our Vision
              </h3>
              <p
                className="text-muted-foreground"
                data-testid="text-vision-content"
              >
                To become the most trusted educational partner, empowering
                students to achieve their academic dreams and build successful
                careers in their chosen fields.
              </p>
            </CardContent>
          </Card>

          <Card data-testid="card-mission">
            <CardContent className="p-8">
              <h3
                className="text-xl font-bold mb-4 text-card-foreground"
                data-testid="text-mission-title"
              >
                Our Mission
              </h3>
              <p
                className="text-muted-foreground"
                data-testid="text-mission-content"
              >
                To provide quality education through innovative teaching
                methods, personalized attention, and comprehensive support that
                ensures every student reaches their full potential.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
