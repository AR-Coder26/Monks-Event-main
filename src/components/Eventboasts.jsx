let Eventboasts = () => {
  return (
    <>
      <div className="bg-[url('/BG-Glow-effect.png')] bg-no-repeat bg-cover bg-center">

        <section className="relative max-w-[1170px] w-full px-4 sm:px-6 lg:px-8 py-[80px] sm:py-[100px] overflow-hidden mx-auto">

          <div className="absolute top-0 left-0 z-10 hidden sm:block">
            <div className="w-[160px] sm:w-[200px] lg:w-[252px] h-auto overflow-hidden">
              <img src="Frame 37402.png" alt="left-img" className="w-full h-auto object-cover" />
            </div>
          </div>

          <div className="absolute bottom-0 right-0 z-10 hidden sm:block">
            <div className="w-[160px] sm:w-[200px] lg:w-[252px] h-auto rounded-[30px] sm:rounded-[40px] overflow-hidden">
              <img src="Frame 37401 (1).png" alt="right-img" className="w-full h-auto object-cover" />
            </div>
          </div>

          <div className="relative z-20 max-w-[500px] mx-auto text-center sm:text-left">
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug mb-4">
              The event boasts <br className="hidden sm:block" />
              our top creative <br className="hidden sm:block" />
              influencers
            </h2>

            <p className="text-gray-300 text-sm sm:text-base mb-8 max-w-[360px] mx-auto sm:mx-0">
              The event features renowned influencers and innovators shaping trends
              and driving creativity across various industries.
            </p>

            <div className="flex flex-col sm:flex-row gap-10 sm:gap-20 justify-center sm:justify-start">
              
              <div>
                <p className="font-semibold border-b">Sarah Johnson</p>
                <p className="text-xs mt-1">December 15, 2025</p>
                <p className="text-xs text-gray-500">10:00 AM - 11:30 AM</p>
              </div>

              <div>
                <p className="font-semibold border-b">Christopher Wilson</p>
                <p className="text-xs mt-1">December 17, 2025</p>
                <p className="text-xs text-gray-500">12:00 PM - 2:00 PM</p>
              </div>

            </div>
          </div>

        </section>
      </div>
    </>
  );
};

export default Eventboasts;

