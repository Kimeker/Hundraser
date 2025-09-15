
import Image from 'next/image';
import cardImg from "../src/dog-main1.avif";
import cardImg1 from "../src/dogcard-scaled.webp";
import cardImg2 from "../src/Dogcard2-scaled.webp";
import cardImg3 from "../src/dog-card-3-scaled.webp";
import cardImg4 from "../src/dog-card-4-scaled.webp";
import cardImg5 from "../src/dog-card-5-scaled.webp";
import cardImg6 from "../src/dog-card-6-scaled.webp";
import cardImg7 from "../src/dog-card-7-scaled.webp";
import cardImg8 from "../src/dog-card-8-scaled.webp";
import cardImg9 from "../src/dog-card-9-scaled.webp";



const About = () => (
    <>
    
        <div className="text-center py-6">
            <h1 className="text-4xl font-bold mb-6">Om oss</h1>
        </div>

        <div className=" flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:mx-20 sm:mx-10 mx-4">

            {/* Textsektion */}
            <div className="lg:w-2/3 text-justify lg:mr-16">
                <h2 className="text-2xl font-semibold mb-4">Vi bryr oss</h2>
                <p className="text-gray-700">
                    Vi på Rashundar är passionerade om hundar. Vi hjälper dig att hitta rätt hundras som passar
                    din livsstil, erbjuder stöd från uppfödare, och delar kunskap för att säkerställa att du
                    och din hund får ett fantastiskt liv tillsammans.
                </p>
                <p className="text-gray-700 mt-4">
                    Oavsett om du letar efter din första hund eller behöver rådgivning om din nuvarande
                    fyrbenta vän, finns vi här för dig.
                </p>

                <div className='my-6 '>
                    <h2 className='text-xl font-semibold'>Hitta hit</h2>
                <iframe src="https://www.google.com/maps/embed?pb=!1m21!1m12!1m3!1d5388.298634935801!2d14.74148194512248!3d56.01710031366234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m6!3e6!4m0!4m3!3m2!1d56.01760597520608!2d14.74339483021178!5e0!3m2!1sen!2sse!4v1736763276271!5m2!1sen!2sse" width="100%" height="450" style={{border: 0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title='Maps Hitta Hit' className='xlM:h-[650px] mdM:h-[350px]'></iframe>
                    
                    <h2 className='text-xl font-semibold mb-2 my-2'>Kontakt</h2>
                    <p className='mb-1'>
                        <span className="font-medium">Adress:</span>
                        <a href="https://www.google.com/maps/search/?api=1&query=123,+Sölvesborgsvägen+30,+Sverige"
                        className="hover:underline"><br></br>123, Sölvesborgsvägen30, Sverige, Sölvesborg</a>
                    </p>
                    
                    <p className='mb-1'>
                        <span className="font-medium">Mail: </span>
                        <a
                        href="mailto:Hundraser@info.se"
                        className="hover:underline"
                        >Hundraser@info.se</a>
                    </p>
                    
                    <p>
                        <span className="font-medium">Tel: </span>
                        <a
                        href="tel:045441443"
                        className="hover:underline"
                        >0454-41443</a>
                    </p>
                </div>
            
            </div>

            {/* Bildsektion */}
            <div className="lg:grid flex grid-cols-1 sm:grid-cols-3 gap-2 md:gap-4 self-center lg:self-start lg:ml-auto">

                <div className="relative">
                    <Image
                        className="rounded-3xl object-cover w-[300px] h-[150px]"
                        src={cardImg1}
                        alt="Hund som leker med en boll"
                    />
                </div>
                <div className="relative">
                    <Image
                        className="rounded-3xl object-cover w-[300px] h-[150px]"
                        src={cardImg2}
                        alt="Hund som leker med en boll"
                    />
                </div>
                <div className="relative hidden lg:block">
                    <Image
                        className="rounded-3xl object-cover w-[300px] h-[150px]"
                        src={cardImg3}
                        alt="Hund som leker med en boll"
                    />
                </div>

                <div className="relative hidden lg:block">
                    <Image
                        className="rounded-3xl object-cover w-[300px] -ml-16 h-[150px]"
                        src={cardImg4}
                        alt="Hund som leker med en boll"
                    />
                </div>
                <div className="relative hidden lg:block">
                    <Image
                        className="rounded-3xl object-cover w-[300px] -ml-16 h-[150px]"
                        src={cardImg5}
                        alt="Hund som leker med en boll"
                    />
                </div>
                <div className="relative hidden lg:block">
                    <Image
                        className="rounded-3xl object-cover w-[300px] -ml-16 h-[150px]"
                        src={cardImg6}
                        alt="Hund som leker med en boll"
                    />
                </div>

                <div className="relative hidden lg:block">
                    <Image
                        className="rounded-3xl object-cover w-[300px] h-[150px]"
                        src={cardImg7}
                        alt="Hund som leker med en boll"
                    />
                </div>
                <div className="relative hidden lg:block">
                    <Image
                        className="rounded-3xl object-cover w-[300px] h-[150px]"
                        src={cardImg8}
                        alt="Hund som leker med en boll"
                    />
                </div>
                <div className="relative hidden lg:block">
                    <Image
                        className="rounded-3xl object-cover w-[300px] h-[150px]"
                        src={cardImg9}
                        alt="Hund som leker med en boll"
                    />
                </div>
            </div>
        </div>
    </>
);

export default About;
