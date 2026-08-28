import { Card, CardContent } from "@/components/ui/card";

export default function Gallery() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">
            MOMENTS IN <span className="text-gradient">MOTION</span>
          </h1>
          <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto">
            Capturing the speed, passion, and dedication of racing
          </p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-16">
        <div className="container">
          <Card className="overflow-hidden border-2">
            <img
              src="/jaiaditya-kartdrome.jpg"
              alt="Jaiaditya Kaushal at Dubai Kartdrome"
              className="w-full h-auto"
            />
            <CardContent className="p-6">
              <h3 className="text-2xl font-bold mb-2">Dubai Kartdrome, 2025</h3>
              <p className="text-muted-foreground">
                Competing in the Sodi World Series Dubai Kartdrome Endurance Championship with Shaw 2 Wind Racing Academy
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Photo Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                src: "/images/race-ready-portrait.jpg",
                alt: "Jaiaditya Kaushal suited up in racing gear at Dubai Kartdrome",
                caption: "Race Ready",
              },
              {
                src: "/images/kartdrome-action.jpg",
                alt: "Jaiaditya Kaushal on track at Dubai Kartdrome, kart number 31",
                caption: "Chasing the Apex",
              },
              {
                src: "/images/team-lineup.jpg",
                alt: "Jaiaditya Kaushal with teammates lined up on the grid at Dubai Kartdrome",
                caption: "Grid Lineup",
              },
              {
                src: "/images/trophy-celebration.jpg",
                alt: "Team celebrating with the championship trophy",
                caption: "Born to Race, Shaw to Win",
              },
              {
                src: "/images/team-india-flag.jpg",
                alt: "Team photo with the Indian flag at Dubai Kartdrome",
                caption: "Team India",
              },
              {
                src: "/images/paddock-moment.jpg",
                alt: "Jaiaditya Kaushal in the paddock",
                caption: "Paddock Moments",
              },
            ].map((photo) => (
              <Card
                key={photo.src}
                className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all"
              >
                <div className="aspect-video overflow-hidden bg-muted">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <p className="text-sm font-medium">{photo.caption}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Race Videos</h2>
          <div className="max-w-md mx-auto">
            <Card className="overflow-hidden">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/jaiaditya-kartdrome.jpg"
                className="w-full h-auto bg-black"
              >
                <source src="/videos/kartdrome-onboard.mp4" type="video/mp4" />
                Your browser doesn't support embedded video. You can{" "}
                <a href="/videos/kartdrome-onboard.mp4" className="underline">
                  download the clip
                </a>{" "}
                instead.
              </video>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-1">Dubai Kartdrome</h3>
                <p className="text-sm text-muted-foreground">
                  On-track footage from the Sodi World Series Endurance Championship
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Follow the Journey</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Stay updated with the latest photos, videos, and race highlights by following on social media
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="#"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Instagram
              </a>
              <a
                href="#"
                className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
              >
                YouTube
              </a>
              <a
                href="#"
                className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
              >
                Twitter
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
