let SpeakersPage = () =>{

let Speakerscards = [
        {
            image: "photoSpeakers.png ",
            name: "Make Torello",
            skill: "UX Designer",

        },
        {
            image: "photo.png ",
            name: "Templeton Peck",
            skill: "DEVELOPER",

        },
        {
            image: "photoSpeakers1.png ",
            name: "Michael Knight",
            skill: "Marketer",

        },
        {
            image: "photoSpeakers2.png ",
            name: "Angela Bower",
            skill: "Entrepreneur",

        },
        
                     
]


    return(
        <>
            <div className="bg-[#FFF5D9] lg:h-[615px] text-[#0F0B0C] p-20" id="speakers">
           
           <div className="lg:flex lg:flex-row lg:items-center lg:justify-between flex flex-col justify-center items-center gap-[10px]">
          
          <div className="w-[458px]">
            <h1 className="lg:text-[46px] text-[22px] text-center lg:text-left text-wrap"> Meet the top incredible <span className="border-b-4 border-[#FEBF00]">speakers</span></h1>
          </div>
                 <div className="bg-[#7A38FC] text-[#FFFFFF] text-center">
                
                <button className="lg:py-3 lg:px-3 lg:border-1 py-3 px-3 ">View All Speakers</button>
                
                </div>

                </div>

{/*  */}
           
         <div className="lg:flex lg:flex-row gap-[30px] lg:justify-center pt-[64px] flex flex-col justify-center items-center">
           {
              Speakerscards.map(({image,name,skill},index)=>{
                    //    console.log(image,name,skill);
                return (<div className="lg:w-[270px] lg:h-[325px] rounded-[16px] bg-[white] w-[170px] w-[270px] h-[325px] " key={index}>
                <img src={image} alt="" />
               <div className="pl-2 pt-2">
                 <h1 className="text-[24px]">{name}</h1>
                 <p className="text-[12px]">{skill}</p>
               </div>

                </div>
                )
                       
              })
           }    

              </div>

                </div>







            
        </>
    )
}
export default SpeakersPage;












