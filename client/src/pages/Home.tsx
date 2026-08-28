import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Trophy, Target, Globe } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center hero-pattern bg-cover bg-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/jaiaditya-kartdrome.jpg)",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        </div>

        <div className="relative z-10 container text-center text-white animate-fade-in">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
            DRIVEN TO <span className="text-primary">WIN</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
            17-year-old professional racing driver from Pune, India, competing at the international level
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/about">
              <Button size="lg" className="text-lg px-8">
                Discover the Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Racing at the <span className="text-gradient">Highest Level</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* International Debut */}
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">International Debut</h3>
                <p className="text-muted-foreground mb-4">
                  Competed in the Sodi World Series Dubai Kartdrome Endurance Championship, a grueling 12-hour race against global competitors.
                </p>
                <p className="text-sm font-semibold text-primary">
                  Shaw 2 Wind Racing Academy
                </p>
              </CardContent>
            </Card>

            {/* Competitive Results */}
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Competitive Results</h3>
                <p className="text-muted-foreground mb-4">
                  Finished 7th in rookie category, running as high as P3 and P4 during the race. Two years of strong results at local level.
                </p>
                <p className="text-sm font-semibold text-primary">
                  Consistent Performance
                </p>
              </CardContent>
            </Card>

            {/* Career Ambition */}
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Career Ambition</h3>
                <p className="text-muted-foreground mb-4">
                  Actively seeking opportunities in formula cars, GT racing, and professional single-seater series to continue progression.
                </p>
                <p className="text-sm font-semibold text-primary">
                  Next Level Ready
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* About */}
            <Link href="/about">
              <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <div className="text-6xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors">
                    01
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    About Me
                  </h3>
                  <p className="text-muted-foreground">
                    Learn about my journey from Pune to international racing circuits
                  </p>
                </CardContent>
              </Card>
            </Link>

            {/* Career */}
            <Link href="/career">
              <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <div className="text-6xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors">
                    02
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    Racing Career
                  </h3>
                  <p className="text-muted-foreground">
                    Explore my achievements, results, and racing history
                  </p>
                </CardContent>
              </Card>
            </Link>

            {/* Gallery */}
            <Link href="/gallery">
              <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <div className="text-6xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors">
                    03
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    Gallery
                  </h3>
                  <p className="text-muted-foreground">
                    View photos and videos from the track and beyond
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 racing-gradient text-white">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Partner with a Rising Star?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            I'm actively seeking sponsorship opportunities and team partnerships to take my racing career to the next level.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/partners">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Partnership Opportunities
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white/10">
                Contact Me
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
