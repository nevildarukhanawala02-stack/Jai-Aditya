import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Handshake, TrendingUp, Users, Zap, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Partners() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">
            PARTNER WITH A <span className="text-gradient">FUTURE CHAMPION</span>
          </h1>
          <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto">
            Join me on the journey to the top of motorsport
          </p>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto mb-16">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-3xl text-center">Why Partner with Jaiaditya Kaushal?</CardTitle>
              </CardHeader>
              <CardContent className="text-lg text-muted-foreground leading-relaxed space-y-4">
                <p>
                  Motorsport sponsorship offers unique opportunities for brand exposure, marketing activation, and association with a rising star in one of the world's most exciting sports. As a young driver with proven international experience and clear ambitions, I offer partners a compelling value proposition.
                </p>
                <p>
                  My recent international debut at the Sodi World Series Dubai Kartdrome Endurance Championship demonstrates my readiness to compete at higher levels. With the right support, I am positioned to progress through the motorsport ladder and deliver increasing value to partners along the way.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Growth Potential</h3>
                <p className="text-muted-foreground">
                  Partner with a driver on an upward trajectory with clear progression goals
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Brand Exposure</h3>
                <p className="text-muted-foreground">
                  Visibility across racing events, social media, and motorsport communities
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Target Audience</h3>
                <p className="text-muted-foreground">
                  Access to passionate motorsport fans and automotive enthusiasts
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Handshake className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Professional Partnership</h3>
                <p className="text-muted-foreground">
                  Dedicated, professional approach to sponsor relationships and activation
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Partnership Benefits</h2>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Brand Visibility</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Logo placement on racing suit and helmet</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Kart livery branding opportunities</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Prominent website and social media presence</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Trackside and paddock exposure</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Marketing Activation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Social media content and mentions</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Race updates and behind-the-scenes access</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Event appearances and promotional opportunities</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Media coverage and press mentions</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Professional Collaboration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Regular communication and updates</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Detailed race reports and performance data</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Flexible partnership structures</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Long-term relationship building</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Growth Opportunity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Support a driver's progression to higher categories</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Increasing exposure as career advances</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Early partnership with emerging talent</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  <p className="text-muted-foreground">Scalable partnership opportunities</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Current Partners</h2>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-12 text-center">
                <Handshake className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Partnership Opportunities Available</h3>
                <p className="text-lg text-muted-foreground mb-6">
                  I am actively seeking partnerships with brands and organizations that share my passion for motorsport and commitment to excellence.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="text-lg px-8">
                    Become a Partner
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 racing-gradient text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Build Something Great Together
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Whether you're interested in title sponsorship, technical partnership, or brand collaboration, I'd love to discuss how we can work together to achieve our mutual goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="text-lg px-8">
                  Get in Touch
                </Button>
              </Link>
              <a href="mailto:contact@jaiadityakaushal.com">
                <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white/10">
                  Email Directly
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
