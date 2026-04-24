import { AiFillTwitterCircle } from "react-icons/ai";


let Footer = () =>{
    return(
        <>
             <div className="bg-[url('/footer-bg.png')] h-[589px] bg-no-repeat">
                <div className="text-white w-[1170px] mx-auto pt-[100px]">
                    <div className="text-center mx-auto space-y-[48px]">
                    <div className="text-center">
                        <h1 className="text-[46px]">Never miss a single news</h1>
                        <p className="w-[730px] text-[16px] text-center mx-auto">Stay informed with all the latest updates and news about our events. Never miss a moment of our exciting and innovative gatherings in the world of technology and beyond.</p>
                    </div>
                    <div className="space-x-[16px]">
                        <input type="text" placeholder="Enter your email address" className="
                         w-[394px] h-[56px] bg-[white] text-[#3F3C3D] pl-[5px] outline-none" />
                        <button className=" bg-[#7A38FC] px-3 py-3 ">Subscribe</button>
                    </div>
                    </div>
                  <div className="pt-[100px]">
                       
                       <div className="flex items-center">
                        <h1 className="text-[28px]">Eventive</h1>
                        <ul className="flex space-x-[40px] mx-auto">
                            <li>About</li>
                            <li>Tickets</li>
                            <li>Speakers</li>
                            <li>Gallery</li>
                            <li>Pricing</li>
                            <li>FAQ</li>
                            <li>Contact</li>
                        </ul>
                       
                       <div>
                             <ul className="flex gap-[12px] items-center">
                                <li className=""><AiFillTwitterCircle className="text-blue-500 bg-white rounded-full" /></li>
                                <li>A</li>
                                <li>A</li>
                                <li>A</li>
                             </ul>
                       </div>
                       
                       </div>
                       

                       
                       
                  </div>  

                   <div className="pt-[32px]">
                  <div className=" border-t-1 border-t-[#6F6D6D] w-[1170px] h-[60px] flex justify-between items-end">

                   <div>
                   <p>Copyright © Designmonks All Rights Reserved</p>      
                    </div>
                    <div className="flex gap-[24px]">
                        <p>Terms & Conditions</p>
                        <p>Privacy Policy</p>
                    </div>

                  </div>

                </div>



                </div>

                    
  
             </div>

            
        </>
    )
}
export default Footer;
