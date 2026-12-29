import { useEffect, useState, useRef } from 'react';
import Globe from 'react-globe.gl';

const ISSGlobe = () => {
  const [currentPosition, setCurrentPosition] = useState({
    latitude: 0,
    longitude: 0,
    altitude: null,
    velocity: null,
  });
  const [size, setSize] = useState({ width: 520, height: 380 });
  const containerRef = useRef(null);
  const globeEl = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const width = Math.max(260, Math.floor(el.clientWidth));
      const height = Math.min(420, Math.max(280, Math.floor(width * 0.72)));
      setSize({ width, height });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const fetchISSData = async () => {
      try {
        const response = await fetch('https://api.wheretheiss.at/v1/satellites/25544', {
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data = await response.json();
        if (typeof data.latitude === 'number' && typeof data.longitude === 'number') {
          setCurrentPosition({
            latitude: data.latitude,
            longitude: data.longitude,
            altitude: typeof data.altitude === 'number' ? data.altitude : null,
            velocity: typeof data.velocity === 'number' ? data.velocity : null,
          });
        }
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Error fetching ISS data:', error);
        }
      }
    };

    fetchISSData();
    const intervalId = setInterval(fetchISSData, 5000);

    return () => {
      controller.abort();
      clearInterval(intervalId);
    };
  }, []);

  const zoomToISS = () => {
    if (globeEl.current) {
      globeEl.current.pointOfView(
        { lat: currentPosition.latitude, lng: currentPosition.longitude, altitude: 1.5 },
        1500
      );
    }
  };

  return (
    <div ref={containerRef} className='relative w-full overflow-hidden bg-black flex flex-col items-center'>
      <div className='w-full flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-gray-800 bg-zinc-950/90 text-xs text-gray-300'>
        <div className='flex flex-wrap items-center gap-x-4 gap-y-1 font-mono'>
          <span>
            <span className='text-gray-500'>LAT:</span> {currentPosition.latitude.toFixed(2)}°
          </span>
          <span>
            <span className='text-gray-500'>LNG:</span> {currentPosition.longitude.toFixed(2)}°
          </span>
          {currentPosition.altitude !== null && (
            <span>
              <span className='text-gray-500'>ALT:</span> {currentPosition.altitude.toFixed(0)} km
            </span>
          )}
          {currentPosition.velocity !== null && (
            <span>
              <span className='text-gray-500'>SPD:</span> {Math.round(currentPosition.velocity).toLocaleString()} km/h
            </span>
          )}
        </div>
        <button
          type='button'
          className='text-black bg-white hover:bg-gray-200 font-semibold rounded-md px-3 py-1 transition cursor-pointer'
          onClick={zoomToISS}
        >
          Locate ISS
        </button>
      </div>
      <div className='w-full flex justify-center items-center overflow-hidden'>
        <Globe
          ref={globeEl}
          width={size.width}
          height={size.height}
          globeImageUrl='//unpkg.com/three-globe/example/img/earth-blue-marble.jpg'
          bumpImageUrl='//unpkg.com/three-globe/example/img/earth-topology.png'
          backgroundImageUrl='//unpkg.com/three-globe/example/img/night-sky.png'
          pointsData={[currentPosition]}
          pointLat={(d) => d.latitude}
          pointLng={(d) => d.longitude}
          pointAltitude={0.12}
          pointColor={() => '#ef4444'}
          pointRadius={0.65}
          labelsData={[currentPosition]}
          labelText={(d) => `ISS ${d.latitude.toFixed(1)}°, ${d.longitude.toFixed(1)}°`}
          labelLat={(d) => d.latitude}
          labelLng={(d) => d.longitude}
          labelColor={() => '#4ade80'}
          labelSize={1.4}
        />
      </div>
    </div>
  );
};

export default ISSGlobe;
