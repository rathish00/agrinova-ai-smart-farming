import React, { useState } from "react";
import { 
  Tractor, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  Star, 
  Filter, 
  Calendar, 
  Plus, 
  CheckCircle2, 
  X, 
  FileText, 
  Clock,
  Sparkles,
  Info
} from "lucide-react";
import confetti from "canvas-confetti";
import { MachineryListing } from "../types/farming.ts";
import { MACHINERY_CATALOG } from "../data/mockData.ts";

interface MachineryMarketplaceProps {
  currentLang?: string;
}

export const MachineryMarketplace: React.FC<MachineryMarketplaceProps> = ({ currentLang = "en" }) => {
  const [machineryList, setMachineryList] = useState<MachineryListing[]>(MACHINERY_CATALOG);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [maxDistanceKm, setMaxDistanceKm] = useState<number>(30);
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [withOperatorFilter, setWithOperatorFilter] = useState<boolean>(false);

  // Booking Modal
  const [bookingMachine, setBookingMachine] = useState<MachineryListing | null>(null);
  const [bookingStartDate, setBookingStartDate] = useState<string>("2026-08-23");
  const [bookingDurationDays, setBookingDurationDays] = useState<number>(2);
  const [estimatedAcreage, setEstimatedAcreage] = useState<number>(8);
  const [needDelivery, setNeedDelivery] = useState<boolean>(true);
  const [isBookingConfirmed, setIsBookingConfirmed] = useState<boolean>(false);

  // List New Machine Modal
  const [isListingModalOpen, setIsListingModalOpen] = useState<boolean>(false);
  const [newMachineForm, setNewMachineForm] = useState({
    name: "",
    category: "Tractor" as MachineryListing["category"],
    model: "",
    hpOrCapacity: "",
    ownerName: "Your Farm (Owner)",
    ownerPhone: "+1 (555) 902-8812",
    locationArea: "Local Farm District",
    hourlyRate: 35,
    dailyRate: 240,
    perAcreRate: 20,
    withOperator: true,
    specs: "4WD Diesel, 3-Point Hitch",
    description: "",
  });

  const categories = [
    "All",
    "Tractor",
    "Drone Sprayer",
    "Harvester",
    "Land Leveler",
    "Tillage/Rotavator",
    "Seeder/Transplanter"
  ];

  // Filter listings
  const filteredMachinery = machineryList.filter((m) => {
    if (selectedCategory !== "All" && m.category !== selectedCategory) return false;
    if (m.distanceKm > maxDistanceKm) return false;
    if (onlyAvailable && !m.availableNow) return false;
    if (withOperatorFilter && !m.withOperator) return false;
    return true;
  });

  const handleOpenBooking = (machine: MachineryListing) => {
    setBookingMachine(machine);
    setIsBookingConfirmed(false);
  };

  const handleConfirmBooking = () => {
    setIsBookingConfirmed(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: MachineryListing = {
      id: `user-mach-${Date.now()}`,
      name: newMachineForm.name || "Custom Farm Equipment",
      category: newMachineForm.category,
      model: newMachineForm.model || "2025 Edition",
      hpOrCapacity: newMachineForm.hpOrCapacity || "65 HP",
      ownerName: newMachineForm.ownerName,
      ownerPhone: newMachineForm.ownerPhone,
      distanceKm: 0.5,
      locationArea: newMachineForm.locationArea,
      hourlyRate: newMachineForm.hourlyRate,
      dailyRate: newMachineForm.dailyRate,
      perAcreRate: newMachineForm.perAcreRate,
      currency: "$",
      rating: 5.0,
      reviewCount: 1,
      verifiedOwner: true,
      withOperator: newMachineForm.withOperator,
      fuelIncluded: false,
      availableNow: true,
      specs: newMachineForm.specs.split(",").map((s) => s.trim()),
      imageUrl: "https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=800&q=80",
      description: newMachineForm.description || "Freshly listed tractor ready for local farm field work.",
    };

    setMachineryList([newEntry, ...machineryList]);
    setIsListingModalOpen(false);
    confetti({ particleCount: 50, spread: 60 });
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider">
            <Tractor className="w-3.5 h-3.5" />
            Peer-to-Peer Heavy Machinery Sharing
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100">
            Neighbor Farm Equipment & Machinery Rental
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Eliminate high equipment capital costs by renting heavy tractors, spray drones, combine harvesters, and laser land levelers directly from verified local neighbor farmers within your radius.
          </p>
        </div>

        <button
          onClick={() => setIsListingModalOpen(true)}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold py-3 px-5 rounded-xl shadow-md transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          List My Idle Machine
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Distance Slider & Quick Toggles */}
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Radius:</span>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={maxDistanceKm}
                onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
                className="w-24 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <span className="font-mono font-bold text-emerald-400">{maxDistanceKm} km</span>
            </div>

            <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="rounded text-emerald-500 focus:ring-0 bg-slate-950 border-slate-700"
              />
              Available Now
            </label>

            <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={withOperatorFilter}
                onChange={(e) => setWithOperatorFilter(e.target.checked)}
                className="rounded text-emerald-500 focus:ring-0 bg-slate-950 border-slate-700"
              />
              Operator Included
            </label>
          </div>
        </div>
      </div>

      {/* Machinery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMachinery.map((mach) => (
          <div
            key={mach.id}
            className="bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-xl overflow-hidden shadow-sm flex flex-col transition group"
          >
            {/* Machine Image & Status Badges */}
            <div className="relative aspect-16/10 bg-slate-950 overflow-hidden">
              <img
                src={mach.imageUrl}
                alt={mach.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className="bg-slate-900/90 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-md border border-slate-700">
                  {mach.category}
                </span>
                {mach.withOperator && (
                  <span className="bg-emerald-950/90 text-emerald-300 text-[11px] font-semibold px-2.5 py-0.5 rounded-md border border-emerald-700">
                    Driver Included
                  </span>
                )}
              </div>
              <div className="absolute bottom-3 right-3 bg-slate-950/90 backdrop-blur-xs text-slate-200 text-xs px-2.5 py-1 rounded-md border border-slate-800 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>{mach.distanceKm} km away</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-white leading-snug group-hover:text-emerald-300 transition">
                    {mach.name}
                  </h3>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-semibold shrink-0">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {mach.rating} <span className="text-slate-500 font-normal">({mach.reviewCount})</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 line-clamp-2">
                  {mach.description}
                </p>

                {/* Specs Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {mach.specs.slice(0, 3).map((spec, i) => (
                    <span
                      key={i}
                      className="bg-slate-950 text-slate-300 text-[10px] px-2 py-0.5 rounded border border-slate-850"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Owner Info & Pricing */}
              <div className="space-y-3 pt-3 border-t border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-slate-200 font-medium">{mach.ownerName}</span>
                  </span>
                  <span>{mach.locationArea}</span>
                </div>

                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-lg font-bold text-white font-mono">
                      ${mach.dailyRate}
                    </span>
                    <span className="text-xs text-slate-400"> / Day</span>
                    {mach.perAcreRate && (
                      <span className="text-xs text-emerald-400 block font-mono">
                        or ${mach.perAcreRate}/acre
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleOpenBooking(mach)}
                    className="py-2 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-xs transition cursor-pointer"
                  >
                    Instant Book
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMachinery.length === 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center text-slate-400 space-y-2">
          <Tractor className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="text-base font-semibold text-slate-200">No machinery matching your filter radius</h3>
          <p className="text-xs">Try extending your radius to 50 km or clearing category filters.</p>
        </div>
      )}

      {/* Booking Modal with Digital Lease Agreement */}
      {bookingMachine && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-5 text-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Tractor className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">Equipment Rental Reservation</h3>
              </div>
              <button
                onClick={() => setBookingMachine(null)}
                className="text-slate-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!isBookingConfirmed ? (
              <div className="space-y-4 text-xs">
                <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2">
                  <div className="flex justify-between">
                    <span className="font-bold text-sm text-white">{bookingMachine.name}</span>
                    <span className="text-emerald-400 font-mono font-bold">${bookingMachine.dailyRate} / Day</span>
                  </div>
                  <p className="text-slate-400">{bookingMachine.hpOrCapacity} • {bookingMachine.specs.join(" • ")}</p>
                  <div className="text-slate-300 pt-1">
                    <strong>Equipment Owner:</strong> {bookingMachine.ownerName} ({bookingMachine.ownerPhone})
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Start Date</label>
                    <input
                      type="date"
                      value={bookingStartDate}
                      onChange={(e) => setBookingStartDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-medium mb-1">Rental Duration (Days)</label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={bookingDurationDays}
                      onChange={(e) => setBookingDurationDays(Number(e.target.value) || 1)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Estimated Field Acreage</label>
                  <input
                    type="number"
                    min="1"
                    value={estimatedAcreage}
                    onChange={(e) => setEstimatedAcreage(Number(e.target.value) || 1)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>

                <label className="flex items-center gap-2 text-slate-300 cursor-pointer bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <input
                    type="checkbox"
                    checked={needDelivery}
                    onChange={(e) => setNeedDelivery(e.target.checked)}
                    className="rounded text-emerald-500 focus:ring-0 bg-slate-900 border-slate-700"
                  />
                  <span>Request low-bed trailer delivery to farm boundary (+$40)</span>
                </label>

                {/* Total Cost calculation */}
                <div className="bg-emerald-950/40 border border-emerald-800/60 p-4 rounded-lg space-y-1.5">
                  <div className="flex justify-between text-slate-300">
                    <span>Base Daily Rental ({bookingDurationDays} days):</span>
                    <span className="font-mono">${bookingMachine.dailyRate * bookingDurationDays}</span>
                  </div>
                  {needDelivery && (
                    <div className="flex justify-between text-slate-300">
                      <span>Trailer Transport Surcharge:</span>
                      <span className="font-mono">+$40</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-emerald-800/60">
                    <span>Estimated Total:</span>
                    <span className="font-mono text-emerald-300">
                      ${bookingMachine.dailyRate * bookingDurationDays + (needDelivery ? 40 : 0)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleConfirmBooking}
                  className="w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Sign Digital Agreement & Confirm Booking
                </button>
              </div>
            ) : (
              /* Confirmation Screen */
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-white">Booking Confirmed & Lease Generated!</h4>
                  <p className="text-xs text-slate-300">
                    Booking Ref: <span className="font-mono text-emerald-400">#AGRI-LEASE-7729</span>
                  </p>
                </div>
                <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-left text-xs space-y-2">
                  <div className="text-slate-300">
                    <strong>Owner Contact:</strong> {bookingMachine.ownerName} at {bookingMachine.ownerPhone}
                  </div>
                  <div className="text-slate-300">
                    <strong>Scheduled Arrival:</strong> {bookingStartDate} at 07:00 AM
                  </div>
                  <div className="text-slate-400 text-[11px]">
                    The owner has been notified via SMS. Digital lease copy sent to your farm records.
                  </div>
                </div>
                <button
                  onClick={() => setBookingMachine(null)}
                  className="px-6 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* List My Heavy Machine Modal */}
      {isListingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-5 text-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">List Your Farm Equipment</h3>
              </div>
              <button
                onClick={() => setIsListingModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateListing} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Equipment Name & Model</label>
                <input
                  type="text"
                  required
                  value={newMachineForm.name}
                  onChange={(e) => setNewMachineForm({ ...newMachineForm, name: e.target.value })}
                  placeholder="e.g., Kubota MU4501 4WD Tractor"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Category</label>
                  <select
                    value={newMachineForm.category}
                    onChange={(e) => setNewMachineForm({ ...newMachineForm, category: e.target.value as any })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Tractor">Tractor</option>
                    <option value="Drone Sprayer">Drone Sprayer</option>
                    <option value="Harvester">Harvester</option>
                    <option value="Land Leveler">Land Leveler</option>
                    <option value="Tillage/Rotavator">Tillage / Rotavator</option>
                    <option value="Seeder/Transplanter">Seeder / Planter</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Horsepower / Capacity</label>
                  <input
                    type="text"
                    value={newMachineForm.hpOrCapacity}
                    onChange={(e) => setNewMachineForm({ ...newMachineForm, hpOrCapacity: e.target.value })}
                    placeholder="e.g., 55 HP Diesel"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Daily Rental Rate ($)</label>
                  <input
                    type="number"
                    min="10"
                    value={newMachineForm.dailyRate}
                    onChange={(e) => setNewMachineForm({ ...newMachineForm, dailyRate: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Per Acre Rate ($)</label>
                  <input
                    type="number"
                    min="5"
                    value={newMachineForm.perAcreRate}
                    onChange={(e) => setNewMachineForm({ ...newMachineForm, perAcreRate: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Key Specs (Comma separated)</label>
                <input
                  type="text"
                  value={newMachineForm.specs}
                  onChange={(e) => setNewMachineForm({ ...newMachineForm, specs: e.target.value })}
                  placeholder="e.g., 4WD, Power Steering, 540 PTO"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Description & Condition</label>
                <textarea
                  rows={2}
                  value={newMachineForm.description}
                  onChange={(e) => setNewMachineForm({ ...newMachineForm, description: e.target.value })}
                  placeholder="Mention equipment condition, maintenance history, driver availability..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                Publish Equipment to Local Marketplace
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
