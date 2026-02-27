import Image from "next/image";
import { Heart, ArrowUpRight } from "lucide-react";

export default function Page() {
  return (
    <main className="min-h-screen p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.3fr] gap-4 auto-rows-auto">
        
        {/* Column 1 */}
        <div className="flex flex-col gap-4">
          {/* W Logo Card */}
          <div className="relative h-[240px] rounded-[32px] overflow-hidden bg-zinc-900 flex items-center justify-center group">
            <Image 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" 
              alt="Abstract background" 
              fill 
              className="object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500"
            />
            <h1 className="relative z-10 text-7xl font-bold tracking-tighter text-white">W.</h1>
          </div>

          {/* Suit Card */}
          <div className="relative h-[560px] rounded-[32px] overflow-hidden bg-[#f4f4f4] text-black p-6 flex flex-col justify-between group">
            <div className="flex justify-between items-start z-10 relative">
              <span className="text-sm font-medium tracking-tight uppercase">Shop Now &rarr;</span>
            </div>
            
            {/* Background Image */}
            <div className="absolute inset-0 z-0 flex items-center justify-center pt-12">
               <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                 <span className="text-[300px] font-black tracking-tighter leading-none">W</span>
               </div>
               <Image 
                src="https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?q=80&w=800&auto=format&fit=crop" 
                alt="Model in suit" 
                fill
                className="object-cover object-center z-10 mix-blend-multiply"
              />
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0 text-[11px] font-semibold tracking-widest uppercase mt-auto pt-8">
              <span>/ 100% Wool /</span>
              <div className="flex gap-2">
                <div className="w-4 h-4 rounded-full bg-[#8b6b52] border border-black/10"></div>
                <div className="w-4 h-4 rounded-full bg-[#c4a482] border border-black/10"></div>
                <div className="w-4 h-4 rounded-full bg-[#a0a0a0] border border-black/10"></div>
              </div>
              <span>/ S M L XL /</span>
            </div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-4">
          {/* Hat Card */}
          <div className="relative h-[400px] rounded-[32px] overflow-hidden bg-white text-black p-6 group">
            <div className="relative z-10 flex justify-between items-start">
              <div className="px-4 py-2 rounded-full border border-black/20 text-[11px] font-semibold tracking-widest uppercase bg-white/50 backdrop-blur-sm">
                / Hat Collection
              </div>
              <button className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-zinc-800 transition-colors">
                <Heart size={18} />
              </button>
            </div>
            
            <Image 
              src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=800&auto=format&fit=crop" 
              alt="Model in hat" 
              fill
              className="object-cover object-top z-0"
            />
          </div>

          {/* Essence Section */}
          <div className="relative h-[400px] rounded-[32px] p-6 flex flex-col border border-white/10 bg-[#0a0a0a] overflow-hidden">
            <div className="flex justify-between items-start mb-8 z-10">
              <div className="px-4 py-2 rounded-full border border-white/20 text-[11px] font-semibold tracking-widest uppercase text-white">
                / Essence
              </div>
              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors text-white">
                <ArrowUpRight size={18} />
              </button>
            </div>

            <h2 className="relative z-10 text-3xl md:text-[34px] font-medium leading-[1.1] tracking-tight mb-8">
              <div>
                <span className="text-white">strong silhouettes</span>{" "}
                <span className="text-zinc-500">cut</span>
              </div>
              <div>
                <span className="text-zinc-500">with modern precision</span>{" "}
                <span className="text-white">for</span>
              </div>
              <div>
                <span className="text-white">a new sense of style</span>
              </div>
            </h2>

            {/* Overlapping Circles Diagram */}
            <div className="relative flex-1 w-full mt-4 min-h-[180px]">
              <div className="absolute bottom-0 left-0 w-[140px] h-[140px] sm:w-[170px] sm:h-[170px] rounded-full border border-white/20 flex items-center justify-center text-[10px] tracking-widest uppercase hover:border-white/50 transition-colors cursor-pointer bg-[#0a0a0a] z-10">
                / Sunglasses
              </div>
              <div className="absolute top-[20px] left-[110px] sm:top-[10px] sm:left-[140px] w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] rounded-full border border-white/20 flex items-center justify-center text-[10px] tracking-widest uppercase bg-[#0a0a0a] hover:border-white/50 transition-colors cursor-pointer z-20">
                / Shoes
              </div>
              <div className="absolute bottom-[10px] left-[110px] sm:bottom-[10px] sm:left-[140px] w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] rounded-full border border-white/20 flex items-center justify-center text-[10px] tracking-widest uppercase bg-[#0a0a0a] hover:border-white/50 transition-colors cursor-pointer z-20">
                / Bags
              </div>
              <div className="absolute top-[50px] left-[160px] sm:top-[50px] sm:left-[210px] w-[90px] h-[90px] sm:w-[110px] sm:h-[110px] rounded-full border border-white/20 flex items-center justify-center text-[10px] tracking-widest uppercase bg-[#0a0a0a] hover:border-white/50 transition-colors cursor-pointer z-30">
                / Accessories
              </div>
            </div>
          </div>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-4">
          {/* White Shirt Card */}
          <div className="relative h-[320px] rounded-[32px] overflow-hidden bg-[#111] p-6 group">
            <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none z-0">
               <span className="text-[400px] font-black tracking-tighter leading-none text-white">W</span>
            </div>
            <div className="relative z-20 flex justify-end">
              <div className="px-4 py-2 rounded-full border border-white/20 text-[11px] font-semibold tracking-widest uppercase text-white backdrop-blur-sm">
                / Redefine your wardrobe
              </div>
            </div>
            <Image 
              src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop" 
              alt="Model in white shirt" 
              fill
              className="object-cover object-top z-10"
            />
          </div>

          {/* 3 Small Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 h-[120px] sm:h-[220px]">
            <div className="relative rounded-[24px] overflow-hidden bg-[#e5e5e5] group">
              <Image 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop" 
                alt="Outfit 1" 
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative rounded-[24px] overflow-hidden bg-[#e5e5e5] group">
              <Image 
                src="https://images.unsplash.com/photo-1485230895905-ef40ba366905?q=80&w=400&auto=format&fit=crop" 
                alt="Outfit 2" 
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative rounded-[24px] overflow-hidden bg-[#e5e5e5] group">
              <Image 
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400&auto=format&fit=crop" 
                alt="Outfit 3" 
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* WNTD Card */}
          <div className="relative h-auto min-h-[244px] rounded-[32px] bg-white text-black p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tighter">WNTD.</h2>
              <span className="text-zinc-300 font-mono text-xl">//</span>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 sm:gap-8 mt-8">
              <div className="text-xl sm:text-2xl leading-[1.1] tracking-tight max-w-[300px]">
                <div>
                  <span className="text-zinc-400">where</span>{" "}
                  <span className="font-medium">modern style</span>
                </div>
                <div>
                  <span className="font-medium">meets refined essentials</span>
                </div>
                <div>
                  <span className="text-zinc-400">for everyday expression</span>
                </div>
              </div>
              
              <button className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] shrink-0 rounded-full bg-black text-white flex flex-col items-center justify-center gap-1 hover:bg-zinc-800 transition-colors group self-end sm:self-auto">
                <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                <span className="text-[10px] font-semibold tracking-widest uppercase mt-1">Shop Now</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
