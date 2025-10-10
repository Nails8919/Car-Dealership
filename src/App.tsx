function App() {
  return (
    <div className="bg-fuchsia-500 text-white h-screen w-screen"> {/* main container */}
      <div className="flex flex-col items-center h-2/3 gap-4 overflow-hidden">
        {/* Top Row */}
        <h1 className="text-4xl font-bold italic text-center bg-black/30 rounded-xs pb-4">Sky's Car Dealership</h1>
        {/*car image container */}
        <video className="w-full h-full object-cover" muted autoPlay loop src="media/3066447-uhd_4096_2160_24fps.mp4"></video>
        {/*car image container end */}
      </div> {/* Top Row End */}
      {/* Welcome Text and Sample Text Container */}
      <div> {/* Welcome Text Container */}
        <p className="text-lg bg-white text-center text-black emblema-one-regular bg-fuchsia-300/50">Welcome to the Best Car Dealership in Town!</p>
      </div> {/* Welcome Text Container End */}
      <div className="bg-fuchsia-300 flex justify-around text-black p-4 rounded-lg">
        <div className="flex">
          <div>
            <p className="text-2xl">
              This is sample text
            </p>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aperiam sed eligendi enim. Porro quibusdam voluptas nihil voluptates quod non, nemo nisi iure unde amet cum. Nobis doloribus repellendus totam maiores.
            </p>
          </div>
          <div>
            <p className="text-2xl">
              This is more Sample Text
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos odit, velit dolorum quasi provident veritatis perspiciatis atque explicabo maiores natus delectus soluta debitis? Rerum nemo doloremque id minus eius architecto?
            </p>
          </div>
          <div>
            <p className="text-2xl">
              This is even more Sample text
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint iure, esse quas officiis ab, illo iusto expedita dignissimos provident saepe doloremque! Aspernatur dolorem suscipit nam voluptate quos soluta ipsam ducimus!
            </p>
          </div>

        </div>
      </div>

    </div > /* main container end */
  );
}

export default App;
