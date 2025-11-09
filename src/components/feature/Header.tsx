
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  
  return (
    <header className="bg-white shadow-sm border-b border-[#E8E4E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center">
            <img 
              src="https://static.readdy.ai/image/1bbf788ba92aaba852bdb317aec78e6c/849ee4b3cf950628cb8ba641c1f7207f.png" 
              alt="MAULUNA IMMOBILIARE" 
              className="h-10 w-auto"
            />
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors cursor-pointer ${
                location.pathname === '/' ? 'text-[#D97860]' : 'text-[#5C4B42] hover:text-[#D97860]'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/properties" 
              className={`text-sm font-medium transition-colors cursor-pointer ${
                location.pathname === '/properties' ? 'text-[#D97860]' : 'text-[#5C4B42] hover:text-[#D97860]'
              }`}
            >
              Properties
            </Link>
            <Link 
              to="/how-it-works" 
              className={`text-sm font-medium transition-colors cursor-pointer ${
                location.pathname === '/how-it-works' ? 'text-[#D97860]' : 'text-[#5C4B42] hover:text-[#D97860]'
              }`}
            >
              How It Works
            </Link>
            <Link 
              to="/contact" 
              className={`text-sm font-medium transition-colors cursor-pointer ${
                location.pathname === '/contact' ? 'text-[#D97860]' : 'text-[#5C4B42] hover:text-[#D97860]'
              }`}
            >
              Contact
            </Link>
            <Link 
              to="/add-listing" 
              className={`px-4 py-2 bg-[#D97860] text-white rounded-lg hover:bg-[#C86B52] transition-colors text-sm font-medium whitespace-nowrap cursor-pointer ${
                location.pathname === '/add-listing' ? 'bg-[#C86B52]' : ''
              }`}
            >
              Add Listing
            </Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Link 
              to="/login"
              className="text-sm font-medium text-[#5C4B42] hover:text-[#D97860] transition-colors cursor-pointer"
            >
              Login
            </Link>
            <a 
              href="https://wa.me/393401234567" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors cursor-pointer"
            >
              <i className="ri-whatsapp-line text-sm"></i>
            </a>
          </div>
        </div>
      </div>
      
      <div className="bg-[#C9A876] py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-white text-sm font-medium">
            0% Commission · Direct Owners · Rome Only
          </p>
        </div>
      </div>
    </header>
  );
}
