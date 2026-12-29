import React from 'react';

const categoryLabels = {
    languages: "Languages",
    frameworks: "Frameworks",
    backend: "Backend",
    database: "Database",
    tools: "Tools and Technologies",
};

export default function Skills() {
    const [category, setCategory] = React.useState('languages');
    return (
        <section className="max-w-5xl py-[120px] mx-auto px-6" id="skills">
            <h2 className="text-3xl font-bold mb-10 text-center">
                <span className="headings">Coding Expertise</span>
            </h2>
            <div className="skill-categories">
                <button className={category === "languages" ? "skill-category active" : "skill-category"} type="button" aria-label="Languages" aria-pressed={category === "languages"}
                    onClick={() => setCategory("languages")}>
                    <i className="fas fa-code skill-category-icon" aria-hidden="true"></i>
                    <span className="skill-category-label">Languages</span>
                </button>
                <button className={category === "frameworks" ? "skill-category active" : "skill-category"} type="button" aria-label="Frameworks" aria-pressed={category === "frameworks"}
                    onClick={() => setCategory("frameworks")}>
                    <i className="fas fa-cubes skill-category-icon" aria-hidden="true"></i>
                    <span className="skill-category-label">Frameworks</span>
                </button>
                <button className={category === "backend" ? "skill-category active" : "skill-category"} type="button" aria-label="Backend" aria-pressed={category === "backend"}
                    onClick={() => setCategory("backend")}>
                    <i className="fas fa-server skill-category-icon" aria-hidden="true"></i>
                    <span className="skill-category-label">Backend</span>
                </button>
                <button className={category === "database" ? "skill-category active" : "skill-category"} type="button" aria-label="Database" aria-pressed={category === "database"}
                    onClick={() => setCategory("database")}>
                    <i className="fas fa-database skill-category-icon" aria-hidden="true"></i>
                    <span className="skill-category-label">Database</span>
                </button>
                <button className={category === "tools" ? "skill-category active" : "skill-category"} type="button" aria-label="Tools and Technologies" aria-pressed={category === "tools"}
                    onClick={() => setCategory("tools")}>
                    <i className="fas fa-toolbox skill-category-icon" aria-hidden="true"></i>
                    <span className="skill-category-label">Tools &amp; Technologies</span>
                </button>
            </div>
            <p className="skill-mobile-current" id="skill-mobile-current" aria-live="polite">{categoryLabels[category]}</p>
            <div className={category === "languages" ? "skill-content active" : "skill-content"} id="languages">
                <div className="skill-grid">
                    <div className="skill-item">
                        <i className="fab fa-java skill-logo"></i>
                        <div className="skill-details">
                            <h3>Java</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fab fa-js skill-logo"></i>
                        <div className="skill-details">
                            <h3>JavaScript</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fab fa-html5 skill-logo"></i>
                        <div className="skill-details">
                            <h3>HTML5</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fab fa-css3-alt skill-logo"></i>
                        <div className="skill-details">
                            <h3>CSS3</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-database skill-logo"></i>
                        <div className="skill-details">
                            <h3>SQL</h3>
                        </div>
                    </div>
                </div>
            </div>
            <div className={category === "frameworks" ? "skill-content active" : "skill-content"} id="frameworks">
                <div className="skill-grid">
                    <div className="skill-item">
                        <i className="fas fa-leaf skill-logo"></i>
                        <div className="skill-details">
                            <h3>Spring Boot</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-cogs skill-logo"></i>
                        <div className="skill-details">
                            <h3>Spring Framework</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-shield-alt skill-logo"></i>
                        <div className="skill-details">
                            <h3>Spring Security</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-layer-group skill-logo"></i>
                        <div className="skill-details">
                            <h3>Hibernate / JPA</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fab fa-angular skill-logo"></i>
                        <div className="skill-details">
                            <h3>Angular</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fab fa-react skill-logo"></i>
                        <div className="skill-details">
                            <h3>ReactJS</h3>
                        </div>
                    </div>
                </div>
            </div>
            <div className={category === "backend" ? "skill-content active" : "skill-content"} id="backend">
                <div className="skill-grid">
                    <div className="skill-item">
                        <i className="fas fa-exchange-alt skill-logo"></i>
                        <div className="skill-details">
                            <h3>REST API Development</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-key skill-logo"></i>
                        <div className="skill-details">
                            <h3>JWT Authentication</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-user-shield skill-logo"></i>
                        <div className="skill-details">
                            <h3>Role-Based Access Control</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-network-wired skill-logo"></i>
                        <div className="skill-details">
                            <h3>Microservices</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-plug skill-logo"></i>
                        <div className="skill-details">
                            <h3>API Integration</h3>
                        </div>
                    </div>
                </div>
            </div>
            <div className={category === "database" ? "skill-content active" : "skill-content"} id="database">
                <div className="skill-grid">
                    <div className="skill-item">
                        <i className="fas fa-database skill-logo"></i>
                        <div className="skill-details">
                            <h3>Oracle 21c</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-table skill-logo"></i>
                        <div className="skill-details">
                            <h3>MySQL</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-project-diagram skill-logo"></i>
                        <div className="skill-details">
                            <h3>Database Design</h3>
                        </div>
                    </div>
                </div>
            </div>
            <div className={category === "tools" ? "skill-content active" : "skill-content"} id="tools">
                <div className="skill-grid">
                    <div className="skill-item">
                        <i className="fab fa-git-alt skill-logo"></i>
                        <div className="skill-details">
                            <h3>Git & GitHub</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-cubes skill-logo"></i>
                        <div className="skill-details">
                            <h3>Apache Maven</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-robot skill-logo"></i>
                        <div className="skill-details">
                            <h3>Selenium WebDriver</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-file-excel skill-logo"></i>
                        <div className="skill-details">
                            <h3>Apache POI</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-file-pdf skill-logo"></i>
                        <div className="skill-details">
                            <h3>Apache PDFBox</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-paper-plane skill-logo"></i>
                        <div className="skill-details">
                            <h3>Postman</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <img className="skill-logo vscode-logo"
                            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"
                            alt="VS Code" />
                        <div className="skill-details">
                            <h3>VS Code</h3>
                        </div>
                    </div>
                    <div className="skill-item">
                        <i className="fas fa-database skill-logo"></i>
                        <div className="skill-details">
                            <h3>Oracle SQL Developer</h3>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
