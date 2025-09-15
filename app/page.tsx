import Image from 'next/image';
import DogMain1 from "./src/dog-main1.avif";
import DogMain2 from "./src/dog-main2.avif";
import Link from 'next/link';



const Home = () => (
  
  <>
    <div className="text-center my-6 text-black">
      <h1 className="text-4xl font-bold mb-6">Välkommen till Rashundar!</h1>
      <h2 className=' mb-6 mx-10'>Vi är här för att hjälpa just dig välja rätt hund. Om du funderar på en hund kan du se över viktiga saker att veta här nedan. 
        Du är välkommen att <Link href="/about" className='underline hover:text-gray-700'>kontakta</Link> oss!</h2>

      <div className="flex lg:flex-row flex-col bg-[#e2d5c2] lg:mx-20 sm:mx-10 mx-4 rounded-t-md">
        <div className="lg:w-1/2 w-full flex justify-center items-center">
          <Image
            src={DogMain1}
            alt="Bild på en hund med en boll i munnen"
            className="max-w-[80%] md:max-w-[100%] lg:max-w-full h-auto rounded-t-lg"
          />
        </div>
        <div className="lg:w-1/2 w-full text-left px-2 py-6">
          <h2 className="text-2xl font-bold mb-4">Viktiga riktlinjer för hundägare</h2>
          <p className="mb-6">
            Som hundägare är det viktigt att tänka på både din hunds välmående och omgivningen. Här är tre steg som kan hjälpa dig att vara den bästa hundägaren.
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex items-start">
              <div>
                <h3 className="text-lg font-semibold mx-1">Daglig motion</h3>
                <p className='mx-1'>
                  Hundar behöver röra på sig varje dag för att må bra både fysiskt och mentalt. Ta regelbundna promenader och se till att din hund får tillräckligt med stimulans.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div>
                <h3 className="text-lg font-semibold mx-1">Socialisering</h3>
                <p className='mx-1'>
                  Låt din hund träffa andra hundar och människor för att utveckla sociala färdigheter. En socialiserad hund är ofta gladare och enklare att hantera.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div>
                <h3 className="text-lg font-semibold mx-1">Balans i kosten</h3>
                <p className='mx-1'>
                  Ge din hund en balanserad och hälsosam kost. Rådgör gärna med en veterinär för att hitta den bästa maten för just din hunds ras och ålder.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex lg:flex-row-reverse flex-col bg-[#e2d5c2] lg:mx-20 sm:mx-10 mx-4 rounded-b-md">
        <div className="lg:w-1/2 w-full flex justify-center items-center">
          <Image
            src={DogMain2}
            alt="Bild på en hund som får ett ben av kvinna"
            className="max-w-[80%] md:max-w-[100%] lg:max-w-full h-auto rounded-b-lg"
          />
        </div>
        <div className="lg:w-1/2 w-full text-left px-2 py-6">
          <h2 className="text-2xl font-bold mb-4">Så här skapar du en lycklig hund</h2>
          <p className="mb-6">
            En glad hund är en frisk och balanserad hund. Följ dessa tre steg för att säkerställa att din hund trivs i sitt hem.
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex items-start">
              <div>
                <h3 className="text-lg font-semibold mx-1">Trygg miljö</h3>
                <p className='mx-1'>
                  Ge din hund en plats där den känner sig trygg och avslappnad, till exempel en egen bädd eller hörna i hemmet.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div>
                <h3 className="text-lg font-semibold mx-1">Positiv förstärkning</h3>
                <p className='mx-1'>
                  Belöna din hund med beröm och godis när den beter sig bra. Detta stärker banden mellan dig och din hund.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div>
                <h3 className="text-lg font-semibold mx-1">Regelbunden vård</h3>
                <p className='mx-1'>
                  Borsta pälsen, rengör tassarna och gör regelbundna veterinärbesök. Det visar att du bryr dig om din hunds hälsa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);

export default Home;
