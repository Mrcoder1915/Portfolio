import Cpu from "./cpu.js";

const technology = () => {
  return (
    <section className="w-full h-[75vh] md:h-screen bg-[#1C1A1A] relative flex justify-center px-2">
      <div className="w-[95%] h-full flex flex-col text-white text-[14px]">
        <div className="w-full  text-2xl px-5 py-2 mb-5  border-b-2 border-violet-500">
          <h1>Technology</h1>
        </div>
        <div className="w-full flex-1 bg-[#1C1A1A]">
          <Cpu />
        </div>
      </div>
    </section>
  );
};

export default technology;
