import { useMemo, useState } from "react";

const COLORS = {
  primary: "#C44A3A",   
  secondary: "#D97A2B", 
  tertiary: "#F2D479",  
  quaternary: "#6FAF4F" 
};

//Dummy trip data 
const TRIPS = [
  {
    id: 1, tripId: "TRP-1001", passengerName: "Ananya Roy", driverName: "Suresh Patel",
    distance: "12.4 km", status: "Finished", amount: "₹342", date: "2026-08-01",
    pickup: "Salt Lake Sector 5", drop: "Howrah Station", payment: "UPI", rating: 4.8, duration: "28 min"
  },
  {
    id: 2, tripId: "TRP-1002", passengerName: "Rahul Sen", driverName: "Manoj Kumar",
    distance: "5.1 km", status: "Active", amount: "₹120", date: "2026-08-10",
    pickup: "Park Street", drop: "New Market", payment: "Cash", rating: null, duration: "In progress"
  },
  {
    id: 3, tripId: "TRP-1003", passengerName: "Priya Das", driverName: "Vikram Singh",
    distance: "18.9 km", status: "Aborted", amount: "₹0", date: "2026-07-28",
    pickup: "Jadavpur", drop: "Airport", payment: "Card", rating: null, duration: "Cancelled at 4 min"
  },
  {
    id: 4, tripId: "TRP-1004", passengerName: "Arjun Mehta", driverName: "Suresh Patel",
    distance: "8.7 km", status: "Finished", amount: "₹210", date: "2026-08-05",
    pickup: "Ballygunge", drop: "Esplanade", payment: "UPI", rating: 4.6, duration: "22 min"
  },
  {
    id: 5, tripId: "TRP-1005", passengerName: "Sneha Iyer", driverName: "Ramesh Gowda",
    distance: "22.3 km", status: "Finished", amount: "₹480", date: "2026-08-09",
    pickup: "Rajarhat", drop: "Sealdah Station", payment: "Card", rating: 4.9, duration: "41 min"
  },
  {
    id: 6, tripId: "TRP-1006", passengerName: "Karan Malhotra", driverName: "Manoj Kumar",
    distance: "3.2 km", status: "Active", amount: "₹85", date: "2026-08-11",
    pickup: "Gariahat", drop: "Kalighat", payment: "Cash", rating: null, duration: "In progress"
  },
  {
    id: 7, tripId: "TRP-1007", passengerName: "Divya Nair", driverName: "Vikram Singh",
    distance: "14.6 km", status: "Finished", amount: "₹365", date: "2026-07-30",
    pickup: "Behala", drop: "Dum Dum", payment: "UPI", rating: 4.2, duration: "35 min"
  },
  {
    id: 8, tripId: "TRP-1008", passengerName: "Aditya Kapoor", driverName: "Ramesh Gowda",
    distance: "9.8 km", status: "Aborted", amount: "₹0", date: "2026-08-02",
    pickup: "Tollygunge", drop: "Alipore", payment: "Card", rating: null, duration: "Cancelled at 2 min"
  },
  {
    id: 9, tripId: "TRP-1009", passengerName: "Meera Pillai", driverName: "Suresh Patel",
    distance: "6.4 km", status: "Finished", amount: "₹158", date: "2026-08-07",
    pickup: "Lake Town", drop: "Ultadanga", payment: "UPI", rating: 5.0, duration: "18 min"
  },
  {
    id: 10, tripId: "TRP-1010", passengerName: "Nikhil Bhatt", driverName: "Manoj Kumar",
    distance: "16.2 km", status: "Active", amount: "₹298", date: "2026-08-11",
    pickup: "Baguiati", drop: "Park Circus", payment: "Cash", rating: null, duration: "In progress"
  },
  {
    id: 11, tripId: "TRP-1011", passengerName: "Isha Reddy", driverName: "Vikram Singh",
    distance: "11.1 km", status: "Finished", amount: "₹275", date: "2026-08-04",
    pickup: "Dhakuria", drop: "Shyambazar", payment: "Card", rating: 4.7, duration: "26 min"
  },
  {
    id: 12, tripId: "TRP-1012", passengerName: "Rohan Chatterjee", driverName: "Ramesh Gowda",
    distance: "20.5 km", status: "Aborted", amount: "₹0", date: "2026-07-25",
    pickup: "Barasat", drop: "Howrah Bridge", payment: "UPI", rating: null, duration: "Cancelled at 6 min"
  }
];

