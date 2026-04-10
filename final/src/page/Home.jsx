// import React from "react";
// import { FaHeart } from "react-icons/fa";
// import { Cardshoes } from "../Data/Card";
// import Card from "../components/Card";
// const Home = () => {
//   return (
//     <section className="w-[85%] bg-blue-500 min-h-screen m-auto flex justify-center ">

//       {/* card */}
//       <nav className="grid grid-cols-2 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-5 w-full px-15  py-16">
//     {
//       Cardshoes.map((c)=>(
//         <Card 
//         image={c.image}
//         name={c.name}
//         star={c.star}
//         dis={c.dis}
//         price={c.price}
        
//         />
//       ))
//     }
//         <div className="h-90 bg-white rounded-xl">
//             <div className="h-[50%] w-full relative">
//               <img className="h-full w-full rounded-t-xl" src="https://i.pinimg.com/1200x/c1/59/88/c15988ebca1148383adef4a2e174b10e.jpg" alt="" />
//                 <svg className="font-light absolute top-0 right-0 mr-1.5 mt-1.5 text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-dasharray="30" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c0 0 0 0 -0.76 -1c-0.88 -1.16 -2.18 -2 -3.74 -2c-2.49 0 -4.5 2.01 -4.5 4.5c0 0.93 0.28 1.79 0.76 2.5c0.81 1.21 8.24 9 8.24 9M12 8c0 0 0 0 0.76 -1c0.88 -1.16 2.18 -2 3.74 -2c2.49 0 4.5 2.01 4.5 4.5c0 0.93 -0.28 1.79 -0.76 2.5c-0.81 1.21 -8.24 9 -8.24 9"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.6s" values="30;0"/></path></svg>
//             </div>
//             <div>
//               <h1 className="text-lg font-bold pl-2 mt-2">Nike Running Shoes</h1>
//                 <div className="pl-2 flex "><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#90d530" d="m5.825 21l1.625-7.025L2 9.25l7.2-.625L12 2l2.8 6.625l7.2.625l-5.45 4.725L18.175 21L12 17.275z"/></svg><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#90d530" d="m5.825 21l1.625-7.025L2 9.25l7.2-.625L12 2l2.8 6.625l7.2.625l-5.45 4.725L18.175 21L12 17.275z"/></svg><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#90d530" d="m5.825 21l1.625-7.025L2 9.25l7.2-.625L12 2l2.8 6.625l7.2.625l-5.45 4.725L18.175 21L12 17.275z"/></svg></div>
//                 <p className="line-clamp-2 pl-2 text-sm mt-1">Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi ratione officia fuga nemo ab. Quas eum quibusdam ratione, est in laboriosam autem possimus rerum, ex optio doloribus sit consequuntur exercitationem!</p>
//              <div className="flex mt-5 items-center justify-between px-2">
//               <h1 className="font-bold text-lg text-blue-600">$69.99</h1>
//               <button type="button" className="px-5 py-1.5  bg-blue-600 rounded-xl text-md text-white hover:bg-blue-700">Add to Card</button>
//              </div>
//             </div>
//         </div>


//       </nav>
      

//     </section>
//   );
// };

// export default Home;
import React, { useState } from "react";
import { Cardshoes } from "../Data/Card";
import Card from "../components/Card";
import { Link, useNavigate,NavLink} from "react-router-dom";
import Banner from "../components/Banner";

const products = [
  { img: "https://i.pinimg.com/1200x/db/e5/8f/dbe58f555a2e33f97a09ee0c5e967af7.jpg", title: "Get 20% OFF on Nike Air Zoom", date: "20 Aug" },
  { img: "https://i.pinimg.com/1200x/db/e5/8f/dbe58f555a2e33f97a09ee0c5e967af7.jpg", title: "Best Nike Sports Shoe Ever!", date: "30 Jul" },
  { img: "https://i.pinimg.com/1200x/db/e5/8f/dbe58f555a2e33f97a09ee0c5e967af7.jpg", title: "Top 20 Running Shoes for Men", date: "01 May" },
];

const Home = () => {


  const  navigete=useNavigate();
  const handleclick=(id)=>{
    navigete(`detail/${id}`)
  };

  // select
  const [data,setdata]=useState("all")
  const man=Cardshoes.slice(0,8)
  const woman=Cardshoes.slice(8,20)

  let showdata=[];
  if(data==="all"){
    showdata=Cardshoes;
  }else if(data==="man"){
    showdata=man;
  }
  else if(data==="woman"){
    showdata=woman;
  }

  return (
    <main className="min-h-screen">
      <div className="w-[85%] m-auto  ">
        <Banner/>
      </div>

    <section className="w-[90%] md:w-[85%] sm:w-[70%] m-auto min-h-screen ">
      <div className="flex gap-5 justify-center mt-4">
        <button type="button"  onClick={()=>setdata("all")}  className={data === "all" ? "bg-red-500 text-white px-2 py-2 rounded-xl" : "bg-gray-300 px-2 py-2 rounded-xl"}>ALL</button>
        <button type="button"  className={data === "man" ? "bg-red-500 text-white px-2 py-2 rounded-xl" : "bg-gray-300 px-2 py-2 rounded-xl"} onClick={()=>setdata("man")}>MAN</button>
        <button type="button"   className={data === "woman" ? "bg-red-500 text-white px-2 py-2 rounded-xl" : "bg-gray-300 px-2 py-2 rounded-xl"} onClick={()=>setdata("woman")}>WOMEN</button>
      </div>
<div>
  {
    showdata.map((item)=>(

      <div  >
       
      </div>
    ))
  }
</div>

      {/* card */}
      <div className="grid 
        grid-cols-1
        sm:grid-cols-1
        md:grid-cols-3 
        lg:grid-cols-4 
        gap-5 
        py-10
        px-5"
      >
        {
          showdata.map((c, index) => (
            <Link to={`/detail/${c.id}`}>
            <Card 
              key={index}
              image={c.image}
              name={c.name}
              star={c.star}
              dis={c.dis}
              price={c.price}

            />
            </Link>
            
          ))
        }

      
        
          
      </div>

    </section>

     <section className="bg-gray-100 py-12">
        <div className="container mx-auto flex flex-col md:flex-row items-center px-4">
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">2016 Nike</h1>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              The Best Classical. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">
              Buy Now
            </button>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <img src="https://i.pinimg.com/1200x/db/e5/8f/dbe58f555a2e33f97a09ee0c5e967af7.jpg" alt="Nike Shoes" className="mx-auto w-full max-w-md" />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((item, idx) => (
            <div key={idx} className="bg-white shadow rounded overflow-hidden">
              <div className="relative">
                <img src={item.img} alt={item.title} className="w-full h-64 object-cover" />
                <span className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 text-xs rounded">
                  {item.date}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-2 text-sm sm:text-base">{item.title}</h3>
                <p className="text-green-500 text-xs sm:text-sm">Read More...</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Product */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto flex flex-col md:flex-row items-center px-4">
          <div className="md:w-1/2">
            <img src="https://i.pinimg.com/1200x/db/e5/8f/dbe58f555a2e33f97a09ee0c5e967af7.jpg" alt="Nike Metcon 2" className="mx-auto w-full max-w-md" />
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Nike Metcon 2</h2>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
            </p>
            <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">
              Buy Now
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;