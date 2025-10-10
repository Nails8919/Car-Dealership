function App() {
  return (
    <div className="bg-fuchsia-500 text-white h-screen w-screen">
      <div className="flex flex-col items-center h-2/3 gap-4 overflow-hidden">
        {/* <div> */}
          <h1 className="text-4xl font-bold italic text-center bg-black/30 rounded-xs pb-4">Sky's Car Dealership</h1>
        {/* </div> */}
        {/* <div> */}
          <video className="w-full h-full object-cover" muted autoPlay loop src="media/3066447-uhd_4096_2160_24fps.mp4"></video>
        {/* </div> */}
        <p className="text-lg  text-center text-black emblema-one-regular bg-fuchsia-300/50">Welcome to the Best Car Dealership in Town!</p>
      </div> {/* top row */}
      <div className="bg-fuchsia-300 flex justify-around text-black p-4 rounded-lg">
        <div>01</div>
        <div>02</div>
        <div>03</div>
      </div>
    </div>
  );
}

export default App;
