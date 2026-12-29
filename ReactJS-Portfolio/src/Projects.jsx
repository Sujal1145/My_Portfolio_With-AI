import React from 'react';
import { Gallery, MediaViewer } from './Gallery';
import { syncProjectSelectorHeight, useBrowserLayoutEffect } from './effects';

export default function Projects() {
    const [selected, setSelected] = React.useState('project3');
    const [viewer, setViewer] = React.useState(null);
    useBrowserLayoutEffect(syncProjectSelectorHeight, [selected]);
    return (
        <>
            <section className="bg-white p-[150px]  mx-auto p-12" id="projects">
                <div className="container mx-auto px-4" data-aos="fade-up" data-aos-anchor-placement="top-bottom"
                    data-aos-delay="300" data-aos-duration="600" data-aos-offset="300">
                    <h2 className="text-3xl font-bold text-center mb-8"><span className="headings">True Efforts</span></h2>
                    <div className="flex flex-col md:flex-row py-[10px]">
                        <div id="project-selector" className="w-full md:w-[300px] bg-white p-4 mb-4 md:mb-0">
                            <ul id="project-selector-list" className="project-selector-list">
                                <li className="cursor-pointer hover:bg-gray-100 flex items-center p-[10px] mb-4"
                                    onClick={() => setSelected('project3')}>
                                    <img alt="Thumbnail of Classic Residential House" className="w-30 h-30 object-cover mr-3"
                                        height="40" src="images/Projects/TghCa.in/tghlogo.png" width="40" />
                                    tghca.in Website
                                </li>
                                <li className="cursor-pointer hover:bg-gray-100 flex items-center p-[10px] mb-4"
                                    onClick={() => setSelected('project7')}>
                                    <img alt="TaskTracker / WorkSync thumbnail" className="w-10 h-10 object-cover mr-3" height="40"
                                        src="images/Projects/TaskTracker-WorkSync/Logo.png" width="40" />
                                    TaskTracker / WorkSync
                                </li>
                                <li className="cursor-pointer hover:bg-gray-100 flex items-center p-[10px] mb-4"
                                    onClick={() => setSelected('project8')}>
                                    <img alt="PAN/TAN Status and Utility thumbnail" className="w-10 h-10 object-cover mr-3"
                                        height="40" src="images/Projects/PAN-TAN-Utility/Logo.png" width="40" />
                                    PAN/TAN Status &amp; Utility
                                </li>
                                <li className="cursor-pointer hover:bg-gray-100 flex items-center p-[10px] mb-4"
                                    onClick={() => setSelected('project9')}>
                                    <img alt="ERI DSC Signer thumbnail" className="w-10 h-10 object-cover mr-3" height="40"
                                        src="images/Projects/ERI-DSC-Signer/Logo.png" width="40" />
                                    ERI DSC Signer
                                </li>
                                <li className="cursor-pointer hover:bg-gray-100 flex items-center p-[10px] mb-4"
                                    onClick={() => setSelected('project10')}>
                                    <img alt="BSR Report Generator thumbnail" className="w-10 h-10 object-cover mr-3" height="40"
                                        src="images/Projects/BSR-Report-Generator/Logo.png" width="40" />
                                    BSR Report Generator
                                </li>
                                <li className="cursor-pointer hover:bg-gray-100 flex items-center p-[10px] mb-4"
                                    onClick={() => setSelected('project11')}>
                                    <img alt="TCS-on-LRS Report Generator thumbnail" className="w-10 h-10 object-cover mr-3"
                                        height="40" src="images/Projects/TCS-on-LRS/Logo.png" width="40" />
                                    TCS-on-LRS Report Generator
                                </li>
                            </ul>
                        </div>
                        <div id="project-content" className="py-4 w-full h-full md:w-3/4 bg-white">
                            <div id="project1" className={selected === 'project1' ? 'project-details' : 'project-details hidden'}>
                                <Gallery paths="images/Projects/HomeCoach/HomeCoachBG.jpg|images/Projects/HomeCoach/home co (1).png" onOpen={setViewer} />
                                <h2 className="text-xl font-semibold mb-2">
                                    HomeCoach Website
                                </h2>
                                <p className="project-summary text-lg text-gray-800 font-medium">Personalized workout discovery for
                                    home fitness</p>
                                <p className="text-lg text-gray-700 mb-4">
                                    During my final year, I developed the HomeCoach website, a platform designed to help users
                                    find workout videos tailored to their needs. Users can select a specific body part and
                                    equipment, and the website intelligently recommends the most suitable workout videos. This
                                    project aimed to make fitness more accessible and personalized, enabling users to
                                    efficiently plan their workouts from the comfort of their homes. With a user-friendly
                                    interface and curated video suggestions, HomeCoach empowers individuals to stay fit and
                                    achieve their fitness goals conveniently.
                                </p>
                                <p className="project-stack text-lg text-gray-800 font-medium mb-3">HTML, CSS, JavaScript</p>
                            </div>
                            <div id="project3" className={selected === 'project3' ? 'project-details' : 'project-details hidden'}>
                                <Gallery paths="images/Projects/TghCa.in/Screen Recording 2026-12-16 181054.mp4|images/Projects/TghCa.in/Screenshot 2026-12-16 175410.png|images/Projects/TghCa.in/Screenshot 2026-12-16 175427.png|images/Projects/TghCa.in/Screenshot 2026-12-16 175439.png|images/Projects/TghCa.in/Screenshot 2026-12-16 175502.png|images/Projects/TghCa.in/CAFirmLogo.png" onOpen={setViewer} />
                                <h2 className="text-xl font-semibold mb-2">
                                    TGHCA.in - Professional Responsive Website
                                </h2>
                                <p className="project-summary text-lg text-gray-800 font-medium">Responsive professional website for
                                    CA firm services</p>
                                <p className="text-lg text-gray-700 mb-4">
                                    I designed and developed a professional, responsive website, TGHCA.in, using HTML, CSS, and
                                    JavaScript. The website was tailored to effectively showcase the company’s services and
                                    attract new clients. By implementing a user-friendly interface, I ensured optimal
                                    performance, seamless navigation, and accessibility across devices. The project highlights
                                    my ability to combine functionality with design to create a platform that meets business
                                    goals and enhances user engagement.
                                </p>
                                <p className="project-stack text-lg text-gray-800 font-medium mb-3">HTML, CSS, JavaScript</p>
                                <div className="project-links">
                                    <a className="Right-NAV" href="https://tghca.in/" target="_blank"
                                        rel="noopener noreferrer">
                                        <i className="fas fa-external-link-alt" aria-hidden="true"></i> Visit Site
                                    </a>
                                </div>
                            </div>
                            <div id="project7" className={selected === 'project7' ? 'project-details' : 'project-details hidden'}>
                                <Gallery paths="images/Projects/TaskTracker-WorkSync/WorkSync.mp4|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 155831.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160102.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160116.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160135.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160149.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160255.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160326.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160345.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160407.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160427.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160435.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160508.png|images/Projects/TaskTracker-WorkSync/Screen Recording 2026-12-16 161406.mp4|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160524.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 160537.png|images/Projects/TaskTracker-WorkSync/Screenshot 2026-12-16 161301.png" onOpen={setViewer} />
                                <h2 className="text-xl font-semibold mb-2">
                                    TaskTracker / WorkSync
                                </h2>
                                <p className="project-summary text-lg text-gray-800 font-medium">Role-based internal task and
                                    workflow management system</p>
                                <p className="text-lg text-gray-700 mb-4">
                                    Built an internal task and workflow management application for users, teams, tasks,
                                    compliance records, and ITSM-style requests. The Spring Boot backend manages authentication,
                                    user management, task assignment, status updates, and workflow operations through REST APIs.
                                    Spring Security provides role-based access for Administrators, Managers, Team Leads, and
                                    Employees, while ReactJS frontend workflows connect directly with Oracle-backed business
                                    logic.
                                </p>
                                <p className="project-stack text-lg text-gray-800 font-medium mb-3">Spring Boot, Spring Security,
                                    Spring Data JPA, Oracle 21c, REST APIs, ReactJS</p>
                            </div>
                            <div id="project8" className={selected === 'project8' ? 'project-details' : 'project-details hidden'}>
                                <Gallery paths="images/Projects/PAN-TAN-Utility/AdminLogin/adminLogin-blurred.mp4|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 174444.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 174510.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 174532.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 174554.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 174609.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 174618.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 174741.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 174752.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 174803.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 174833.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 174903.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 175000.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 175025.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 175042.png|images/Projects/PAN-TAN-Utility/AdminLogin/Screenshot 2026-11-24 175058.png|images/Projects/PAN-TAN-Utility/UserLogin/userLogin-blurred.mp4|images/Projects/PAN-TAN-Utility/UserLogin/Screenshot 2026-11-24 175548.png|images/Projects/PAN-TAN-Utility/UserLogin/Screenshot 2026-11-24 175710.png|images/Projects/PAN-TAN-Utility/UserLogin/Screenshot 2026-11-24 175723.png|images/Projects/PAN-TAN-Utility/UserLogin/Screenshot 2026-11-24 175732.png|images/Projects/PAN-TAN-Utility/UserLogin/Screenshot 2026-11-24 175747.png|images/Projects/PAN-TAN-Utility/UserLogin/Screenshot 2026-11-24 175755.png" onOpen={setViewer} />
                                <h2 className="text-xl font-semibold mb-2">
                                    PAN/TAN Status and Utility Backend
                                </h2>
                                <p className="project-summary text-lg text-gray-800 font-medium">Automated PAN/TAN verification and
                                    document utility workflows</p>
                                <p className="text-lg text-gray-700 mb-4">
                                    Developed Spring Boot APIs that automate PAN/TAN verification against TRACES through
                                    Selenium browser workflows. The service supports single and bulk lookups, PDF protection,
                                    digital signing, bulk file renaming, splitting, and email operations from Excel-driven
                                    inputs.
                                    PAN status checks, including 206AB applicability, are reused within the TCS-on-LRS reporting
                                    workflow for tax compliance and submission processing.
                                    Large Excel files are processed with streaming and Apache POI, producing detailed success
                                    and
                                    failure logs for audits and troubleshooting. Selected Angular pages provide the supporting
                                    frontend.
                                </p>
                                <p className="project-stack text-lg text-gray-800 font-medium mb-3">Spring Boot, Selenium WebDriver,
                                    Apache POI, Apache PDFBox, Angular</p>
                            </div>
                            <div id="project9" className={selected === 'project9' ? 'project-details' : 'project-details hidden'}>
                                <Gallery paths="images/Projects/ERI-DSC-Signer/ERI_DSC_Signer.png|images/Projects/ERI-DSC-Signer/ERI_DSC_Signer-2.png" onOpen={setViewer} />
                                <h2 className="text-xl font-semibold mb-2">
                                    ERI DSC Signer
                                </h2>
                                <p className="project-summary text-lg text-gray-800 font-medium">Secure desktop signing for ERI
                                    digital-signature workflows</p>
                                <p className="text-lg text-gray-700 mb-4">
                                    Built a Java desktop application that generates ERI-compatible digital-signature payloads
                                    using CMS/PKCS#7 and SHA-256 with RSA. Bouncy Castle handles cryptography, while SunPKCS11
                                    connects to USB Digital Signature Certificate tokens and PKCS#12 certificate files.
                                    The application supports certificate selection, signature verification, tamper testing,
                                    certificate export, and optional AES password encryption.
                                </p>
                                <p className="project-stack text-lg text-gray-800 font-medium mb-3">Java, Swing, Bouncy Castle,
                                    SunPKCS11, Maven</p>
                            </div>
                            <div id="project10" className={selected === 'project10' ? 'project-details' : 'project-details hidden'}>
                                <Gallery paths="images/Projects/BSR-Report-Generator/Vdo.mp4|images/Projects/BSR-Report-Generator/Img1.png|images/Projects/BSR-Report-Generator/Img2.png|images/Projects/BSR-Report-Generator/Img3.png|images/Projects/BSR-Report-Generator/Img4.png|images/Projects/BSR-Report-Generator/Img5.png|images/Projects/BSR-Report-Generator/Img6.png|images/Projects/BSR-Report-Generator/Img7.png" onOpen={setViewer} />
                                <h2 className="text-xl font-semibold mb-2">
                                    RBI BSR-2 Report Generator
                                </h2>
                                <p className="project-summary text-lg text-gray-800 font-medium">
                                    Automated RBI statutory return reporting from large Excel datasets
                                </p>
                                <p className="text-lg text-gray-700 mb-4">
                                    Developed a Java desktop application that automates the Reserve Bank of India's Basic
                                    Statistical Return
                                    (BSR-2) quarterly deposit return for banking compliance. It classifies deposits into RBI's
                                    numeric code
                                    scheme, cross-tabulates by branch, product, and maturity bucket, and generates an
                                    upload-ready report.
                                    The tool uses resumable step-by-step workflows to batch large datasets, reducing report
                                    generation time
                                    from over seven days to approximately five to six hours while eliminating manual
                                    classification errors.
                                </p>
                                <p className="project-stack text-lg text-gray-800 font-medium mb-3">
                                    Java · Java Swing · Apache POI · Maven
                                </p>
                            </div>
                            <div id="project11" className={selected === 'project11' ? 'project-details' : 'project-details hidden'}>
                                <Gallery paths="images/Projects/TCS-on-LRS/TCS-on-LRS.mp4|images/Projects/TCS-on-LRS/Screenshot 2026-11-24 170910.png|images/Projects/TCS-on-LRS/Screenshot 2026-11-24 170927.png|images/Projects/TCS-on-LRS/Screenshot 2026-11-24 170939.png|images/Projects/TCS-on-LRS/Screenshot 2026-11-24 170948.png|images/Projects/TCS-on-LRS/Screenshot 2026-11-24 171000.png|images/Projects/TCS-on-LRS/Screenshot 2026-11-24 171009.png|images/Projects/TCS-on-LRS/Screenshot 2026-11-24 171028.png" onOpen={setViewer} />
                                <h2 className="text-xl font-semibold mb-2">
                                    TCS-on-LRS Report Generator
                                </h2>
                                <p className="project-summary text-lg text-gray-800 font-medium">Automated TCS reporting from bank
                                    data and income-tax portals</p>
                                <p className="text-lg text-gray-700 mb-4">
                                    Built a Java desktop application that combines bank transaction Excel files, applies
                                    calculations and aggregations, and generates TCS reports in the required submission format.
                                    Selenium automates Chrome interactions with income-tax portals for bulk PAN verification,
                                    file uploads, and portal-generated data retrieval. Monthly files are merged and combined
                                    with portal results to produce submission-ready reports.
                                    The workflow also supports 206AB applicability checks by validating PAN status before tax
                                    reporting.
                                </p>
                                <p className="project-stack text-lg text-gray-800 font-medium mb-3">Java Swing, Maven, Apache POI,
                                    Selenium WebDriver</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <MediaViewer viewer={viewer} setViewer={setViewer} />
        </>
    );
}
