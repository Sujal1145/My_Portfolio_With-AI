import React from 'react';

export default function Hero() {
    const [slide, setSlide] = React.useState(0);
    const dragStart = React.useRef(null);
    React.useEffect(() => {
        const timer = setTimeout(() => setSlide((slide + 1) % 3), 10000);
        return () => clearTimeout(timer);
    }, [slide]);

    function swipe(event) {
        if (dragStart.current === null) return;
        const delta = event.clientX - dragStart.current;
        if (Math.abs(delta) > 250) {
            setSlide((slide + (delta > 0 ? 2 : 1)) % 3);
            dragStart.current = null;
        }
    }
    return (
        <section className="bg-white py-5" id="home">
            <nav className="bg-white" data-aos="fade-down" data-aos-delay="2000" data-aos-duration="1000">
                <div className="container mx-auto pb-12 flex flex-col items-center">
                    <div className="nav-item brand special-component">
                        <i className="nav-logo text-4xl"><img src="images/Berserk_logo_PNG_(5).png" alt="" width="40"
                                height="40" /></i>
                        <div className="nav-details">
                            <h3 className="text-xl font-semibold flex justify-between">
                                <span><b>Sujal Jaiswar</b></span>
                            </h3>
                        </div>
                    </div>
                </div>
            </nav>
            <div onMouseDown={event => { dragStart.current = event.clientX; }}
                onMouseMove={swipe} onMouseUp={() => { dragStart.current = null; }}
                onMouseLeave={() => { dragStart.current = null; }} className="slides-container relative overflow-hidden">
                <div className={slide === 0 ? "slide active" : "slide"}>
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl font-bold mb-4 py-2 slide-in-animation">
                            <span className="headings">Hi, I'm Sujal Jaiswar</span>
                        </h1>
                        <h2 className="text-xl font-semibold mb-4 fade-up-animation">
                            Software Developer | Java Backend Developer
                        </h2>
                        <p className="text-gray-700 mb-8 fade-up-animation">
                            Passionate about building scalable applications, developing
                            robust REST APIs, and creating software solutions that
                            simplify complex business processes.
                        </p>
                        <img alt="Berserker" className="mx-auto rounded-lg images fade-up-animation py-4" height="400"
                            src="images/pngwing.com.png" width="500" />
                    </div>
                </div>
                <div className={slide === 1 ? "slide active" : "slide"}>
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl font-bold mb-4 py-2 slide-in-animation">
                            <span className="headings">
                                Turning Ideas Into Powerful Software Solutions
                            </span>
                        </h1>
                        <h2 className="text-xl font-semibold mb-4 fade-up-animation">
                            Java | Spring Boot | REST APIs | Database Management
                        </h2>
                        <p className="text-gray-700 mb-8 fade-up-animation">
                            Experienced in backend development, application architecture,
                            database integration, and automation. Focused on writing clean,
                            maintainable code and delivering reliable solutions.
                        </p>
                        <img alt="Berserker" className="mx-auto rounded-lg images fade-up-animation" height="400"
                            src="images/Griffith.png" width="500" />
                    </div>
                </div>
                <div className={slide === 2 ? "slide active" : "slide"}>
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl font-bold mb-4 py-2 slide-in-animation">
                            <span className="headings">
                                Building Software That Makes a Difference
                            </span>
                        </h1>
                        <h2 className="text-xl font-semibold mb-4 fade-up-animation">
                            Problem Solver | Backend Engineer | Automation Enthusiast
                        </h2>
                        <p className="text-gray-700 mb-8 fade-up-animation">
                            Developed business-focused applications and automation tools
                            that streamline workflows, reduce manual effort, and improve
                            operational efficiency through practical technology solutions.
                        </p>
                        <img alt="Berserker" className="mx-auto rounded-lg images fade-up-animation py-[50px]" height="400"
                            src="images/Skull.png" width="500" />
                    </div>
                </div>
            </div>
        </section>
    );
}
