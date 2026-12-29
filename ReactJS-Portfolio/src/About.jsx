import React from 'react';

export default function About() {
    return (
        <section className="container mx-auto py-[200px] px-[100px] flex flex-col md:flex-row items-center" id="about">
            <div className="w-full md:w-1/2 p-6" data-aos="fade-right" data-aos-duration="2000">
                <h2 className="text-4xl font-bold text-gray-800 mb-4"><span className="headings">Know Me!!</span></h2>
                <p className="text-lg text-gray-700 mb-4">
                    Hi, I'm Sujal Jaiswar, a Java Backend Developer with 2+ years of professional experience building
                    Spring Boot applications, REST APIs, and secure enterprise workflows. I specialize in developing
                    reliable solutions for financial data processing, tax compliance, reporting, and internal business
                    operations using Java, Spring Security, Oracle, and MySQL.
                </p>
                <p className="text-lg text-gray-700 mb-4">
                    I have delivered 6+ automation applications using Selenium WebDriver, Apache POI, and Apache PDFBox,
                    reducing manual processing effort by 70–80%. One of my reporting workflows reduced processing time
                    from more than seven days to just 5–6 hours. I also work with authentication, authorization, RBAC,
                    large-scale Excel processing, and frontend integration using Angular and ReactJS.
                </p>
            </div>
            <div className="w-full md:w-1/2 p-1 flex justify-center" data-aos="fade-left" data-aos-duration="2000">
                <img height="400" src="images/file.png" alt="Sujal Jaiswar at the Gateway of India" width="400" className="images ME" />
            </div>
        </section>
    );
}
