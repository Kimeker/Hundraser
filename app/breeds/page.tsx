// app/breeds/page.tsx
'use client';
import { useState, useEffect } from "react";

const BreedPage = () => {
  const [breeds, setBreeds] = useState<{ [key: string]: string[] }>({});
  const [selectedBreed, setSelectedBreed] = useState<string | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);


  //Hämtar in listan av alla hundraser
  useEffect(() => {
    const fetchBreeds = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://dog.ceo/api/breeds/list/all');
        const data = await response.json();

        if (data.message) {
          setBreeds(data.message);

          const defaultBreed = Object.keys(data.message)[0];
          setSelectedBreed(defaultBreed);
        } else {
          console.error("Kunde inte hämta hundraserna.");
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBreeds();
  }, []);

  //Hämtar hem bilderna för hundarna med värdet av vald ras (selectedBreed) i sökvägen
  useEffect(() => {
    if (!selectedBreed) return;

    const fetchBreedImages = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://dog.ceo/api/breed/${selectedBreed}/images`);
        const data = await response.json();

        if (Array.isArray(data.message)) {
          setImages(data.message.slice(0, 5)); // Begränsa till 5 bilder som visas
        } else {
          console.error("Något gick fel när bilderna hämtades.");
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    //Kör funktionen med värdet av selectedBreed
    fetchBreedImages();
  }, [selectedBreed]);

  return (
    <div className="text-center py-6 lg:mx-20 sm:mx-10 mx-4">
      <h1 className="text-4xl font-bold mb-6">Hundraser</h1>
      <h2>Här kan du välja en rundras och få fram bilder för den rasen</h2>

      <div className="mt-4">
        <select
          className="p-2 border rounded"
          value={selectedBreed || ""}
          onChange={(e) => setSelectedBreed(e.target.value)}
        >
          <option value="" disabled>Välj en hundras</option>
          {Object.keys(breeds).map((breed) => (
            <option key={breed} value={breed}>
              {breed.charAt(0).toUpperCase() + breed.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="mt-4 text-lg">Laddar bilder...</div>
      ) : selectedBreed ? (
        <div>
          <h3 className="text-xl mt-4">{selectedBreed.charAt(0).toUpperCase() + selectedBreed.slice(1)} - Bilder</h3>
          <div className="grid grid-cols-3 gap-4 mt-4">
            {images.length > 0 ? (
              images.map((image, index) => (
                <img key={index} src={image} alt={`Bild av ${selectedBreed}`} className="w-full h-auto" />
              ))
            ) : (
              <div className="mt-4 text-lg">Ingen bilddata tillgänglig</div>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 text-lg">Välj en hundras för att se bilder</div>
      )}
    </div>
  );
};

export default BreedPage;
