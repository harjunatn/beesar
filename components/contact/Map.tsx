'use client';

const Map = () => {
  return (
    <div className="bg-gray-200 h-80 lg:h-96 flex items-center justify-center">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
          <span className="text-white font-bold text-xl">📍</span>
        </div>
        <h4 className="font-semibold text-gray-900">Interactive Map</h4>
        <p className="text-gray-600 text-sm">
          123 Business District<br />
          Tech City, TC 12345
        </p>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          Get Directions
        </button>
      </div>
    </div>
  );
};

export default Map;