const header = () => {
  return (
    <header className="w-full 2xl:max-w-[1920px] h-[67px] bg-black/70 backdrop-blur-xl border-b border-white/10 flex items-center fixed px-5 z-10 top-0">
      <img className="w-10 h-10 rounded-full" src="/meanime.png" alt="Sammy" />
      <ul className="w-full flex justify-between items-center text-white ml-3">
        <li className="font-semibold tracking-wide">Sammy Navarro</li>
        <li>
          <a
            href="./softwareEngineerCv.pdf"
            download
            className="px-4 py-1.5 rounded-full text-sm border border-violet-500 text-violet-300 hover:bg-violet-500 hover:text-white transition"
          >
            Download CV
          </a>
        </li>
      </ul>
    </header>
  );
};

export default header;
