import React from 'react';

export default function Journey() {
    return (
        <section className="bg-white mx-auto px-[300px] py-[100px]" id="Journey">
            <div className="container mx-auto">
                <h2 className="text-5xl font-extrabold text-center mb-12 text-gray-800"><span className="headings">Steps into
                        Tech</span></h2>
                <div className="relative">
                    <div
                        className="border-l-4 border-dotted border-gray-400 absolute h-full left-1/2 transform -translate-x-1/2">
                    </div>
                    <div className="space-y-8 py-20">
                        <div className="flex items-center w-full timeline-item">
                            <div className="bg-white w-1/2 text-right pr-8 border border-black p-4 rounded-lg relative">
                                <h2 className="text-xl font-bold">Secondary School Completion</h2>
                                <p className="text-gray-400">Shree Sanatan Dharm Vidyalaya</p>
                                <p className="text-gray-400">May 2019 | 59.20%</p>
                                <i
                                    className="fas fa-school absolute top-0 left-0 transform -translate-y-1/2 -translate-x-1/2 bg-white p-2 rounded-full text-black text-[40px] Left-NAV"></i>
                            </div>
                        </div>
                        <div className="flex items-center w-full timeline-item">
                            <div className="relative w-1/2">
                            </div>
                            <div className="bg-white w-1/2 pl-8 border border-black p-4 rounded-lg relative">
                                <h2 className="text-xl font-bold">High School Completion</h2>
                                <p className="text-gray-400">National Survodya Jr.Collages</p>
                                <p className="text-gray-400">May 2021 | 73.67%</p>
                                <i
                                    className="fas fa-graduation-cap absolute top-0 right-0 transform -translate-y-1/2 translate-x-1/2 bg-white p-2 rounded-full text-black text-[40px] Left-NAV"></i>
                            </div>
                        </div>
                        <div className="flex items-center w-full timeline-item">
                            <div className="bg-white w-1/2 text-right pr-8 border border-black p-4 rounded-lg relative">
                                <h2 className="text-xl font-bold">B.Sc in Information Technology</h2>
                                <p className="text-gray-400">Mumbai University</p>
                                <p className="text-gray-400">May 2024 | CGPA: 7.9</p>
                                <i
                                    className="fas fa-user-graduate absolute top-0 left-0 transform -translate-y-1/2 -translate-x-1/2 bg-white p-2 rounded-full text-black text-[40px] Left-NAV"></i>
                            </div>
                        </div>
                        <div className="flex items-center w-full timeline-item">
                            <div className="relative w-1/2">
                            </div>
                            <div className="bg-white w-1/2 pl-8 border border-black p-4 rounded-lg relative">
                                <h2 className="text-xl font-bold">First Job As Java Developer</h2>
                                <p className="text-gray-400">TGH PROCESS SOLUTION (P) LTD.</p>
                                <p className="text-gray-400">July 2024 - August 2026</p>
                                <i
                                    className="fas fa-briefcase absolute top-0 right-0 transform -translate-y-1/2 translate-x-1/2 bg-white p-2 rounded-full text-black text-[40px] Left-NAV"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
