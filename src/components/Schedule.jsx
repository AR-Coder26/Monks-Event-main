import { FaCalendarAlt } from "react-icons/fa";

let Schedule = ()=>{
// bg-[#FFF5D9] lg:w-[1170px] lg:h-[167px] flex rounded-[16px]
let ScheduleData = [
    {
        id : 1, 
        image : "photo (1).png",
        skill : "The Future of Digital Innovation",
        time : "10:00 AM - 11:00 AM",
        name : "By  Make Torello",
        description: "The Future of Digital Innovation: Harnessing emerging technologies to revolutionize industries, enhance user experiences, and drive unprecedented growth in a rapidly evolving digital landscape.",
        bg : "bg-[#FFF5D9]",
    },
    {
        id : 2, 
         
        image : "photo (2).png",
        skill : "Trends AI and Machine Learning",
        time : "11:15 AM - 12:30 PM",
        name : "By  David Brown",
        description: "AI and Machine Learning are revolutionizing industries by enabling advanced data analysis, personalized experiences, and intelligent automation, paving the way for smarter and more efficient solutions across various sectors.",
        bg : "bg-[#EBE1FF]",
    },
    {
        id : 3, 

        image : "photo (3).png",
        skill : "Digital Marketing for a New Era",
        time : "2:00 PM - 3:00 PM",
        name : "By  Jenifer Moore",
        description: "Navigate the evolving landscape of digital marketing in a new era, harnessing innovative strategies and technologies to create compelling campaigns that resonate with audiences and drive business growth.",
        bg : "bg-[#E3F0FB]",
    },
    {
        id : 4, 

        image : "photo (4).png",
        skill : "Introduction to Blockchain",
        time : "3:00 PM - 4:00 PM",
        name : "By  Emily Davis",
        description: "Blockchain introduction: Decentralized ledger tech records secure, transparent, immutable transactions across networks, transforming finance and supply chain management.",
        bg : "bg-[#FEEAE4]",
    },

]

    return(
        <>
           <div className="lg:h-[1515px] bg-white text-black">

                <div className="lg:flex lg:flex-col lg:items-center pt-[120px] pb-[64px]">
                <div className="lg:w-[553px] text-center">
                    <h1 className="text-[46px]">Browse all the schedule</h1>
                    <p className="text-[16px]">Explore the complete event schedule to find sessions, speakers, and activities that match your interests and needs.</p>
                </div>
                </div>
                

             <div className="flex flex-col gap-5 items-center">
               <div className="bg-black lg:h-[96px] lg:w-[1170px] text-white lg:flex gap-5 items-center lg:pl-[24px] rounded-[16px]">
                  
                  <div className="flex items-center gap-[10px]">
                       <p><FaCalendarAlt/></p>
                       <p>Day-1</p>
                 </div>
                  <div>
                    <p>Sunday, December 2025</p>
                    </div>
                  <div className="ml-auto lg:pr-[24px]">
                    <h1>Innovation & Technology</h1>
                </div>
               </div>
               </div>

             
              {/*  */}
              
              <div className="flex flex-col py-5 items-center gap-5">
                {/* map use karu ga */}
                {
                ScheduleData.map(({id,image,skill,time,name,description,bg})=>{
               return(
               <div className={`${bg} lg:w-[1170px] lg:h-[167px] flex rounded-[16px]`} key={id} >
                <div className="flex gap-4 mt-[12px] pl-[24px] pr-[24px]">

                   <div className="lg:w-[182px] lg:h-[135px] rounded-[12px]">
                        <img src={image} alt="" className="max-w-none size-[100%]" />
                   </div>


                  <div className="space-y-5">

                    <div className="flex w-full">

                    <div>
                        <h1 className="text-[24px]">{skill}</h1>
                        <p>{name}</p>
                    </div>

                    <div className="ml-auto">
                        <h1 className="text-[24px]">{time}</h1>
                    </div>
                    
                    </div>

              <div>
                <p>{description}</p>
              </div>

                    

                  </div>

               




               </div>


             </div>
             )  
                 

                    })
                }

               <div className="pt-[78px]">
                   <button className="px-3 py-3 bg-[#7A38FC] text-white">See All Schedule</button>
                </div> 
             
             {/* map use karu ga */}

</div>

{/*  */}














{/* </div> */}
             

           </div>
        </>
    )
}
export default Schedule;