const STATUS_STYLES = {
  Finished: { bg: "#E9F4E3", text: "#3B6D11", dot: COLORS.quaternary },
  Active: { bg: "#FCF3D9", text: "#8A6D0B", dot: COLORS.tertiary },
  Aborted: { bg: "#FAE7E4", text: COLORS.primary, dot: COLORS.primary }
};

function StatusBadge({ status }) {
  const style = STATUS_STYLES[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
      style={{ backgroundColor: style.bg, color: style.text }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: style.dot }} />
      {status}
    </span>
  );
}

export default function TripHistoryDashboard() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  // Filtering logic
  const filteredTrips = useMemo(() => {
    return TRIPS.filter((trip) => {
      const matchesSearch = trip.passengerName
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesStatus = statusFilter === "All" || trip.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const toggleRow = (id) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold" style={{ color: COLORS.primary }}>
            Trip History
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {filteredTrips.length} of {TRIPS.length} trips shown
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by passenger name..."
            className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm outline-none focus:ring-2 transition"
            style={{ "--tw-ring-color": COLORS.secondary }}
            onFocus={(e) => (e.target.style.borderColor = COLORS.secondary)}
            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm outline-none sm:w-48"
          >
            <option value="All">All statuses</option>
            <option value="Finished">Finished</option>
            <option value="Active">Active</option>
            <option value="Aborted">Aborted</option>
          </select>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-500 uppercase tracking-wide border-b border-gray-100">
                  <th className="px-5 py-3 font-medium">Passenger</th>
                  <th className="px-5 py-3 font-medium">Trip ID</th>
                  <th className="px-5 py-3 font-medium">Driver</th>
                  <th className="px-5 py-3 font-medium">Distance</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Amount</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredTrips.map((trip) => (
                  <>
                    <tr
                      key={trip.id}
                      onClick={() => toggleRow(trip.id)}
                      className="border-b border-gray-50 last:border-0 cursor-pointer hover:bg-[#FAF7F2] transition"
                    >
                      <td className="px-5 py-3.5 font-medium text-gray-800">
                        {trip.passengerName}
                      </td>
                      <td className="px-5 py-3.5 text-gray-500">{trip.tripId}</td>
                      <td className="px-5 py-3.5 text-gray-600">{trip.driverName}</td>
                      <td className="px-5 py-3.5 text-gray-600">{trip.distance}</td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={trip.status} />
                      </td>
                      <td className="px-5 py-3.5 text-gray-700 font-medium">{trip.amount}</td>
                      <td className="px-5 py-3.5 text-gray-500">{trip.date}</td>
                    </tr>
                    {expandedId === trip.id && (
                      <tr key={`${trip.id}-detail`} className="bg-[#FDFBF7]">
                        <td colSpan={7} className="px-5 py-4">
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-xs text-gray-400 mb-1">Pickup</p>
                              <p className="text-gray-700">{trip.pickup}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400 mb-1">Drop</p>
                              <p className="text-gray-700">{trip.drop}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400 mb-1">Payment</p>
                              <p className="text-gray-700">{trip.payment}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400 mb-1">Duration</p>
                              <p className="text-gray-700">{trip.duration}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-400 mb-1">Rating</p>
                              <p className="text-gray-700">
                                {trip.rating ? `${trip.rating} / 5` : "—"}
                              </p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>

          {filteredTrips.length === 0 && (
            <div className="py-12 text-center text-gray-400 text-sm">
              No trips match your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
