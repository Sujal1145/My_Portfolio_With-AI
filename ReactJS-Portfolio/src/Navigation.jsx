import React from 'react';

export default function Navigation() {
    return (
        <>
            <div className="custom-cursor" id="custom-cursor"></div>
            <nav className="navbar fixed top-0 left-0 w-full bg-transparent p-4 flex justify-between items-center" id="navbar"
                data-aos="fade-down" data-aos-delay="2000" data-aos-duration="1000">
                <div className="logo-slide" id="logo">
                    <div className="container mx-auto pb-12 flex flex-col items-center">
                        <a href="#home">
                            <div className="nav-item brand">
                                <i className="nav-logo text-4xl"><img src="images/Berserk_logo_PNG_(5).png" alt="" width="40"
                                        height="40" /></i>
                                <div className="nav-details">
                                    <h3 className="text-xl font-semibold flex justify-between">
                                        <span><b>Sujal Jaiswar</b></span>
                                    </h3>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
            </nav>
            <div id="menuIcon">
                <i className="fas fa-bars Left-NAV" data-aos="fade-left" data-aos-delay="2000" data-aos-duration="1000"></i>
            </div>
            <div id="responsiveNav">
                <p>Hii👋<br />I'm Sujal Jaiswar <br /></p>
                <a href="#home"><strong>Start</strong></a>
                <a href="#about"><strong>About</strong></a>
                <a href="#Journey"><strong>Timeline</strong></a>
                <a href="#skills"><strong>Skills</strong></a>
                <a href="#projects"><strong>Work</strong></a>
                <a href="#contact"><strong>Connect</strong></a>
            </div>
            <div id="responsiveSocials" data-aos="fade-up">
                <a className="Left-NAV" href="https://github.com/Sujal1145"><i className="fab fa-github"></i></a>
                <a className="Left-NAV" href="https://www.linkedin.com/in/sujal-jaiswar-b315a5231/"><i
                        className="fab fa-linkedin"></i></a>
                <a className="Left-NAV" href="https://x.com/Sujal_jee_11"><i className="fa-brands fa-x-twitter "></i></a>
                <a className="Left-NAV" href="Sujal_Jaiswar_Java_Developer_2YOE.pdf"><i className="fas fa-file-alt"></i></a>
                <a className="Left-NAV" href="mailto:jaiswarsujal575@gmail.com"><i className="fas fa-envelope"></i></a>
                <a id="mode-toggle-mobile" className="Left-NAV Dark-mode"><i id="mode-icon-mobile" className="fa-solid fa-moon"></i></a>
            </div>
            <div
                className="fixed right-0 top-1/2 transform -translate-y-1/2 flex flex-col items-end space-y-4 pr-4 bg-transparent z-50">
                <a href="#home"
                    className="nav-rightSide text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 Right-NAV"
                    data-aos="fade-left" data-aos-delay="2000" data-aos-duration="1000"><strong>Start</strong></a>
                <a href="#about"
                    className="nav-rightSide text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 Right-NAV"
                    data-aos="fade-left" data-aos-delay="2000" data-aos-duration="1000"><strong>About</strong></a>
                <a href="#Journey"
                    className="nav-rightSide text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 Right-NAV"
                    data-aos="fade-left" data-aos-delay="2000" data-aos-duration="1000"><strong>Timeline</strong></a>
                <a href="#skills"
                    className="nav-rightSide text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 Right-NAV"
                    data-aos="fade-left" data-aos-delay="2000" data-aos-duration="1000"><strong>Skills</strong></a>
                <a href="#projects"
                    className="nav-rightSide text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 Right-NAV"
                    data-aos="fade-left" data-aos-delay="2000" data-aos-duration="1000"><strong>Work</strong></a>
                <a href="#contact"
                    className="nav-rightSide text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 Right-NAV"
                    data-aos="fade-left" data-aos-delay="2000" data-aos-duration="1000"><strong>Connect</strong></a>
            </div>
            <div
                className="fixed left-0 top-1/2 transform -translate-y-1/2 flex flex-col items-start space-y-4 pl-4 bg-transparent z-50">
                <div className="tooltip" data-aos="fade-right" data-aos-delay="2000" data-aos-duration="1000">
                    <a href="https://github.com/Sujal1145" target="_blank"
                        className="icon text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 text-[20px] Left-NAV">
                        <i className="fab fa-github"></i>
                    </a>
                    <span className="tooltiptext">GitHub</span>
                </div>
                <div className="tooltip" data-aos="fade-right" data-aos-delay="2000" data-aos-duration="1000">
                    <a href="https://www.linkedin.com/in/sujal-jaiswar-b315a5231/" target="_blank"
                        className="icon text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 text-[20px] Left-NAV">
                        <i className="fab fa-linkedin"></i>
                    </a>
                    <span className="tooltiptext">LinkedIn</span>
                </div>
                <div className="tooltip" data-aos="fade-right" data-aos-delay="2000" data-aos-duration="1000">
                    <a href="https://x.com/Sujal_jee_11" target="_blank"
                        className="icon text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 text-[20px] Left-NAV">
                        <i className="fa-brands fa-x-twitter "></i>
                    </a>
                    <span className="tooltiptext">Twitter</span>
                </div>
                <div className="tooltip" data-aos="fade-right" data-aos-delay="2000" data-aos-duration="1000">
                    <a href="Sujal_Jaiswar_Java_Developer_2YOE.pdf" target="_blank"
                        className="icon text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 text-[20px] Left-NAV">
                        <i className="fas fa-file-alt"></i>
                    </a>
                    <span className="tooltiptext">Resume</span>
                </div>
                <div className="tooltip" data-aos="fade-right" data-aos-delay="2000" data-aos-duration="1000">
                    <a href="mailto:jaiswarsujal575@gmail.com" target="_blank"
                        className="icon text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 text-[20px] Left-NAV">
                        <i className="fas fa-envelope"></i>
                    </a>
                    <span className="tooltiptext">Email</span>
                </div>
                <div className="tooltip" data-aos="fade-right" data-aos-delay="2000" data-aos-duration="1000">
                    <a id="mode-toggle"
                        className="icon text-gray-700 hover:text-gray-900 relative z-10 bg-transparent pr-2 text-[20px] Left-NAV Dark-mode">
                        <i id="mode-icon" className="fa-solid fa-moon"></i>
                    </a>
                    <span id="tooltip-text" className="tooltiptext">Dark Mode</span>
                </div>
            </div>
        </>
    );
}
