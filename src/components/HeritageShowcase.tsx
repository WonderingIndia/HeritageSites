import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

export function HeritageShowcase() {
  const monuments = [
    {
      name: "Taj Mahal",
      location: "Agra, Uttar Pradesh",
      description: "A symbol of eternal love and architectural brilliance, this ivory-white marble mausoleum is a UNESCO World Heritage Site.",
      image: "https://images.unsplash.com/photo-1551857704-ba9b620ad444?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMHN1bnJpc2UlMjBpbmRpYXxlbnwxfHx8fDE3NTg0NTI0OTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      established: "1632 AD"
    },
    {
      name: "Qutub Minar",
      location: "Delhi",
      description: "The tallest brick minaret in the world, showcasing Indo-Islamic architecture at its finest.",
      image: "https://images.unsplash.com/photo-1566959621395-9200c65ba74b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBoZXJpdGFnZSUyMG1vbnVtZW50c3xlbnwxfHx8fDE3NTg0NTI0OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      established: "1192 AD"
    },
    {
      name: "Konark Sun Temple",
      location: "Odisha",
      description: "A magnificent 13th-century temple designed as a colossal chariot dedicated to the Sun God.",
      image: "https://images.unsplash.com/photo-1566959621395-9200c65ba74b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBoZXJpdGFnZSUyMG1vbnVtZW50c3xlbnwxfHx8fDE3NTg0NTI0OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      established: "1250 AD"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Professional Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23374151' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
             }}>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-orange-50 text-orange-700 rounded-full font-medium mb-6">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mr-2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
            UNESCO World Heritage
          </div>
          <h2 className="text-4xl md:text-6xl text-slate-900 mb-8 font-bold tracking-tight">
            <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Iconic Monuments
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Each monument tells a story of India's glorious past, architectural innovation, 
            and cultural richness that continues to inspire generations worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {monuments.map((monument, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden bg-white shadow-lg">
              <div className="relative overflow-hidden">
                <ImageWithFallback 
                  src={monument.image}
                  alt={monument.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 text-slate-800 px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                    Est. {monument.established}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{monument.name}</h3>
                <p className="text-orange-600 font-semibold mb-4 flex items-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mr-2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                  {monument.location}
                </p>
                <p className="text-slate-600 leading-relaxed mb-6">{monument.description}</p>
                <Button variant="outline" className="w-full font-medium">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-12 text-white">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Explore India's Cultural Heritage</h3>
            <p className="text-xl text-orange-100 mb-8 leading-relaxed">
              From Kashmir to Kanyakumari, discover India's incredible diversity through our comprehensive heritage platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50 font-semibold px-8">
                Start Virtual Tour
              </Button>
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 font-semibold px-8">
                Download Heritage Guide
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}