import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CustomerMarketplace = ({ user, onLogout }) => {
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Vehicles');

  // Hardcoded for UI demo
  const [activeBookings, setActiveBookings] = useState([
    { id: 'RES-001', make: 'Porsche', model: '911 GT3', dateSpan: 'May 24 - May 28', totalPaid: 1800, status: 'Payment: Successful / Secured' }
  ]);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/cars');
        // Pre-filter to only Available vehicles
        const availableCars = response.data.filter(car => car.status === 'Available');
        setCars(availableCars);
      } catch (error) {
        console.error('Error fetching cars:', error);
      }
    };
    fetchCars();
  }, []);

  const openBookingModal = (car) => {
    setSelectedCar(car);
    setStartDate('');
    setEndDate('');
    setIsBookingModalOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingModalOpen(false);
    setSelectedCar(null);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!startDate || !endDate) {
      alert("Please select both start and end dates.");
      return;
    }
    const days = calculateDays();
    const baseCost = calculateBaseCost();
    const tax = baseCost * 0.10;
    const finalTotal = baseCost + tax;

    const payload = {
      carId: selectedCar._id,
      make: selectedCar.make,
      model: selectedCar.model,
      startDate,
      endDate,
      totalDays: days,
      taxFee: tax.toFixed(2),
      totalCost: finalTotal.toFixed(2)
    };
    alert(`Confirm Booking & Authorize Payment Payload:\n${JSON.stringify(payload, null, 2)}`);
    closeBookingModal();
  };

  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    return diffDays > 0 ? diffDays : 0;
  };

  const calculateBaseCost = () => {
    if (!selectedCar) return 0;
    return calculateDays() * selectedCar.price_per_day;
  };

  const filteredCars = activeCategory === 'All Vehicles' 
    ? cars 
    : cars.filter(c => {
        if (activeCategory === 'Hypercar / Sport') return c.category === 'Sport';
        if (activeCategory === 'Luxury Sedan') return c.category === 'Sedan' || c.category === 'Luxury';
        if (activeCategory === 'Elite SUV') return c.category === 'SUV';
        return c.category === activeCategory;
      });

  return (
    <div className="min-h-screen bg-[#0b0f19] p-4 md:p-8 text-white font-sans w-full max-h-screen overflow-y-auto">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* 1. Header Metrics Bar */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <h1 className="text-4xl font-black text-[#00E5FF] tracking-wider drop-shadow-[0_0_10px_rgba(0,229,255,0.5)] uppercase">
                NEON <span className="text-white">PORTAL</span>
              </h1>
              {onLogout && (
                <button 
                  onClick={onLogout}
                  className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-red-400 border border-slate-700 hover:border-red-400/50 px-3 py-1 rounded transition-colors"
                >
                  Logout
                </button>
              )}
            </div>
            <p className="text-slate-400">
              Welcome back, <span className="text-white font-bold">{user?.full_name || user?.name || 'Driver'}</span>. Retrieve your authorization.
            </p>
          </div>

          <div className="flex gap-4">
            <div className="bg-[#0e131f] border border-slate-800 p-4 rounded-lg flex flex-col min-w-[140px]">
               <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Active Reservations</span>
               <span className="text-2xl font-black text-[#00E5FF] drop-shadow-[0_0_8px_rgba(0,229,255,0.4)]">
                 {activeBookings.length}
               </span>
            </div>
            <div className="bg-[#0e131f] border border-slate-800 p-4 rounded-lg flex flex-col min-w-[140px]">
               <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Drivers License Status</span>
               <span className="text-sm font-bold text-green-400 drop-shadow-[0_0_5px_rgba(74,222,128,0.4)] mt-1 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div> Verified
               </span>
            </div>
            <div className="bg-[#0e131f] border border-slate-800 p-4 rounded-lg flex flex-col min-w-[140px]">
               <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Total Invested</span>
               <span className="text-2xl font-black text-white">$1,800</span>
            </div>
          </div>
        </header>

        {/* 2. Filter & Category Toggle Strip */}
        <div className="flex overflow-x-auto pb-4 gap-3 border-b border-slate-800 scrollbar-hide">
          {['All Vehicles', 'Hypercar / Sport', 'Luxury Sedan', 'Elite SUV', 'Standard'].map(cat => (
             <button
               key={cat}
               onClick={() => setActiveCategory(cat)}
               className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wide transition-all duration-300 ${
                 activeCategory === cat 
                 ? 'bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF] shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                 : 'bg-[#0e131f] text-slate-400 border border-slate-800 hover:border-slate-600'
               }`}
             >
               {cat}
             </button>
          ))}
        </div>

        {/* 3. Available Fleet Inventory Grid */}
        <section>
          <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-3">
             <span className="w-1.5 h-6 bg-[#00E5FF] rounded-r"></span>
             Fleet Authorization
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCars.map((car) => (
              <div 
                key={car._id} 
                className="bg-[#0e131f] border border-slate-800 rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] hover:border-[#00E5FF]/40 group"
              >
                <div className="h-44 bg-[#0b0f19] flex items-center justify-center border-b border-slate-800 relative overflow-hidden p-6 group-hover:bg-[#111928] transition-colors">
                  {/* Stylized Neon Border Wrapper / Icon */}
                  <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,transparent_25%,rgba(0,229,255,0.8)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%,100%_100%] animate-[bg-pan_3s_linear_infinite]"></div>
                  <svg className="w-16 h-16 text-slate-700 group-hover:text-[#00E5FF]/50 transition-colors drop-shadow-[0_0_10px_rgba(0,0,0,1)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                  </svg>
                  <div className="absolute top-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#00E5FF]/30 to-transparent"></div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <div className="mb-4">
                    <h3 className="text-xl font-black text-white leading-tight uppercase tracking-wide">
                      {car.make} <span className="text-[#00E5FF]">{car.model}</span>
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 mb-6">
                     <div className="bg-[#0b0f19] p-2 rounded border border-slate-800">
                        <p className="text-[9px] text-slate-500 uppercase tracking-widest">Year</p>
                        <p className="text-sm font-bold text-white">{car.year}</p>
                     </div>
                     <div className="bg-[#0b0f19] p-2 rounded border border-slate-800">
                        <p className="text-[9px] text-slate-500 uppercase tracking-widest">Class</p>
                        <p className="text-sm font-bold text-[#00E5FF] truncate">{car.category || 'Standard'}</p>
                     </div>
                     <div className="bg-[#0b0f19] p-2 rounded border border-slate-800 col-span-2 flex justify-between items-center">
                        <p className="text-[9px] text-slate-500 uppercase tracking-widest">Plate Tag</p>
                        <p className="text-xs font-mono font-bold text-slate-300 bg-slate-800 px-2 py-0.5 rounded">{car.plate_number || 'UNKNOWN'}</p>
                     </div>
                  </div>
                  
                  <div className="mb-5 mt-auto flex justify-between items-end border-t border-slate-800 pt-4">
                    <div>
                       <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Target Rate</p>
                       <div className="flex items-baseline gap-1">
                         <span className="text-2xl font-black text-white tracking-tight">
                           ${car.price_per_day}
                         </span>
                         <span className="text-[#00E5FF] text-xs font-bold uppercase">/ day</span>
                       </div>
                    </div>
                  </div>

                  <button
                    onClick={() => openBookingModal(car)}
                    className="w-full bg-[#00E5FF] hover:bg-white text-[#0b0f19] font-black py-3 px-4 rounded shadow-[0_0_15px_rgba(0,229,255,0.4)] hover:shadow-[0_0_25px_rgba(0,229,255,0.8)] transition-all duration-300 focus:outline-none uppercase text-sm tracking-widest"
                  >
                    Rent This Vehicle
                  </button>
                </div>
              </div>
            ))}
            
            {filteredCars.length === 0 && (
              <div className="col-span-full py-20 flex flex-col items-center justify-center border border-dashed border-slate-800 rounded-lg bg-[#0e131f]/50">
                <span className="text-4xl mb-4">🛸</span>
                <p className="text-slate-400 font-bold tracking-widest uppercase">System: No vehicles match criteria</p>
              </div>
            )}
          </div>
        </section>

        {/* 5. 'My Active Bookings' Row */}
        <section className="mb-10 pb-10">
          <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-3">
             <span className="w-1.5 h-6 bg-[#00E5FF] rounded-r"></span>
             My Active Bookings
          </h2>
          <div className="bg-[#0e131f] border border-slate-800 rounded-lg overflow-hidden flex flex-col">
             <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                 <thead>
                   <tr className="bg-[#0b0f19] border-b border-slate-800 text-[10px] text-slate-500 uppercase tracking-widest">
                     <th className="p-4 font-bold">Booking Ref</th>
                     <th className="p-4 font-bold">Vehicle</th>
                     <th className="p-4 font-bold">Reserved Span</th>
                     <th className="p-4 font-bold">Total Paid</th>
                     <th className="p-4 font-bold">Protocol Status</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-800/50">
                    {activeBookings.map((bk) => (
                      <tr key={bk.id} className="hover:bg-slate-800/20 transition-colors">
                        <td className="p-4 py-5 font-mono text-xs font-bold text-slate-400">{bk.id}</td>
                        <td className="p-4 font-bold text-white">{bk.make} <span className="text-[#00E5FF]">{bk.model}</span></td>
                        <td className="p-4 text-sm text-slate-300">{bk.dateSpan}</td>
                        <td className="p-4 font-black">${bk.totalPaid}</td>
                        <td className="p-4">
                           <span className="inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded shadow-[0_0_10px_rgba(74,222,128,0.2)]">
                             <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div> {bk.status}
                           </span>
                        </td>
                      </tr>
                    ))}
                 </tbody>
               </table>
             </div>
          </div>
        </section>

      </div>

      {/* 4. Interactive Rental Date Picker Modal */}
      {isBookingModalOpen && selectedCar && (
        <div className="fixed inset-0 bg-[#0b0f19]/95 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-[#0e131f] border border-slate-700 rounded-lg shadow-[0_0_50px_rgba(0,0,0,1)] w-full max-w-lg relative overflow-hidden">
             {/* Neon top border */}
             <div className="absolute top-0 left-0 right-0 h-1 bg-[#00E5FF] shadow-[0_0_15px_#00E5FF]"></div>

            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h2 className="text-xl font-black text-white uppercase tracking-wider flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00E5FF] animate-pulse shadow-[0_0_8px_#00E5FF]"></span>
                Initialize Contract
              </h2>
              <button 
                onClick={closeBookingModal}
                className="text-slate-500 hover:text-[#00E5FF] transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            
            <form onSubmit={handleBookingSubmit} className="p-6">
              <div className="mb-6 bg-[#0b0f19] border border-slate-800 rounded p-5 flex justify-between items-center">
                 <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1.5">Selected Asset</p>
                    <p className="font-black text-white text-lg">{selectedCar.make} {selectedCar.model}</p>
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1.5">Base Rate</p>
                    <p className="font-black text-[#00E5FF] text-xl">${selectedCar.price_per_day}/d</p>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-5 mb-8">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">Start Date</label>
                  <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                    className="w-full bg-[#0b0f19] border border-slate-700 rounded px-4 py-3 text-white focus:outline-none focus:border-[#00E5FF] focus:ring-1 focus:ring-[#00E5FF] transition-all font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">End Date</label>
                  <input 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    min={startDate}
                    required
                    className="w-full bg-[#0b0f19] border border-slate-700 rounded px-4 py-3 text-white focus:outline-none focus:border-[#00E5FF] focus:ring-1 focus:ring-[#00E5FF] transition-all font-mono"
                  />
                </div>
              </div>

              <div className="bg-[#0b0f19] border border-slate-800 rounded p-5 mb-8 relative">
                <h4 className="text-[#00E5FF] text-[10px] uppercase tracking-widest font-bold mb-4 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  Live Invoice Summary
                </h4>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-slate-400 text-sm">
                    <span>Duration Target:</span>
                    <span className="text-white font-bold">{calculateDays()} days</span>
                  </div>
                  <div className="flex justify-between text-slate-400 text-sm">
                    <span>Subtotal:</span>
                    <span className="text-white font-mono">${calculateBaseCost().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400 text-sm pb-3 border-b border-slate-800">
                    <span>Insurance / Tax (10%):</span>
                    <span className="text-white font-mono">${(calculateBaseCost() * 0.10).toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-white pt-2">
                    <span className="font-bold uppercase tracking-wide text-xs">Total Authorized Cost:</span>
                    <span className="text-2xl font-black text-[#00E5FF] drop-shadow-[0_0_8px_rgba(0,229,255,0.6)]">
                      ${(calculateBaseCost() * 1.10).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={closeBookingModal}
                  className="w-1/3 py-3 rounded text-sm text-slate-400 hover:text-white border border-transparent hover:border-slate-700 bg-transparent hover:bg-slate-800 transition-all font-bold uppercase tracking-wider"
                >
                  Abort
                </button>
                <button
                  type="submit"
                  className="w-2/3 bg-[#00E5FF] text-[#0b0f19] font-black uppercase tracking-widest text-sm py-3 rounded shadow-[0_0_20px_rgba(0,229,255,0.5)] hover:shadow-[0_0_30px_rgba(0,229,255,0.9)] hover:bg-white transition-all duration-300"
                >
                  Confirm Booking & Authorize Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerMarketplace;
