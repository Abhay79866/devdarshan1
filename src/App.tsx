/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function App() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark font-body text-slate-900 dark:text-slate-100 antialiased selection:bg-primary selection:text-white">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/20 bg-background-light/95 backdrop-blur-md px-10 py-4 shadow-sm dark:bg-background-dark/95 dark:border-white/10">
        <div className="flex items-center gap-3">
          <div className="size-8 text-primary">
            <span className="material-symbols-outlined !text-4xl">temple_hindu</span>
          </div>
          <h2 className="text-maroon dark:text-primary text-2xl font-bold font-display tracking-tight leading-tight">
            DevDarshan
          </h2>
        </div>
        <nav className="hidden md:flex flex-1 justify-end gap-8 items-center">
          <div className="flex items-center gap-8">
            <a href="#" className="text-slate-700 dark:text-slate-200 hover:text-primary text-sm font-semibold leading-normal transition-colors">Home</a>
            <a href="#" className="text-slate-700 dark:text-slate-200 hover:text-primary text-sm font-semibold leading-normal transition-colors">Yatras</a>
            <a href="#" className="text-slate-700 dark:text-slate-200 hover:text-primary text-sm font-semibold leading-normal transition-colors">Destinations</a>
            <a href="#" className="text-slate-700 dark:text-slate-200 hover:text-primary text-sm font-semibold leading-normal transition-colors">About Us</a>
            <a href="#" className="text-slate-700 dark:text-slate-200 hover:text-primary text-sm font-semibold leading-normal transition-colors">Contact</a>
          </div>
          <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary hover:bg-primary/90 text-white text-sm font-bold leading-normal tracking-wide shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
            <span className="truncate">Book Now</span>
          </button>
        </nav>
        <div className="md:hidden text-slate-700 dark:text-white">
          <span className="material-symbols-outlined">menu</span>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative w-full">
        <div 
          className="flex min-h-[600px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-center justify-center p-4 relative"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCQFOSJh6_2HPv9EqofPATLzmGaKHBJhpT2NHdF-5TYKmc-8SlUdbp6ZW1vOO4vDcNVpxh1f6FtI3kQ15KB5jlcPWGmIL1yIb3yDKvW9xTCGjEcanNbSR3LIcG31M8dFO4wU0gUeCSMYXUVDgZTPtbjhPfQZ2VXwCV7IIHudIYOAEOYU7PbesABcdypmV9jPY_Py_oLx-LD8p04fMKWJx3zyfTJtXn577xFGU8p7Z_wAhXgZx3yMgV1TPT9eaeJjIgsor7r_mDpcA")`
          }}
        >
          <div className="flex flex-col gap-4 text-center z-10 max-w-4xl mt-10">
            <h1 className="text-white text-5xl md:text-7xl font-display font-black leading-tight drop-shadow-lg">
              Experience the Divine
            </h1>
            <h2 className="text-white/90 text-lg md:text-xl font-light font-body max-w-2xl mx-auto drop-shadow-md">
              Embark on a sacred journey to the holiest pilgrimages of India. Rediscover your inner peace.
            </h2>
          </div>

          {/* Search Widget */}
          <div className="w-full max-w-[900px] mt-8 z-10 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl">
            <div className="bg-white dark:bg-background-dark rounded-xl p-2 flex flex-col md:flex-row shadow-sm divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-700">
              {/* Destination Input */}
              <div className="flex-1 flex items-center px-4 py-3">
                <span className="material-symbols-outlined text-primary mr-3">temple_buddhist</span>
                <div className="flex flex-col w-full">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Destination</label>
                  <input 
                    className="w-full bg-transparent border-none p-0 text-slate-900 dark:text-slate-100 font-semibold focus:ring-0 focus:outline-none placeholder:text-slate-300" 
                    placeholder="Where do you want to go?" 
                    type="text" 
                  />
                </div>
              </div>
              {/* Date Input */}
              <div className="flex-1 flex items-center px-4 py-3">
                <span className="material-symbols-outlined text-primary mr-3">calendar_month</span>
                <div className="flex flex-col w-full">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Date</label>
                  <input 
                    className="w-full bg-transparent border-none p-0 text-slate-900 dark:text-slate-100 font-semibold focus:ring-0 focus:outline-none placeholder:text-slate-300" 
                    placeholder="Add dates" 
                    type="text" 
                  />
                </div>
              </div>
              {/* Pilgrims Input */}
              <div className="flex-1 flex items-center px-4 py-3">
                <span className="material-symbols-outlined text-primary mr-3">groups</span>
                <div className="flex flex-col w-full">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Pilgrims</label>
                  <input 
                    className="w-full bg-transparent border-none p-0 text-slate-900 dark:text-slate-100 font-semibold focus:ring-0 focus:outline-none placeholder:text-slate-300" 
                    placeholder="Add guests" 
                    type="number" 
                  />
                </div>
              </div>
              {/* Search Button */}
              <div className="p-2 flex items-center">
                <button className="w-full md:w-auto h-full min-h-[48px] px-8 bg-primary hover:bg-maroon text-white rounded-lg font-bold transition-all duration-300 shadow-md flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">search</span>
                  <span>Find Yatra</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-primary/10 border-b border-primary/20 dark:bg-slate-900 dark:border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-around gap-8 py-10 px-6">
          <div className="flex flex-col items-center text-center">
            <div className="text-maroon dark:text-primary text-4xl font-display font-bold">50k+</div>
            <div className="text-slate-600 dark:text-slate-400 font-medium uppercase tracking-wider text-xs mt-1">Happy Pilgrims</div>
          </div>
          <div className="w-px h-16 bg-primary/20 hidden md:block dark:bg-slate-700"></div>
          <div className="flex flex-col items-center text-center">
            <div className="text-maroon dark:text-primary text-4xl font-display font-bold">100+</div>
            <div className="text-slate-600 dark:text-slate-400 font-medium uppercase tracking-wider text-xs mt-1">Sacred Destinations</div>
          </div>
          <div className="w-px h-16 bg-primary/20 hidden md:block dark:bg-slate-700"></div>
          <div className="flex flex-col items-center text-center">
            <div className="text-maroon dark:text-primary text-4xl font-display font-bold">10+</div>
            <div className="text-slate-600 dark:text-slate-400 font-medium uppercase tracking-wider text-xs mt-1">Years of Service</div>
          </div>
          <div className="w-px h-16 bg-primary/20 hidden md:block dark:bg-slate-700"></div>
          <div className="flex flex-col items-center text-center">
            <div className="text-maroon dark:text-primary text-4xl font-display font-bold">4.9</div>
            <div className="text-slate-600 dark:text-slate-400 font-medium uppercase tracking-wider text-xs mt-1">Average Rating</div>
          </div>
        </div>
      </div>

      {/* Yatra Selections */}
      <div className="py-20 px-6 md:px-20 max-w-[1400px] mx-auto w-full">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Sacred Journeys</span>
          <h2 className="text-maroon dark:text-white text-4xl md:text-5xl font-display font-bold mt-3">Popular Yatra Selections</h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-6 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-2xl hover:border-primary/30 transition-all duration-300 flex flex-col">
            <div className="relative h-64 overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{
                  backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCdZRUOKB73wct10Oj0WJufvUrAKkwXHl2vSOn6YCVGkL88ZWpsVejz02iSC07NmQmnlT6Km5aHtGfEwnxZHEBNlaARrLPuKORMCtf-SY2DQR7Pz_m6cROs_QMMU-qKv-TBedG9YYjNEO2OcEIrB9tdqBd1TinkiR2i4-2Eud4sEAldHF9HG8N1nrPQDwvhSVavCaSFI023eS0eZrWgjS0gUsUiMI0TOnfhCcE2kTaYkJq4e60tY6FavuIIlGZQlxY9sJF-rZIplw")`
                }}
              ></div>
              <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-maroon shadow-sm">
                7 Days
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-2">Kashi Vishwanath Yatra</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">Experience the spiritual capital of India, Varanasi, and seek blessings at the ancient Kashi Vishwanath temple.</p>
              <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase">Starting from</p>
                  <p className="text-lg font-bold text-primary">₹15,000 <span className="text-xs text-slate-400 font-normal">/person</span></p>
                </div>
                <button className="px-4 py-2 bg-transparent border border-maroon text-maroon hover:bg-maroon hover:text-white dark:border-primary dark:text-primary dark:hover:bg-primary dark:hover:text-slate-900 rounded-lg font-semibold text-sm transition-colors">
                  Explore Itinerary
                </button>
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-2xl hover:border-primary/30 transition-all duration-300 flex flex-col">
            <div className="relative h-64 overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{
                  backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDt_v_UplRiOTyDZ0fUpkXdZUKDcFKUeI2Gm9obZnZmLv1EYHoGxKUsP1yq8jw4gGnfX49227lPrZiJrMXSKpDSbeQUUyub12bYJwimgtkP3OEvAsGRbFvGb0oBj0fwzTo6WgtA9gfHVQHY5v6jDkAibrDlVZk9R6VQ5UVCwzf65zCllOiHVJjOJ03NuA4TX5do58afHIXO2H9bl6dH_lFAcG4cA7OXw7gcywsj0Art820JEpv7ME2LfqEQABLIqt9PJ0yl5wlEEg")`
                }}
              ></div>
              <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-maroon shadow-sm">
                3 Days
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-2">Ayodhya Ram Mandir</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">Visit the birthplace of Lord Rama. Witness the grandeur of the newly built Ram Mandir and the Saryu river aarti.</p>
              <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase">Starting from</p>
                  <p className="text-lg font-bold text-primary">₹12,000 <span className="text-xs text-slate-400 font-normal">/person</span></p>
                </div>
                <button className="px-4 py-2 bg-transparent border border-maroon text-maroon hover:bg-maroon hover:text-white dark:border-primary dark:text-primary dark:hover:bg-primary dark:hover:text-slate-900 rounded-lg font-semibold text-sm transition-colors">
                  Explore Itinerary
                </button>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-2xl hover:border-primary/30 transition-all duration-300 flex flex-col">
            <div className="relative h-64 overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{
                  backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBuMjYdAKUr5CDy3RVG8IDiHT-9fn97iCD8OijuvrZS3S4_cmjZl0ArJdi_xLiZDthylRjmCwrSuYop1KCI1HSF5VlWODuZvkYVXlCg_E1Npjp2OZrENHPQwV5bWil4gojvRf07iFzuXhGb2uvy4IGavPjk6fBuCacXRV0Dt7esRBGI14yyKWTR9hZU8c3_c4oE67J9t80m_v6K2p2x0rjL2B3TzAABOHXExSUEWRA6opEa8g345IQNlMCg4Fzb-mOnzlch0m7CZw")`
                }}
              ></div>
              <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-maroon shadow-sm">
                4 Days
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-2">Mathura Vrindavan</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">Immerse yourself in the land of Krishna. Visit temples, ghats, and experience the divine Leela of the Lord.</p>
              <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase">Starting from</p>
                  <p className="text-lg font-bold text-primary">₹10,000 <span className="text-xs text-slate-400 font-normal">/person</span></p>
                </div>
                <button className="px-4 py-2 bg-transparent border border-maroon text-maroon hover:bg-maroon hover:text-white dark:border-primary dark:text-primary dark:hover:bg-primary dark:hover:text-slate-900 rounded-lg font-semibold text-sm transition-colors">
                  Explore Itinerary
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Moments of Faith Gallery */}
      <div className="bg-white py-20 dark:bg-slate-900">
        <div className="px-6 md:px-20 max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Gallery</span>
              <h2 className="text-maroon dark:text-white text-4xl font-display font-bold mt-2">Moments of Faith</h2>
            </div>
            <button className="flex items-center gap-2 text-maroon dark:text-primary font-semibold hover:gap-4 transition-all">
              View All Gallery <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[500px]">
            <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden relative group">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMddPczYk7o9h1rWGdOpKvuZoBXaK1w9le5LyMww0A62tJ0MlgMih2OgLbo9QOj03sMHrgMT-gvwpNjIsEDhj49-KgzA79Da8OK2tEf6p5Hnpj8_f9FhJB--TW4iA1XVQdIFpRFHHY_O-Kf8WVR0i40jXIXb9EoNlxjGp_-IN5SG_s6XqVkNkoqAhHSXBGYDfGZz8UydjQ-MYm_2Gw0KjzBJvt3V_4cdxZ2AS_8l6qDMZXa4-dkI_hR4ge_Oz05Xv5aly-rz0MDQ" alt="Devotee praying with hands folded near river" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-medium">Morning Prayers at Ghat</p>
              </div>
            </div>
            <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden relative group">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOAVDknYbD1XLrc8HK9zqHbvv3Ytvj4rLdZR7pccN93D4YyDWRCGPyVnu2je16w_ty-uMx4z0Sd1EYDiVy1BkVU7MKlvcuM6ldvEvOzK-Gv4OV1yFBmcc6EfVuqzHxY8NVn3n6qg7fdttpUNOB6puKBaGXrskuxPrvcHWUtwF4GBlEUtDOGqFChqNR80cYOG-ZO9xzXRWNTp9fZH2qyfdHxQsHjGDGSGIzPUMDO2Bl74Ls7fP7jXwVMRSGAfRHWClormnTgW1m8w" alt="Close up of Diya lamps" />
            </div>
            <div className="col-span-1 row-span-2 rounded-2xl overflow-hidden relative group">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKDX2Y6ODxBjsKCgBH35r5YSMD4e7Ttgo3ndesZHkp9SZxU1gMdOYGvDgEd5u9kMoRLbOzLd86rG4JYCVoUYLw40aAg2lJhz0o72X9XYNZb35dlj3xCQ9llC-HWIwHX7RXIjInuvJVuUyV23N4feic99qPUrUpdaKpoSTBI19TeQVd4yWs8BFyKLV66ynE8DyCJfmEuEHIftNU2QuUh2eL84HblJQXjhpxSRYwSHImiTVkwhajERk7tbCr2aBdAuswdLubMmCaWg" alt="Sadhu sitting in meditation" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-medium">Ascetic Life</p>
              </div>
            </div>
            <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden relative group">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNXknvtsssTjJj-EATvk-9c0F2HA-TlWeF1P_VKNswXZzSZHWNNBF-sYQ0bReCz6CR7h__7H0mGnRl5wM_GW36KdzzocfQDcDkF9zWrPaU0RkRc21paQFTyf7T5p-RNUzOLJCn1HDZWUae3WG9U183lCswN7L58t7VEoAeAThJa3Vszrq7pzKRZxMmsHJEnpGPql2VhMdIihDlpiCTyZaKBDLK23n96wtE_o25pLH6ugXSIQbblEiyVIAC2T0YDdH-Z_aqGQxBCg" alt="Golden Temple detail view" />
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Slider */}
      <div className="py-20 px-6 md:px-20 max-w-[1400px] mx-auto bg-primary/5 dark:bg-slate-800/50 rounded-3xl my-10">
        <div className="text-center mb-12">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Testimonials</span>
          <h2 className="text-maroon dark:text-white text-3xl md:text-4xl font-display font-bold mt-2">What Our Pilgrims Say</h2>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          {/* Review 1 */}
          <div className="flex-1 bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex text-primary mb-4">
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 italic mb-6">"The arrangement for the Kashi Yatra was impeccable. My parents were very comfortable throughout the journey. Highly recommended for senior citizens."</p>
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full bg-slate-200 overflow-hidden">
                <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyrfOeIAVWfjyjugTvdkqfoHcodTqgpyLbmQd8ZelTtRo2e1L5jLH7ZO6HWukGaNIrSASpi_p3zngeuuz5nUP7UMYtsFe72aY7mdYH-K723N1QJ4l1H2JvnrqQdAPYqaf3ierdQEtLQKsXfxpR0LXKBGse3LlGBfgz4OzfhWHh-lV-8qKMaX7JgDCFW5_JFoL2R7dwPJ1ibDjcUA85pl9AB2GjqoCsO_R12w9iHDHd1PCFF218cO43JjTw66p7nGOSfAcPG4b1QA" alt="Portrait of Rahul Sharma" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Rahul Sharma</p>
                <p className="text-xs text-slate-500">Delhi, India</p>
              </div>
            </div>
          </div>
          {/* Review 2 */}
          <div className="flex-1 bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex text-primary mb-4">
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star_half</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 italic mb-6">"DevDarshan truly understands the essence of a spiritual journey. The guide was knowledgeable and the darshan was smooth despite the crowd."</p>
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full bg-slate-200 overflow-hidden">
                <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdsBNZHi3vIVvFql8Ordsx6hYbt3RyODM7eSBWZuvlD6XUbKXHRt73SC10yp--IGFbe4gG2tJbSTaSG24yBflIwb2_9fBuWfHmG8NgB94xMQRrvvGr8UT6lvCste2pvkY9vmwXhU3uHc_8gegT6i5KLeOPquBkwYMcfWlThnG0u9d6sDBvXooH6iw-8jO9Ch5-xKZ8EhgXgqRuLYtLBwqC7ROckJMyEOKUev6QYN4KkMlxejLUU2z8n2AqflEEQWSALICMhu6iNA" alt="Portrait of Priya Singh" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Priya Singh</p>
                <p className="text-xs text-slate-500">Mumbai, India</p>
              </div>
            </div>
          </div>
          {/* Review 3 */}
          <div className="flex-1 bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex text-primary mb-4">
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star</span>
              <span className="material-symbols-outlined text-sm">star</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 italic mb-6">"Booking the Chardham Yatra with them was the best decision. Everything from hotels to food was Satvik and clean. Jai Bhole Nath!"</p>
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full bg-slate-200 overflow-hidden">
                <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBT6_LzRhZXWdUDv0HnIiplT8qBapvsCqaErtDg3edQLLRyYOjhBIQ3MF6M9AIOm-snt58LpUDaF5vU8uEqDm6p8mJ-J6QfGu2I2gtbSDsNKOBik4LGpjU040LSK19CQ-f38yZUqD3G-9FTwU372AYSASDQd9sN8n7yctbknyGoks4nKClOs4exvivW-cOmmtbiz5EjSenugzTG2Jl6-8b6tmLUvSF1wsX3Rts0igWDSWvNNyxc6crsYixj9bDfCTwJLlywC01Fsw" alt="Portrait of Amit Verma" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Amit Verma</p>
                <p className="text-xs text-slate-500">Bangalore, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-maroon dark:bg-black py-20 text-white relative overflow-hidden">
        {/* Decorative Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-10" 
          style={{
            backgroundImage: 'radial-gradient(#ff9933 1px, transparent 1px)', 
            backgroundSize: '20px 20px'
          }}
        ></div>
        <div className="px-6 md:px-20 max-w-[1200px] mx-auto relative z-10">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1 space-y-6">
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Get in Touch</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">Plan Your Sacred Journey With Us</h2>
              <p className="text-slate-200 text-lg max-w-md">Have questions about a Yatra? Need a customized itinerary? Fill out the form and our spiritual travel experts will guide you.</p>
              <div className="flex flex-col gap-4 mt-8">
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-full bg-white/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-300 uppercase">Call Us</p>
                    <p className="font-semibold">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-full bg-white/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-300 uppercase">Email Us</p>
                    <p className="font-semibold">namaste@devdarshan.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full bg-white dark:bg-slate-900 rounded-2xl p-8 text-slate-900 dark:text-white shadow-2xl">
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase text-slate-500">Name</label>
                    <input className="w-full bg-slate-50 border-slate-200 rounded-lg focus:ring-primary focus:border-primary dark:bg-slate-800 dark:border-slate-700 p-3" placeholder="Your Name" type="text" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase text-slate-500">Phone</label>
                    <input className="w-full bg-slate-50 border-slate-200 rounded-lg focus:ring-primary focus:border-primary dark:bg-slate-800 dark:border-slate-700 p-3" placeholder="Mobile Number" type="tel" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-500">Email</label>
                  <input className="w-full bg-slate-50 border-slate-200 rounded-lg focus:ring-primary focus:border-primary dark:bg-slate-800 dark:border-slate-700 p-3" placeholder="Your Email Address" type="email" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-slate-500">Message</label>
                  <textarea className="w-full bg-slate-50 border-slate-200 rounded-lg focus:ring-primary focus:border-primary dark:bg-slate-800 dark:border-slate-700 p-3" placeholder="Tell us about your travel plans..." rows={4}></textarea>
                </div>
                <button className="w-full py-3 bg-primary hover:bg-orange-600 text-white font-bold rounded-lg shadow-lg transition-colors mt-2" type="button">
                  Send Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-background-dark text-white pt-16 pb-8 border-t border-white/10">
        <div className="px-6 md:px-20 max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-primary text-3xl">temple_hindu</span>
                <h2 className="text-2xl font-bold font-display">DevDarshan</h2>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">Connecting devotees to the divine. We simplify your spiritual journey so you can focus on your connection with the Almighty.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold font-display mb-4 text-primary">Quick Links</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Yatras</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold font-display mb-4 text-primary">Top Destinations</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-primary transition-colors">Varanasi</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Rishikesh</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Ayodhya</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Tirupati</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold font-display mb-4 text-primary">Newsletter</h4>
              <p className="text-slate-400 text-xs mb-3">Subscribe for spiritual updates and offers.</p>
              <div className="flex">
                <input className="bg-white/5 border-white/10 rounded-l-lg text-sm w-full focus:ring-primary focus:border-primary p-2" placeholder="Email" type="text" />
                <button className="bg-primary hover:bg-orange-600 px-4 rounded-r-lg text-white">
                  <span className="material-symbols-outlined text-sm">send</span>
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-xs">© 2023 DevDarshan. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><span className="material-symbols-outlined text-lg">public</span></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><span className="material-symbols-outlined text-lg">share</span></a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a href="#" className="fixed bottom-8 right-8 z-50 bg-[#25D366] hover:bg-[#20b85c] text-white p-3 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center h-14 w-14 group">
        <span className="material-symbols-outlined text-3xl">chat</span>
        <span className="absolute right-16 bg-white text-slate-900 text-xs font-bold px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Chat with us</span>
      </a>
    </div>
  );
}
