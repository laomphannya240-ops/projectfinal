// import React from 'react'
// import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

// // location data
// const location = [
//   { id: 1, name: "Phnom Penh", lat: 11.5564, lng: 104.9282 },
//   { id: 2, name: "Airport", lat: 11.5466, lng: 104.8441 },
//   { id: 3, name: "AEON Mall", lat: 11.5449, lng: 104.9305 },
// ];

// // center map (choose first location)
// const center = {
//   lat: location[0].lat,
//   lng: location[0].lng,
// };

// const Map = () => {
//   return (
//     <LoadScript googleMapsApiKey="import.meta.env.VITE_GOOGLE_MAP_KEY">
//       <GoogleMap
//         mapContainerStyle={{ width: "70%", height: "500px", margin: "auto" }}
//         center={center}
//         zoom={12}
//       >
//         {/* loop marker */}
//         {location.map((item) => (
//           <Marker
//             key={item.id}
//             position={{ lat: item.lat, lng: item.lng }}
//             title={item.name}
//           />
//         ))}
//       </GoogleMap>
//     </LoadScript>
//   )
// }

// export default Map

