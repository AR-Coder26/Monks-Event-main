let GalleryPage = () =>{

let galleryData = [
    {
        id : 1,
        image : "Frame 37462.png",

    },
    {
        id : 2,
        image : "Rectangle 80.png",

    },
    {
        id : 3,
        image : "Rectangle 79.png",

    },
    {
        id : 4,
        image : "Rectangle 82.png",

    },
    {
        id : 5,
        image : "Rectangle 78.png",

    },
    {
        id : 6,
        image : "Rectangle 77.png",

    },
    {
        id : 7,
        image : "Rectangle 80 (1).png",

    },
    {
        id : 8,
        image : "Rectangle 78 (1).png",

    },
    {
        id : 9,
        image : "Rectangle 81.png",

    },
    {
        id : 10,
        image : "Rectangle 82 (1).png",

    },
    {
        id : 11,
        image : "Rectangle 81 (1).png",

    },
    {
        id : 12,
        image : "Rectangle 79 (1).png",

    },
    

]


    return(
        <>
           <div className="bg-white h-[1435px] text-black py-[120px]" id="gallery">
            
            <div className="mx-auto text-center w-[512px] pb-[64px]">
                <h1 className="text-[46px]">Check our latest gallery</h1>
                <p>Team with all the tools they need to streamline your event planning process. Some top artists have gained global</p>
            </div>



            <div className="w-[1170px] h-[994px] mx-auto">
                {/*  */}
                 {/*  */}
                 <div className="flex gap-[30px]">
                    {/* yaa ha map use karu ga */}
                   
                            <div className="flex gap-[30px]"> 
                    
                    <div className="flex flex-col gap-[30px]">

            <div className="w-[270px] h-[341px] rounded-[16px]"><img src="Frame 37462.png" alt="" className="size-[100%]" /></div>
                     <div className="w-[270px] h-[341px] rounded-[16px]"><img src="Rectangle 80.png" alt="" className="size-[100%]" /></div>
                     <div className="w-[270px] h-[252px] rounded-[16px]"><img src="Rectangle 79.png" alt="" className="size-[100%]" /></div>
                    
                    </div>

                    
                    <div className="flex flex-col gap-[30px]">

                     <div className="w-[270px] h-[252px] rounded-[16px]"><img src="Rectangle 82.png" alt="" className="size-[100%]" /></div>
                     <div className="w-[270px] h-[341px] rounded-[16px]"><img src="Rectangle 78.png" alt="" className="size-[100%]" /></div>
                     <div className="w-[270px] h-[252px] rounded-[16px]"><img src="Rectangle 77.png" alt="" className="size-[100%]" /></div>
                    
                    </div>



                </div>  
                                       
                 {/*  */}

                   
                            <div className="flex gap-[30px]"> 
                    
                    <div className="flex flex-col gap-[30px]">

            <div className="w-[270px] h-[341px] rounded-[16px]"><img src="Rectangle 80 (1).png" alt="" className="size-[100%]" /></div>
                     <div className="w-[270px] h-[341px] rounded-[16px]"><img src="Rectangle 78 (1).png" alt="" className="size-[100%]" /></div>
                     <div className="w-[270px] h-[252px] rounded-[16px]"><img src="Rectangle 81.png" alt="" className="size-[100%]" /></div>
                    
                    </div>

                    {/* a */}
                    <div className="flex flex-col gap-[30px]">

                     <div className="w-[270px] h-[252px] rounded-[16px]"><img src="Rectangle 82 (1).png" alt="" className="size-[100%]" /></div>
                     <div className="w-[270px] h-[341px] rounded-[16px]"><img src="Rectangle 81 (1).png" alt="" className="size-[100%]" /></div>
                     <div className="w-[270px] h-[252px] rounded-[16px]"><img src="Rectangle 79 (1).png" alt="" className="size-[100%]" /></div>
                    
                    </div>



                </div>  
 









                {/*  */}
                </div>

            </div>





            <div className="text-center pt-[64px] text-[white]">
                 <button className="bg-[#7A38FC] py-[20px] px-[20px]">View All Gallery</button>
            </div>





           </div>
        </>
    )
}
export default GalleryPage;

