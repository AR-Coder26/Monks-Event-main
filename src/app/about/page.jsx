let AboutPage = () =>{
    return(
        <>
           <div className="bg-white lg:h-[744px] text-black lg:text-start text-center py-10 lg:py-0" id="about">
            <div className="lg:flex lg:items-center lg:justify-between lg:pt-[144px]">
            <div className="lg:pl-20">
                <h1 className="lg:text-[46px] text-[46px]">About the event</h1>
            </div>
            <div className="lg:w-[650px] lg:pr-20 lg:text-[15px]">
                <p><span className="text-[#7A38FC]">Tech Event 2025 </span> showcases groundbreaking innovations, featuring keynote talks, interactive workshops, and networking sessions for tech enthusiasts and industry leaders.</p>
                </div>

           </div>

           <div className="lg:flex lg:flex-row lg:gap-[30px] lg:justify-center lg:pt-[64px] flex flex-col  items-center gap-[30px] ">
  
              <div className="w-[400px] lg:w-auto">
                <img src="Memorable experience.png" alt="" />
              </div>
              <div>
                <img src="Skilled speaker.png" alt="" />
              </div>
              <div>
                  <img src="Community build.png" alt="" />   
             </div>        

           </div>


           </div>
           
          


            
        </>
    )
}
export default AboutPage;