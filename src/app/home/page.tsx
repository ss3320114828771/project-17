import React from 'react'

const page = () => {
  return (
    <div>
        <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-90 h-90 md:w-90 md:h-auto md:rounded-none rounded-full mx-auto" src="/sajid.jpeg" alt="" width="384" height="512"/><div className="bg-stone-50 min-h-screen p-8">
  <div className="max-w-6xl mx-auto text-center mb-12">
    <h1 className="text-4xl md:text-5xl font-serif font-bold text-emerald-900 mb-4">
      The Whispers of Nature
    </h1>
    <p className="text-stone-600 max-w-2xl mx-auto italic">
      "In every walk with nature, one receives far more than he seeks."
    </p>
  </div>

  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
    
    <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-2xl shadow-lg">
       src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800" 
           alt="Mountain landscape" 
           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"{'>'}
      <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end p-6">
        <span className="text-white font-medium">Alpine Serenity</span>
      </div>
    </div>

    <div className="md:row-span-2 group relative overflow-hidden rounded-2xl shadow-lg">
       src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800" 
           alt="Forest sunlight" 
           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"{'>'}
      <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end p-6">
        <span className="text-white font-medium">Deep Woods</span>
      </div>
    </div>

    <div className="group relative overflow-hidden rounded-2xl shadow-lg">
       src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400" 
           alt="Mountain peaks" 
           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"{'>'}
    </div>

    <div className="group relative overflow-hidden rounded-2xl shadow-lg">
       src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=400" 
           alt="Green hills" 
           class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"{'>'}
    </div>

    <div className="md:col-span-2 group relative overflow-hidden rounded-2xl shadow-lg">
       src="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=800" 
           alt="Coastal bridge" 
           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"{'>'}
      <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end p-6">
        <span className="text-white font-medium">Coastal Horizons</span>
      </div>
    </div>

    <div className="group relative overflow-hidden rounded-2xl shadow-lg bg-emerald-800 flex items-center justify-center p-6 text-center">
      <p className="text-emerald-50 font-serif italic text-sm">"Nature never hurries, yet everything is accomplished."</p>
    </div>

  </div>
</div>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        
        
    
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Sajid syed
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, 
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page