import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from "./ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1551857704-ba9b620ad444?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMHN1bnJpc2UlMjBpbmRpYXxlbnwxfHx8fDE3NTg0NTI0OTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Taj Mahal at sunrise"
          className="w-full h-full object-cover"
        />
        
        {/* Professional Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-orange-900/80 to-amber-900/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>
      </div>

      {/* Subtle Professional Decorative Elements */}
      <div className="absolute top-20 left-10 opacity-10">
        <div className="w-32 h-32 border border-orange-300/40 rounded-full border-dashed animate-spin" style={{ animationDuration: '30s' }}></div>
      </div>
      
      <div className="absolute bottom-20 right-10 opacity-15">
        <div className="w-24 h-24 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-full backdrop-blur-sm"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <div className="mb-8">
          <span className="inline-flex items-center px-6 py-3 bg-white/10 text-orange-100 rounded-full backdrop-blur-md border border-orange-300/20 font-medium">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mr-2">
              <path d="M12 2L15.09 8.26L22 9L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9L8.91 8.26L12 2Z" fill="currentColor"/>
            </svg>
            Celebrating India's Rich Heritage
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl text-white mb-8 tracking-tight font-bold">
          <span className="block mb-4">Swadeshi</span>
          <span className="block bg-gradient-to-r from-orange-300 via-amber-200 to-orange-300 bg-clip-text text-transparent">
            Heritage
          </span>
        </h1>
        
        <div className="text-2xl md:text-3xl text-orange-200 mb-6 font-medium tracking-wide">
          आत्मनिर्भर भारत
        </div>
        
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
          Discover the timeless beauty of India's architectural marvels, from the iconic Taj Mahal 
          to the ancient temples of Hampi. Experience our rich cultural tapestry that has inspired 
          the world for millennia.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white shadow-xl font-semibold px-10 py-4 text-lg">
            Explore Heritage Sites
          </Button>
          <Button size="lg" className="bg-white/90 hover:bg-white text-slate-900 shadow-xl font-semibold px-10 py-4 text-lg backdrop-blur-sm">
            Learn About Culture
          </Button>
        </div>
        
        {/* Statistics */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">40+</div>
            <div className="text-orange-200 font-medium">UNESCO Sites</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">5000+</div>
            <div className="text-orange-200 font-medium">Years History</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">500+</div>
            <div className="text-orange-200 font-medium">Monuments</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center text-white/70">
          <span className="text-sm mb-2 font-medium">Discover More</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}