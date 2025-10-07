import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Twitter, Instagram, Users, Target, Lightbulb } from "lucide-react"

const teamMembers = [
  {
    name: "Shreya Sahu",
    role: "Backend Development",
    image: "/profile1.jpg",
    description: "Specializes in server-side architecture, database design, and API development.",
    socials: {
      linkedin: "https://linkedin.com/in/shreya-sahu",
      github: "https://github.com/shreya-sahu",
      instagram: "https://instagram.com/shreya.sahu",
    },
  },
  {
    name: "Sarthak Mahapatra",
    role: "AI & ML (KrishiMitra Bot, Crop Disease Detection)",
    image: "/profile2.jpg",
    description: "Expert in machine learning algorithms, natural language processing, and computer vision.",
    socials: {
      linkedin: "https://linkedin.com/in/sarthak-mahapatra",
      github: "https://github.com/sarthak-mahapatra",
      twitter: "https://twitter.com/sarthak_m",
    },
  },
  {
    name: "Adyasha Panda",
    role: "AI & ML (Crop Recommendation System)",
    image: "/profile3.jpg",
    description: "Focuses on predictive modeling, data analysis, and agricultural intelligence systems.",
    socials: {
      linkedin: "https://linkedin.com/in/adyasha-panda",
      github: "https://github.com/adyasha-panda",
      instagram: "https://instagram.com/adyasha.panda",
    },
  },
  {
    name: "Ranjana Pradhan",
    role: "Database Management",
    image: "/profile4.jpg",
    description: "Database architect ensuring efficient data storage, retrieval, and system optimization.",
    socials: {
      linkedin: "https://linkedin.com/in/ranjana-pradhan",
      github: "https://github.com/ranjana-pradhan",
      twitter: "https://twitter.com/ranjana_p",
    },
  },
  {
    name: "Soni Kumari",
    role: "Frontend Development & UI/UX",
    image: "/profile5.jpg",
    description: "Creates intuitive user interfaces and seamless user experiences for web applications.",
    socials: {
      linkedin: "https://linkedin.com/in/soni-kumari",
      github: "https://github.com/soni-kumari",
      instagram: "https://instagram.com/soni.kumari",
    },
  },
  {
    name: "Samikshya Jena",
    role: "Frontend Development & API Integration",
    image: "/profile6.jpg",
    description: "Bridges frontend and backend systems through efficient API integration and responsive design.",
    socials: {
      linkedin: "https://linkedin.com/in/samikshya-jena",
      github: "https://github.com/samikshya-jena",
      instagram: "https://instagram.com/samikshya.jena",
    },
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <div className="container px-4 py-8">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-primary mb-4">About Ugam</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Where Growth Begins - Empowering farmers with AI-driven insights for smarter agricultural decisions
            </p>
          </div>

          {/* Story Section */}
          <Card className="mb-12">
            <CardHeader>
              <div className="flex items-center space-x-2 mb-2">
                <Lightbulb className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl">Our Story</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <p className="text-lg leading-relaxed mb-4">
                "Ugam – Where Growth Begins" was created in 2025 by a passionate team of six students from Silicon
                University during a hackathon. Inspired by the challenges faced by farmers in crop selection, market
                pricing, and disease prevention, the team combined their skills in computer science, AI, and design to
                build a smart crop advisory platform.
              </p>
              <p className="text-lg leading-relaxed">
                Our mission is to empower farmers with technology, making agriculture more efficient, profitable, and
                sustainable. We believe that by bridging the gap between traditional farming wisdom and modern
                technology, we can create a future where every farmer has access to the tools and knowledge they need to
                succeed.
              </p>
            </CardContent>
          </Card>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-primary" />
                  <CardTitle>Our Mission</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To democratize agricultural knowledge and technology, providing farmers with AI-powered insights that
                  help them make informed decisions about crop selection, disease management, and market opportunities.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <CardTitle>Our Vision</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  A world where technology and agriculture work hand in hand to ensure food security, sustainable
                  farming practices, and prosperous farming communities across the globe.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Team Section */}
          <div className="mb-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-primary mb-2">Meet Our Team</h2>
              <p className="text-muted-foreground">
                The passionate individuals behind Ugam's innovative agricultural solutions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square bg-muted relative">
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                      <span>Profile Photo</span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <CardDescription>
                      <Badge variant="secondary" className="text-xs">
                        {member.role}
                      </Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{member.description}</p>
                    <div className="flex space-x-2">
                      {member.socials.linkedin && (
                        <Button variant="outline" size="icon" asChild>
                          <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer">
                            <Linkedin className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                      {member.socials.github && (
                        <Button variant="outline" size="icon" asChild>
                          <a href={member.socials.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                      {member.socials.twitter && (
                        <Button variant="outline" size="icon" asChild>
                          <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer">
                            <Twitter className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                      {member.socials.instagram && (
                        <Button variant="outline" size="icon" asChild>
                          <a href={member.socials.instagram} target="_blank" rel="noopener noreferrer">
                            <Instagram className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Group Photo Section */}
          <Card className="mb-12">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-muted-foreground">Team Group Photo</span>
                </div>
                <p className="text-muted-foreground italic">
                  "Team Ugam – Together we sow the seeds of innovation for a smarter farming future."
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Technology Stack */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Technology Stack</CardTitle>
              <CardDescription>The cutting-edge technologies powering Ugam</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <h3 className="font-semibold mb-2">Frontend</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>Next.js</p>
                    <p>React</p>
                    <p>Tailwind CSS</p>
                    <p>ShadCN/UI</p>
                  </div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <h3 className="font-semibold mb-2">AI & ML</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>TensorFlow</p>
                    <p>Python</p>
                    <p>Computer Vision</p>
                    <p>NLP</p>
                  </div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <h3 className="font-semibold mb-2">Backend</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>Node.js</p>
                    <p>Express</p>
                    <p>REST APIs</p>
                    <p>Authentication</p>
                  </div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <h3 className="font-semibold mb-2">Database</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>MongoDB</p>
                    <p>PostgreSQL</p>
                    <p>Redis</p>
                    <p>Cloud Storage</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
