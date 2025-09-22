import { Button } from "./ui/button";
import { Link } from "react-router-dom";

export function Header() {
  return (
    <header className="absolute top-0 left-0 w-full z-50 px-6 py-4 bg-black/20 backdrop-blur-md border-b border-white/10">
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-orange-600 to-amber-600 rounded-lg shadow-lg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15.09 8.26L22 9L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9L8.91 8.26L12 2Z" fill="white"/>
            </svg>
          </div>
          <div>
            <div className="text-white font-semibold text-lg tracking-tight">Swadeshi Heritage</div>
            <div className="text-orange-200 text-xs font-medium">आत्मनिर्भर भारत</div>
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/heritage-sites" className="text-white/90 hover:text-white transition-colors font-medium">
            Heritage Sites
          </Link>
          <a href="#" className="text-white/90 hover:text-white transition-colors font-medium">Cultural Arts</a>
          <a href="#" className="text-white/90 hover:text-white transition-colors font-medium">Monuments</a>
          <a href="#" className="text-white/90 hover:text-white transition-colors font-medium">About Us</a>
        </div>
        
        <Button className="bg-orange-600 hover:bg-orange-700 text-white shadow-lg font-medium px-6">
          Explore Now
        </Button>
      </nav>
    </header>
  );
}