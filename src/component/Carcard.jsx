function CarCard({ car }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">

      {/* Image Placeholder */}
      <div className="bg-gray-100 h-36 flex items-center justify-center relative">
        <img src={car.image} alt={car.model} className="h-full w-full object-cover" />

        {/* Car Type Badge */}
        <span className="absolute top-2 left-2 bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full">
          {car.type}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-4">

        {/* Model Name */}
        <h2 className="text-base font-semibold text-gray-800 mb-3">
          {car.model}
        </h2>

        {/* Rate + Availability */}
        <div className="flex items-center justify-between">

          {/* Daily Rate */}
          <p className="text-gray-800 font-semibold">
            Rs {car.dailyRate}
            <span className="text-gray-400 font-normal text-sm"> /day</span>
          </p>

          {/* Availability Badge */}
          {car.available ? (
            <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
               Available
            </span>
          ) : (
            <span className="bg-red-100 text-red-700 text-xs font-medium px-3 py-1 rounded-full">
               Rented
            </span>
          )}

        </div>
      </div>

    </div>
  )
}

export default CarCard
