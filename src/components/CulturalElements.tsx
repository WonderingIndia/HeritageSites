import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from "./ui/button";

export function CulturalElements() {
  const culturalAspects = [
    {
      icon: "🎭",
      title: "Classical Dance",
      subtitle: "Bharatanatyam, Kathak, Odissi",
      description: "Ancient dance forms expressing divine stories"
    },
    {
      icon: "🎵",
      title: "Traditional Music",
      subtitle: "Ragas, Folk Songs, Devotional",
      description: "Melodic traditions spanning millennia"
    },
    {
      icon: "🏛️",
      title: "Architecture",
      subtitle: "Temples, Palaces, Forts",
      description: "Architectural marvels showcasing artistic excellence"
    },
    {
      icon: "🎨",
      title: "Traditional Arts",
      subtitle: "Paintings, Sculptures, Crafts",
      description: "Artistic heritage preserving cultural essence"
    }
  ];

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Professional Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-orange-500/3 to-amber-500/3 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Content */}
          <div className="text-white">
            <div className="inline-flex items-center px-4 py-2 bg-orange-500/10 text-orange-300 rounded-full font-medium mb-8 border border-orange-500/20">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mr-2">
                <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
              Cultural Heritage
            </div>
            
            <h2 className="text-4xl md:text-6xl mb-8 font-bold tracking-tight">
              <span className="block mb-4">Cultural</span>
              <span className="block bg-gradient-to-r from-orange-300 via-amber-200 to-orange-300 bg-clip-text text-transparent">
                Renaissance
              </span>
            </h2>
            
            <p className="text-xl text-slate-300 mb-12 leading-relaxed">
              India's cultural heritage spans thousands of years, encompassing classical dance forms, 
              traditional arts, philosophical wisdom, and architectural marvels that continue to 
              inspire the world.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-12">
              {culturalAspects.map((aspect, index) => (
                <div key={index} className="bg-white/5 rounded-xl p-6 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
                  <div className="text-3xl mb-4">{aspect.icon}</div>
                  <h4 className="text-lg font-semibold mb-2">{aspect.title}</h4>
                  <p className="text-sm text-orange-200 mb-3 font-medium">{aspect.subtitle}</p>
                  <p className="text-sm text-slate-400 leading-relaxed">{aspect.description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8">
                Explore Cultural Arts
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 font-semibold px-8">
                Virtual Museum Tour
              </Button>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="relative max-w-lg mx-auto">
              {/* Main Image Container */}
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 backdrop-blur-sm border border-white/10">
                <div className="aspect-[4/5] bg-gradient-to-br from-orange-900/20 to-amber-900/20 flex items-center justify-center">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1684288428042-c836681ed83d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjbGFzc2ljYWwlMjBkYW5jZXIlMjBzaWxob3VldHRlfGVufDF8fHx8MTc1ODQ1MjQ5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Indian classical dance"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-orange-900/40 to-transparent"></div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-8 -right-8 w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl shadow-xl flex items-center justify-center z-20">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2"/>
                </svg>
              </div>

              <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl shadow-xl flex items-center justify-center z-20">
                <div className="text-white text-center">
                  <div className="text-lg font-bold">5000+</div>
                  <div className="text-xs">Years</div>
                </div>
              </div>

              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-3xl blur-2xl scale-110"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}