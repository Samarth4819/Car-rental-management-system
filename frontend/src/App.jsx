import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCars = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get('http://localhost:5000/api/cars');
      setCars(response.data);
    } catch (err) {
      console.error("Error fetching cars:", err);
      setError("Could not connect to backend server. Make sure your backend node process is still running!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh', padding: '40px 20px', boxSizing: 'border-box' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Header Section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', margin: '0' }}>DriveEase</h1>
            <p style={{ color: '#4b5563', marginTop: '5px', margin: '0' }}>Car Rental Management System</p>
          </div>
          <button 
            onClick={fetchCars}
            style={{ padding: '10px 16px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}
          >
            Refresh Fleet
          </button>
        </div>

        {/* Error Handling View */}
        {error && (
          <div style={{ backgroundColor: '#fee2e2', border: '1px solid #f87171', color: '#991b1b', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
            {error}
          </div>
        )}

        {/* Car Grid Display */}
        {loading ? (
          <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '18px' }}>Loading your fleet...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {cars.map((car) => (
              <div key={car.id} style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ margin: '0', fontSize: '18px', fontWeight: 'bold', color: '#111827' }}>{car.name}</h3>
                    <span style={{ fontSize: '12px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{car.type}</span>
                  </div>
                  <span style={{ 
                    fontSize: '12px', padding: '4px 8px', borderRadius: '9999px', fontWeight: '600',
                    backgroundColor: car.available ? '#dcfce7' : '#fee2e2', 
                    color: car.available ? '#15803d' : '#991b1b' 
                  }}>
                    {car.available ? 'Available' : 'Rented'}
                  </span>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: '15px 0' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ color: '#374151', fontWeight: '600' }}>
                    <span style={{ fontSize: '20px' }}>${car.pricePerDay}</span>
                    <span style={{ fontSize: '14px', color: '#6b7280', fontWeight: 'normal' }}>/day</span>
                  </div>
                  <button 
                    disabled={!car.available}
                    style={{ 
                      padding: '8px 14px', borderRadius: '6px', border: 'none', fontWeight: '600', cursor: car.available ? 'pointer' : 'not-allowed',
                      backgroundColor: car.available ? '#111827' : '#e5e7eb',
                      color: car.available ? 'white' : '#9ca3af'
                    }}
                  >
                    {car.available ? 'Rent Now' : 'Unavailable'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
