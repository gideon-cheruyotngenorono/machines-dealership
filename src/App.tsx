import { useState, useEffect } from 'react';
import { HeroSection } from './components/HeroSection';
import { CarSection } from './components/CarSection';
import { ViewDetailsModal, CompareModal, DemoModal } from './components/Modals';
import { Footer, FloatingButtons } from './components/Footer';
import { SpecsPage } from './components/SpecsPage';
import { type Car, mercedesCars, rangeRoverCars } from './data';

const allCars = [...mercedesCars, ...rangeRoverCars];

function App() {
  const [selectedCarsForCompare, setSelectedCarsForCompare] = useState<Car[]>([]);
  const [selectedCarForDetails, setSelectedCarForDetails] = useState<Car | null>(null);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [specsCar, setSpecsCar] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const specs = params.get('specs');
    if (specs) {
      setSpecsCar(specs);
    }
  }, []);

  if (specsCar) {
    return <SpecsPage carName={specsCar} />;
  }


  const handleToggleCompare = (car: Car) => {
    setSelectedCarsForCompare(prev => {
      const isSelected = prev.some(c => c.id === car.id);
      if (isSelected) {
        return prev.filter(c => c.id !== car.id);
      } else {
        if (prev.length >= 3) {
          alert('You can only compare up to 3 cars at once.');
          return prev;
        }
        return [...prev, car];
      }
    });
  };

  return (
    <>
      <div className="demo-badge">DEMO VERSION</div>
      
      <main>
        <HeroSection onOpenDemoModal={() => setIsDemoModalOpen(true)} />
        
        <CarSection 
          title="MERCEDES-BENZ" 
          cars={mercedesCars}
          selectedCarsForCompare={selectedCarsForCompare}
          onToggleCompare={handleToggleCompare}
          onViewDetails={setSelectedCarForDetails}
        />

        <CarSection 
          title="RANGE ROVER" 
          cars={rangeRoverCars}
          selectedCarsForCompare={selectedCarsForCompare}
          onToggleCompare={handleToggleCompare}
          onViewDetails={setSelectedCarForDetails}
        />

        <CarSection 
          title="CADILLAC – COMING SOON" 
          disabled={true}
          selectedCarsForCompare={selectedCarsForCompare}
          onToggleCompare={handleToggleCompare}
          onViewDetails={setSelectedCarForDetails}
        />

        <CarSection 
          title="LEXUS – COMING SOON" 
          disabled={true}
          selectedCarsForCompare={selectedCarsForCompare}
          onToggleCompare={handleToggleCompare}
          onViewDetails={setSelectedCarForDetails}
        />
      </main>

      <Footer />

      <FloatingButtons 
        showCompare={selectedCarsForCompare.length >= 2}
        onOpenCompare={() => setIsCompareModalOpen(true)}
        onOpenDemo={() => setIsDemoModalOpen(true)}
      />

      <ViewDetailsModal 
        car={selectedCarForDetails} 
        onClose={() => setSelectedCarForDetails(null)} 
        onDemo={() => setIsDemoModalOpen(true)}
      />

      {isCompareModalOpen && (
        <CompareModal 
          cars={selectedCarsForCompare} 
          onClose={() => setIsCompareModalOpen(false)} 
        />
      )}

      <DemoModal 
        isOpen={isDemoModalOpen} 
        onClose={() => setIsDemoModalOpen(false)}
        allCars={allCars}
      />
    </>
  );
}

export default App;
