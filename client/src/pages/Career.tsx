import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Target, TrendingUp } from "lucide-react";

export default function Career() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">
            RACING PEDIGREE & <span className="text-gradient">PERFORMANCE</span>
          </h1>
          <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto">
            A track record of competitive results and continuous progression
          </p>
        </div>
      </section>

      {/* Career Summary */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-3xl">Career Summary</CardTitle>
              </CardHeader>
              <CardContent className="text-lg text-muted-foreground leading-relaxed space-y-4">
                <p>
                  With two years of competitive karting experience and a recent international debut, I have demonstrated consistent performance and the ability to compete at higher levels. My progression from local circuits to international endurance racing showcases both dedication and adaptability.
                </p>
                <p>
                  The experience gained from the Sodi World Series Dubai Kartdrome Endurance Championship has been transformative, providing exposure to international competition standards, professional team dynamics, and the mental and physical demands of endurance racing.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Racing History */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Racing History</h2>
          <div className="max-w-5xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-primary">
                    <th className="text-left p-4 font-bold">Year</th>
                    <th className="text-left p-4 font-bold">Championship/Series</th>
                    <th className="text-left p-4 font-bold">Team</th>
                    <th className="text-left p-4 font-bold">Key Results</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="p-4 font-semibold">2025</td>
                    <td className="p-4">
                      <div className="font-semibold">Sodi World Series</div>
                      <div className="text-sm text-muted-foreground">Dubai Kartdrome Endurance Championship</div>
                    </td>
                    <td className="p-4">Shaw 2 Wind Racing Academy</td>
                    <td className="p-4">
                      <div className="font-semibold text-primary">7th in Rookie Category</div>
                      <div className="text-sm text-muted-foreground">12-hour endurance race</div>
                      <div className="text-sm text-muted-foreground">Ran P3/P4 during race</div>
                    </td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="p-4 font-semibold">2023-24</td>
                    <td className="p-4">
                      <div className="font-semibold">Local Karting Championships</div>
                      <div className="text-sm text-muted-foreground">Various circuits in India</div>
                    </td>
                    <td className="p-4">Independent</td>
                    <td className="p-4">
                      <div className="font-semibold text-primary">Multiple Podiums & Wins</div>
                      <div className="text-sm text-muted-foreground">Strong competitive results</div>
                      <div className="text-sm text-muted-foreground">Consistent performance</div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight: Dubai Endurance Race */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Trophy className="h-8 w-8 text-primary" />
              <h2 className="text-4xl font-bold">Spotlight: Dubai Endurance Race</h2>
            </div>

            <Card className="border-l-4 border-l-primary">
              <CardContent className="p-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-4">The Challenge</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    The Sodi World Series Dubai Kartdrome Endurance Championship is a highly competitive event that attracts drivers from around the globe. The 12-hour endurance format is a true test of consistency, strategy, and teamwork—far beyond the demands of sprint racing.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">The Experience</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    As part of a rookie lineup representing Shaw 2 Wind Racing Academy, we faced a steep learning curve. The race required not just speed, but also strategic thinking, fuel management, driver rotation planning, and maintaining concentration over extended periods.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">The Result</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Despite the challenges, we were competitive throughout the event, running as high as P3 and P4 in our category for significant portions of the race. Our final position of 7th in the rookie category was a credible result that demonstrated our potential and provided invaluable experience in high-pressure international competition.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">The Impact</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    This experience has been transformative. It exposed me to international competition standards, professional team dynamics, and the mental and physical demands of endurance racing. Most importantly, it has fueled my determination to continue progressing through the motorsport ladder.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Target className="h-8 w-8 text-primary" />
              <h2 className="text-4xl font-bold">Future Goals</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Short-Term Goals
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <p className="text-muted-foreground">Continue competing in karting to refine skills and maintain race fitness</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <p className="text-muted-foreground">Secure additional international racing opportunities</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <p className="text-muted-foreground">Build relationships with teams and sponsors</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    Long-Term Vision
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <p className="text-muted-foreground">Transition to formula cars or single-seater racing</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <p className="text-muted-foreground">Compete in GT racing and sports car championships</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <p className="text-muted-foreground">Build a professional career at the highest levels of motorsport</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-6 bg-primary text-primary-foreground">
              <CardContent className="p-8 text-center">
                <p className="text-xl font-semibold">
                  I am actively seeking opportunities in formula cars, GT racing, or any competitive single-seater or sports car series. My goal is to build on my recent international experience and continue to develop as a driver.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
