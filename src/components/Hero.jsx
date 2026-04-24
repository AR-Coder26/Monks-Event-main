const Hero = () => {
  return (
  <>
    <section className="w-full min-h-screen bg-[url('/bg.png')] bg-cover bg-center text-white flex items-center pt-24">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        <div>
          <p className="text-gray-400 mb-4">
            15-17 December National IT Hall
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Tech Innovation <br /> Event 2025
          </h1>

          <p className="text-gray-400 mb-8 max-w-md">
            Tech Innovation Event 2025: Unveiling breakthrough technologies
            and networking opportunities for industry pioneers.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-purple-600 px-6 py-3 rounded-lg hover:bg-purple-700 transition">
              Buy Tickets
            </button>

            <button className="border border-purple-500 px-6 py-3 rounded-lg hover:bg-purple-600 transition">
              See Schedule
            </button>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          
          <img
            src="/Graphics.png"  
            alt="hero"
            className="w-[260px] sm:w-[320px] md:w-[380px] lg:w-[450px] object-contain"
          />

        </div>

      </div>
    </section>
    </>
  );
};

export default Hero;


























// let Hero = ()=>{
//     return(
//         <>
//           {/* <Navbar/> */}
          
//           <div className="bg-[url('/bg.png')] h-[782px] bg-no-repeat ">
//           <Navbar/>

//           <div className="lg:flex lg:items-center lg:justify-between lg:mt-15">


//            <div className="lg:pl-28 lg:text-start text-center ">
//             <p className="lg:text-[18px]">15-17 December National IT Hall</p>
//             <h1 className="lg:text-[55px] lg:w-[512px] lg:leading-[110.00000000000001%] text-[55px] leading-[110.00000000000001%] ">Tech Innovation Event 2025</h1>
//             <p className="lg:w-[414px] lg:py-[16px]">Tech Innovation Event 2025: Unveiling breakthrough technologies and networking opportunities for industry pioneers.</p>
//             <div className="lg:py-[20px] lg:space-x-[28px] py-[20px] space-x-[28px]">
//                 <button className="bg-[#7A38FC] border-1 lg:px-3 lg:py-3 px-3 py-3">Buy Tickets</button>
//                 <button className="border-1 border-[#7A38FC] lg:px-3 lg:py-3 px-3 py-3">See Schedule</button>
//             </div>
//             <div className="hidden lg:block ">
//             <img src="vector 1.png" alt="" className="lg:pt-[100px]" />
//             </div>
 

//            </div>
//  {/*  */}
//            <div className="lg:pr-28 lg:p-0 p-10 ">
//              <img src="Graphics.png" alt="" className="lg:w-[100%]" />
//            </div>
          
//           </div>

//           </div>
//           <div>
//             <img src="Frame 37694.png" alt="" />
//           </div>
          
//         </>
//     )
// }
// export default Hero;