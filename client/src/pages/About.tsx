import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">
            THE DRIVER BEHIND <span className="text-gradient">THE HELMET</span>
          </h1>
          <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto">
            Every champion starts somewhere. This is my story.
          </p>
        </div>
      </section>

      {/* Personal Story */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/jaiaditya-kartdrome.jpg"
                alt="Jaiaditya Kaushal at Dubai Kartdrome"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">My Journey</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hey there, I'm Jaiaditya Kaushal, a 17-year-old racing driver from Pune with a singular focus on building a professional career in motorsport. What started as a passion for speed has evolved into a dedicated pursuit of excellence on the track.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                After two years of honing my racecraft and securing strong results at the local level, I recently took a significant step up to international competition. Being selected by the Shaw 2 Wind Racing Academy to compete in the Sodi World Series Dubai Kartdrome Endurance Championship was a pivotal moment in my career.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The 12-hour endurance format was a true test of consistency, strategy, and teamwork. Despite being part of a rookie lineup, we were competitive throughout, running as high as P3 and P4 in our category and ultimately finishing 7th. This experience in a high-pressure, international environment has been invaluable and has only fueled my determination to progress further.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Statement */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <Card className="max-w-4xl mx-auto border-l-4 border-l-primary">
            <CardContent className="p-8 md:p-12">
              <Quote className="h-12 w-12 text-primary mb-6" />
              <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed mb-6">
                "Racing isn't just about being the fastest on a single lap. It's about consistency, mental strength, and the relentless pursuit of improvement. Every race, every session, every lap is an opportunity to learn and grow. I'm not just chasing podiums—I'm building a foundation for a long and successful career in motorsport."
              </blockquote>
              <p className="text-lg font-semibold text-primary">— Jaiaditya Kaushal</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Values & Philosophy */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">
            What Drives Me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">Discipline</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Success in motorsport requires unwavering discipline. From physical fitness to mental preparation, every aspect of my training is approached with dedication and focus.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">Resilience</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Racing teaches you to bounce back from setbacks. Whether it's a challenging race or a mechanical issue, resilience is what separates good drivers from great ones.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">Ambition</h3>
                <p className="text-muted-foreground leading-relaxed">
                  My goal is clear: to compete at the highest levels of motorsport. Whether in formula cars, GT racing, or single-seaters, I'm committed to reaching the top.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">
            The Journey So Far
          </h2>
          <div className="max-w-3xl mx-auto space-y-8">
            {/* 2025 */}
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-primary rounded-full" />
                <div className="w-0.5 h-full bg-primary/30 mt-2" />
              </div>
              <div className="flex-1 pb-8">
                <div className="text-sm font-bold text-primary mb-1">2025</div>
                <h3 className="text-xl font-bold mb-2">International Debut</h3>
                <p className="text-muted-foreground">
                  Selected by Shaw 2 Wind Racing Academy for the Sodi World Series Dubai Kartdrome Endurance Championship. Competed in the demanding 12-hour race format, finishing 7th in rookie category.
                </p>
              </div>
            </div>

            {/* 2023-2024 */}
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-primary rounded-full" />
                <div className="w-0.5 h-full bg-primary/30 mt-2" />
              </div>
              <div className="flex-1 pb-8">
                <div className="text-sm font-bold text-primary mb-1">2023-2024</div>
                <h3 className="text-xl font-bold mb-2">Local Competition Success</h3>
                <p className="text-muted-foreground">
                  Two years of competitive karting at the local level, securing strong results and developing racecraft, consistency, and competitive mindset.
                </p>
              </div>
            </div>

            {/* Early Years */}
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-primary rounded-full" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-primary mb-1">Early Years</div>
                <h3 className="text-xl font-bold mb-2">The Beginning</h3>
                <p className="text-muted-foreground">
                  Discovered a passion for motorsport and began the journey from enthusiast to competitive racing driver in Pune, India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Looking Forward */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Looking Forward</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              While I'm continuing to compete in go-karts, my ambition is to progress through the motorsport ladder. I am actively seeking opportunities in formula cars, GT racing, or any competitive single-seater or sports car series. My goal is to build on my recent international experience and continue to develop as a driver.
            </p>
            <p className="text-xl font-semibold text-primary">
              I'm excited to share my journey and the challenges ahead. Cheers!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
