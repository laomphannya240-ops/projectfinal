import React from 'react'
import { RxStarFilled } from "react-icons/rx";

const Card = ({id,image,name,star,dis,price}) => {
  return (
     <div className="h-110 bg-white rounded-xl shadow-lg transform transition-all  duration-300 ease-in-out hover:scale-95 hover:shadow-lg hover:border-amber-50 mb-1  sm:h-100  md:h-90 lg:h-100  relative">
            <div className="h-[50%] w-full relative">
              <img className="h-full w-full rounded-t-xl" src={image} alt="" />
                <svg className="font-light absolute top-0 right-0 mr-1.5 mt-1.5 text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-dasharray="30" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c0 0 0 0 -0.76 -1c-0.88 -1.16 -2.18 -2 -3.74 -2c-2.49 0 -4.5 2.01 -4.5 4.5c0 0.93 0.28 1.79 0.76 2.5c0.81 1.21 8.24 9 8.24 9M12 8c0 0 0 0 0.76 -1c0.88 -1.16 2.18 -2 3.74 -2c2.49 0 4.5 2.01 4.5 4.5c0 0.93 -0.28 1.79 -0.76 2.5c-0.81 1.21 -8.24 9 -8.24 9"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="30;0"/></path></svg>
            </div>
            <div>
              <h1 className="text-lg font-bold pl-2 mt-3 line-clamp-1">{name}</h1>
                <div className="pl-2 flex mt-2"><RxStarFilled className='text-yellow-300'/><RxStarFilled className='text-yellow-300'/><RxStarFilled className='text-yellow-300'/><RxStarFilled className='text-yellow-300'/></div>
                <p className="line-clamp-2 pl-2 text-sm mt-1">{dis}</p>
             <div className="flex mt-5 items-center justify-between px-2">
              <h1 className="font-bold text-lg text-blue-600">{price}$</h1>
              <button type="button" className="px-5 py-1.5  bg-blue-600 rounded-xl text-md text-white hover:bg-blue-700">Add to Card</button>
             </div>
            </div>
        </div>
  )
}

export default Card
// import React from 'react'

// const Card = ({ image, name, star, dis, price }) => {
//   return (
//     <div className="bg-white rounded-xl shadow-sm 
//       hover:shadow-lg transition-all duration-300 
//       hover:scale-95 overflow-hidden"
//     >

//       {/* image */}
//       <div className="h-40 sm:h-44 md:h-48 w-full relative">
//         <img 
//           className="h-full w-full object-cover" 
//           src={image} 
//           alt="" 
//         />

//         {/* heart */}
//         <div className="absolute top-2 right-2 text-white">
//           ❤️
//         </div>
//       </div>

//       {/* content */}
//       <div className="p-3">
//         <h1 className="text-base md:text-lg font-bold line-clamp-1">
//           {name}
//         </h1>

//         <div className="flex mt-1 text-sm">
//           {star}
//         </div>

//         <p className="text-sm mt-1 line-clamp-2 text-gray-600">
//           {dis}
//         </p>

//         <div className="flex mt-3 items-center justify-between">
//           <h1 className="font-bold text-blue-600">
//             ${price}
//           </h1>

//           <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">
//             Add to Card
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Card