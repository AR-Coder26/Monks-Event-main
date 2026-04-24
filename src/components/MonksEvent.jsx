let MonksEvent = () =>{


let MonksEventData = [
  {
    id: 1,
    image : "photo (5).png",
    title : "Friendship Club",
    views : "50K views",    
  },
  {
    id: 2,
    image : "photo (6).png",
    title : "Business Confer...",
    views : "24K views",    
  },
  {
    id: 3,
    image : "photo (7).png",
    title : "Holi Festival",
    views : "26K views",    
  },
  {
    id: 4,
    image : "photo (8).png",
    title : "Next-gen Marketing",
    views : "30K views",    
  },
]


  return(
        <>
           <div className="bg-[#FFF5D9] lg:h-[806px] text-[#0F0B0C] py-[100px]">

            <div className="lg:flex lg:flex-row lg:items-center lg:justify-between lg:pl-[50px] flex flex-col items-center">
                <div><h1 className="lg:text-[46px] text-[26px]">More from Monks Event</h1></div>
                <div className="lg:pr-[50px] "><button className="py-3 px-3 border-1 border-[#0F0B0C]">Follow on Instagram</button></div>
            </div>
{/*  */}

     <div className="flex gap-[30px] justify-center pt-[64px] flex-wrap">      
{/* map use karu ga */}
      
      {
        MonksEventData.map(({id,image,title,views})=>{
          
return(
     <div className="lg:h-[488px] lg:w-[270px] relative rounded-[16px]" key={id}>

  <img src={image} className="size-[100%]" />

  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent  rounded-[16px]"></div>

  <div className="absolute bottom-5 left-4 text-white z-10">
    <h1 className="text-[24px]">{title}</h1>
    <p>{views}</p>
  </div>

</div>
)


        })
      }
            


{/* map use karu ga */}


</div>


           </div>
        </>
    )
}
export default MonksEvent;










