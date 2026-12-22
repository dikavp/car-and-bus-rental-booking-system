import VehicleCard from "@/components/vehicles/vehiclesCard";
import { vehicles } from "@/lib/data";


export default function LayananPage() {
  const cars = vehicles.filter(
    (vehicle) => vehicle.category === "mobil"
  );
  
  const buses = vehicles.filter(
    (vehicle) => vehicle.category === "bus"
  );

  return (
    <main>
      <section>
        <h1>Layanan Transportasi</h1>
        <p>Temukan kendaraan yang sesuai dengan perjalanan anda</p>
      </section>

      <section>
        <h2>Rental mobil</h2>

        {cars.map((vehicle) =>(
          <VehicleCard 
            key={vehicle.id} 
            vehicle={vehicle}
          />
        ))}
      </section>
      <section>
        <h2>Sewa bus</h2>

        {buses.map((vehicle) =>(
          <VehicleCard 
            key={vehicle.id} 
            vehicle={vehicle}
          />
        ))}
      </section>
    </main>
  );
}
