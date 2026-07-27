import { useState, useEffect } from 'react';
import MovieCard from './MovieCard';

const API_URL = "http://www.omdbapi.com/?apikey=86951cb4";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [type, setType] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('movieWatchlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('movieWatchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const searchMovies = async (title) => {
    setIsLoading(true);
    const query = title || "Avengers"; 
    const response = await fetch(`${API_URL}&s=${query}`);
    const data = await response.json();
    if (data.Search) setMovies(data.Search);
    setIsLoading(false);
  };

  useEffect(() => {
    searchMovies(); 
  }, []);

  const toggleWatchlist = (movie) => {
    const isPresent = watchlist.find(m => m.imdbID === movie.imdbID);
    if (isPresent) {
      setWatchlist(watchlist.filter(m => m.imdbID !== movie.imdbID));
    } else {
      setWatchlist([...watchlist, movie]);
    }
  };

  const fetchMovieDetails = async (id) => {
    const response = await fetch(`${API_URL}&i=${id}&plot=full`);
    const data = await response.json();
    setSelectedMovie(data);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-red-600">
      
      {/* 1. Netflix Style Hero Banner with Visuals */}
      <div className="relative h-[85vh] w-full mb-10 overflow-hidden">
        {/* Dark Overlays for Cinematic Feel */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/40 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/80 via-transparent to-transparent z-10"></div>
        
        {/* Background Visual */}
        <img 
          src="https://images.alphacoders.com/134/1341641.jpeg" 
          className="absolute inset-0 w-full h-full object-cover scale-105 animate-pulse-slow opacity-60"
          alt="Hero Visual"
        />

        {/* Content over Banner */}
        <div className="absolute bottom-32 left-8 md:left-20 z-20 max-w-3xl animate-in fade-in slide-in-from-left-10 duration-1000">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-red-600 text-[10px] font-black px-2 py-0.5 rounded italic">M-SERIES</span>
            <span className="text-gray-400 text-xs font-bold tracking-widest uppercase">Macha's Pick of the Day</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black mb-6 tracking-tighter leading-none italic">
            <span className="text-red-600">MOVIE</span>FLEX
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 mb-8 font-light max-w-xl leading-relaxed">
            Discover the most anticipated stories. From Hollywood blockbusters to indie gems, all in one place.
          </p>
          <div className="flex gap-4">
            <button className="bg-white text-black px-10 py-4 rounded-md font-black hover:bg-gray-200 transition-all flex items-center gap-2">
              <span className="text-xl">▶</span> PLAY
            </button>
            <button className="bg-gray-500/30 backdrop-blur-xl border border-white/10 text-white px-10 py-4 rounded-md font-black hover:bg-gray-500/50 transition-all">
              ⓘ MORE INFO
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6">
        {/* 2. Visual Search Bar with Glow */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
            <h2 className="text-3xl font-black border-l-8 border-red-600 pl-6 uppercase tracking-tighter italic">
              Trending Now
            </h2>
            <div className="relative w-full md:w-[450px] group">
                <div className="absolute -inset-0.5 bg-red-600 rounded-lg blur opacity-20 group-focus-within:opacity-50 transition duration-500"></div>
                <input 
                  className="relative w-full p-4 pl-14 bg-[#111] border border-white/5 rounded-lg focus:outline-none focus:border-red-600 transition-all text-lg font-medium"
                  placeholder="Search your next binge..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && searchMovies(searchTerm)}
                />
                <span className="absolute left-5 top-4.5 text-xl opacity-50">🔍</span>
            </div>
        </div>

        {/* 3. Filter Navigation */}
        <div className="flex gap-10 mb-10 border-b border-white/5 pb-4 overflow-x-auto scrollbar-hide">
          {['All', 'Watchlist'].map((tab) => (
            <button
              key={tab}
              onClick={() => setType(tab.toLowerCase())}
              className={`relative text-sm font-black tracking-[0.3em] uppercase transition-all pb-4 ${
                type === tab.toLowerCase() 
                ? 'text-white' 
                : 'text-gray-600 hover:text-gray-300'
              }`}
            >
              {tab}
              {type === tab.toLowerCase() && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-600 rounded-full animate-in fade-in slide-in-from-left-2"></div>
              )}
            </button>
          ))}
        </div>

        {/* 4. Movie Grid Display */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
             <div className="w-12 h-12 border-4 border-t-red-600 border-white/10 rounded-full animate-spin"></div>
             <p className="text-red-600 font-black tracking-widest text-xs animate-pulse">LOADING CINEMA...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-12 pb-32">
            {(type === 'watchlist' ? watchlist : movies).map((movie) => (
              <MovieCard 
                key={movie.imdbID} 
                movie={movie} 
                isFavorite={watchlist.some(m => m.imdbID === movie.imdbID)}
                onWatchlist={toggleWatchlist}
                onClick={() => fetchMovieDetails(movie.imdbID)} 
              />
            ))}
          </div>
        )}
      </div>
      {/* --- MOVIE DETAILS MODAL --- */}
      {selectedMovie && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md flex justify-center items-center p-4 z-50 overflow-y-auto">
          <div className="bg-[#111] border border-white/10 p-8 rounded-2xl max-w-4xl w-full relative animate-in zoom-in duration-300 shadow-2xl">
            {/* Close Button */}
            <button 
              onClick={() => setSelectedMovie(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-white text-3xl transition-colors"
            >✕</button>
            
            <div className="flex flex-col md:flex-row gap-10">
              {/* Poster Visual */}
              <img 
                src={selectedMovie.Poster !== 'N/A' ? selectedMovie.Poster : 'https://via.placeholder.com/400'} 
                className="w-full md:w-72 rounded-xl shadow-2xl border border-white/5 object-cover" 
                alt="poster" 
              />

              {/* Movie Info Content */}
              <div className="flex-1">
                <h2 className="text-4xl md:text-5xl font-black text-red-600 mb-2 uppercase italic leading-none">{selectedMovie.Title}</h2>
                
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="bg-white/10 px-3 py-1 rounded text-xs font-bold tracking-widest">{selectedMovie.Year}</span>
                  <span className="bg-white/10 px-3 py-1 rounded text-xs font-bold uppercase">{selectedMovie.Rated}</span>
                  <span className="bg-white/10 px-3 py-1 rounded text-xs font-bold">{selectedMovie.Runtime}</span>
                  <span className="text-red-500 text-xs font-black tracking-widest uppercase italic border-l border-white/20 pl-3">⭐ {selectedMovie.imdbRating}</span>
                </div>

                <p className="text-gray-300 text-lg leading-relaxed mb-8 italic font-light">
                  "{selectedMovie.Plot}"
                </p>
                
                {/* Technical Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm border-t border-white/10 pt-6">
                  <div>
                    <span className="text-gray-500 block uppercase text-[10px] font-black tracking-widest mb-1">Director</span>
                    <p className="text-white font-bold">{selectedMovie.Director}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 block uppercase text-[10px] font-black tracking-widest mb-1">Genre</span>
                    <p className="text-white font-bold">{selectedMovie.Genre}</p>
                  </div>
                  <div className="md:col-span-2">
                    <span className="text-gray-500 block uppercase text-[10px] font-black tracking-widest mb-1">Starring</span>
                    <p className="text-white font-bold leading-relaxed">{selectedMovie.Actors}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Branding */}
      <footer className="border-t border-white/5 py-16 text-center">
        <h2 className="text-red-600 font-black text-4xl mb-2 italic">MOVIEFLEX</h2>
        <p className="text-gray-600 text-[10px] font-bold tracking-[0.5em] uppercase italic">
          Built with React & Tailwind for your Portfolio
        </p>
      </footer>
    </div>
  );
}

export default App;