import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-emerald-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Logo/Brand */}
          <div className="mb-8">
            <span className="text-6xl">🏌️</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Golf <span className="text-emerald-400">Stance</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-green-100 mb-8 leading-relaxed">
            Stop wondering who&apos;s right. See where the top 50 golf coaches 
            <span className="text-emerald-300 font-semibold"> actually stand </span> 
            on the topics that matter.
          </p>
          
          <p className="text-lg text-green-200 mb-12">
            Like Rotten Tomatoes, but for golf instruction 🎯
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              href="/topics"
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Explore Topics
            </Link>
            <Link 
              href="/coaches"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-lg transition-all border border-white/30"
            >
              Browse Coaches
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="text-xl font-bold text-white mb-2">Topic Explorer</h3>
              <p className="text-green-200">
                Search &quot;early extension&quot; and see 85% of coaches advocate for X while 15% disagree.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-3xl mb-3">🎬</div>
              <h3 className="text-xl font-bold text-white mb-2">Video Evidence</h3>
              <p className="text-green-200">
                Every stance links to the actual videos where coaches explain their position.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-3xl mb-3">🗳️</div>
              <h3 className="text-xl font-bold text-white mb-2">Community Votes</h3>
              <p className="text-green-200">
                Rate AI accuracy. See expert stance vs. community consensus — like Rotten Tomatoes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Coming Soon Banner */}
      <div className="bg-black/30 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-green-300 text-lg">
            🚧 <span className="font-semibold">Coming Soon</span> — We&apos;re analyzing 50 top coaches across 50 hot topics
          </p>
        </div>
      </div>
    </div>
  );
}
