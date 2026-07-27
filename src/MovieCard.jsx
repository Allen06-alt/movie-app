import React from 'react';

const MovieCard = ({ movie, onClick, onWatchlist, isFavorite }) => {
  return (
    <div className="group relative bg-[#0f172a] rounded-3xl overflow-hidden border border-white/5 transition-all duration-500 hover:border-cyan-500/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.15)] hover:-translate-y-2 cursor-pointer">
      
      {/* Watchlist Toggle Button */}
      <button 
        onClick={(e) => {
          e.stopPropagation(); // Card click aagama thadukka
          onWatchlist(movie);
        }}
        className="absolute top-4 left-4 z-20 p-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 hover:scale-110 active:scale-95 transition-all"
      >
        <svg 
          className={`h-5 w-5 ${isFavorite ? 'text-red-500 fill-red-500' : 'text-white'}`} 
          viewBox="0 0 24 24" stroke="currentColor" fill="none"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      <div onClick={onClick} className="relative aspect-[2/3] overflow-hidden">
        <img 
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400'} 
          alt={movie.Title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-90"></div>
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
          <span className="text-cyan-400 text-xs font-bold tracking-tighter">{movie.Year}</span>
        </div>
      </div>
      
      <div className="p-5" onClick={onClick}>
        <span className="text-[10px] font-black tracking-[0.2em] text-slate-500 uppercase">{movie.Type}</span>
        <h3 className="text-white font-bold text-lg mt-1 group-hover:text-cyan-400 transition-colors line-clamp-1">{movie.Title}</h3>
        <p className="text-[10px] font-bold text-cyan-500/50 mt-2 uppercase tracking-widest">View Details</p>
      </div>
    </div>
  );
};

export default MovieCard;