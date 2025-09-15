import Link from "next/link";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faTwitter, faInstagram } from "@fortawesome/free-brands-svg-icons";

const Header = () => (
  <div className="mt-6 w-full px-8 py-[5%] text-black bg-footbg flex flex-wrap justify-between">

    <div className="text-left sm:text-center px-4 w-72 flex-grow sm:w-full md:w-1/3 lg:w-72 mb-8">
      <h3 className="font-light mb-8 tracking-widest">Meny</h3>
      <Link className="block no-underline text-black mb-2 hover:underline" href="/">Start</Link>
      <Link className="block no-underline text-black mb-2 hover:underline" href="/about">Om oss</Link>
      <Link className="block no-underline text-black mb-2 hover:underline" href="/breeds">Hundraser</Link>
    </div>

    <div className="text-left sm:text-center px-4 w-96 flex-grow sm:w-full md:w-1/3 lg:w-96">
      <h3 className="font-light mb-8 tracking-widest">Nyhetsbrev</h3>
      <form action="">
        <input className="w-full h-11 rounded-md text-center mt-5 mb-10 outline-none border-none text-black" type="email" placeholder="Din epostadress" required />
        <br />
        <button className="bg-transparent border-black border-2 text-black rounded-3xl py-2 px-7 text-sm cursor-pointer hover:bg-black hover:transition-all hover:duration-200 hover:text-white mb-8" type="submit">Prenumerera</button>
      </form>
    </div>

    <div className="text-left sm:text-center px-4 w-72 flex-grow sm:w-full md:w-1/3 lg:w-72 mb-8">
      <h3 className="font-light mb-8 tracking-widest">Kontakt</h3>
      <p>123, Sölvesborgsvägen 130<br />Sverige, Sölvesborg</p>
      <p className="my-2"><a href="mailto:Hundraser@info.se" className="hover:underline">Hundraser@info.se</a></p>
      <p className="my-2"><a href="tel:0454-41443" className="hover:underline">0454-41443</a></p>
      <div className="mt-6 flex justify-start sm:justify-center">
        <a href="https://www.facebook.com/"><FontAwesomeIcon icon={faFacebook} className="text-2xl m-2 cursor-pointer w-10" /></a>
        <a href="https://x.com/"><FontAwesomeIcon icon={faTwitter} className="text-2xl m-2 cursor-pointer w-10" /></a>
        <a href="https://www.instagram.com/"><FontAwesomeIcon icon={faInstagram} className="text-2xl m-2 cursor-pointer w-10" /></a>
      </div>
    </div>

  </div>
);

export default Header;
