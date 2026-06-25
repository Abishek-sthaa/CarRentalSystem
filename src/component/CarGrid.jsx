import cars from '../data/cars'
import CarCard from './CarCard'

function CarGrid() {
  return (
    <div className="p-6">

      {/* Heading */}
      <h2 className="text-xl font-semibold text-red-800 mb-4">
        Available Cars
        <span className="text-sm font-normal text-gray-400 ml-2">
          ({cars.filter(c => c.available).length} of {cars.length} available)
        </span>
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>

    </div>
  )
}

export default CarGrid
