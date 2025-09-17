// js/download.js

document.addEventListener('DOMContentLoaded', function() {
    const resumeContainer = document.getElementById('resume-container');
    const downloadBtn = document.getElementById('downloadPdfBtn');
    const templateCssLink = document.getElementById('resumeTemplateCss');

    const resumeData = JSON.parse(localStorage.getItem('resumeData'));
    const selectedTemplateId = localStorage.getItem('selectedTemplateId');

    if (!resumeData || !selectedTemplateId) {
        resumeContainer.innerHTML = '<p>No resume data found. Please go back to the form and fill it out.</p>';
        return;
    }

    // Map template IDs to existing CSS files to ensure correct styling in PDF
    function cssPathForTemplate(id) {
        if (["1","2","3","4","5"].includes(id)) return `css/template-${id}.css`;
        if (id === "6") return 'css/template-2.css'; // modern-like
        if (id === "7") return 'css/template-4.css'; // two-column with sidebar
        if (id === "8") return 'css/template-5.css'; // beige sidebar
        return 'css/template-1.css';
    }
    templateCssLink.href = cssPathForTemplate(selectedTemplateId);

    function generateResumeHtml(data, templateId) {
        const photoHtml = data.photoData
            ? `<img class="profile-photo" src="${data.photoData}" alt="Profile Photo">`
            : '';

        switch (templateId) {
            case '1': // Classic Template (based on John Doe)
                return `
                    <div class="resume-pdf-container classic-theme">
                        <header class="resume-header">
                            <h1>${data.fullName}</h1>
                            <p class="contact-info">
                                ${data.address || ''} • ${data.phone || ''} • ${data.email}
                            </p>
                        </header>
                        <div class="divider"></div>
                        <section class="summary-section">
                            <h3>OBJECTIVE</h3>
                            <p>${data.summary}</p>
                        </section>
                        <section class="education-section">
                            <h3>EDUCATION</h3>
                            ${data.education.map(edu => `
                                <div class="edu-entry">
                                    <div class="details-left">
                                        <h4>${edu.school}</h4>
                                        <p>${edu.degree}</p>
                                    </div>
                                    <div class="details-right">
                                        <p class="dates">${edu.startDate} - ${edu.endDate}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </section>
                        <section class="experience-section">
                            <h3>WORK EXPERIENCE</h3>
                            ${data.workExperience.map(exp => `
                                <div class="job-entry">
                                    <div class="details-left">
                                        <h4>${exp.company}</h4>
                                        <p>${exp.jobTitle}</p>
                                    </div>
                                    <div class="details-right">
                                        <p class="dates">${exp.startDate} - ${exp.endDate}</p>
                                    </div>
                                    <p>${exp.responsibilities}</p>
                                </div>
                            `).join('')}
                        </section>
                        <section class="skills-section">
                            <h3>SKILLS</h3>
                            <p>${data.skills.join(', ')}</p>
                        </section>
                    </div>
                `;
            case '2': // Modern Template (based on Samantha L. Carter)
                return `
                    <div class="resume-pdf-container modern-theme">
                        <header class="resume-header">
                            <h1>${data.fullName}</h1>
                            <div class="contact-info-modern">
                                <p><i class="fas fa-envelope"></i> ${data.email}</p>
                                <p><i class="fas fa-phone"></i> ${data.phone || ''}</p>
                                <p><i class="fas fa-link"></i> ${data.links.map(link => `<a href="${link.url}">${link.label}</a>`).join(', ')}</p>
                            </div>
                        </header>
                        <main class="resume-main">
                            <section class="summary-section">
                                <h3 class="section-title"><i class="fas fa-user-circle"></i> About Me</h3>
                                <p>${data.summary}</p>
                            </section>
                            <section class="experience-section">
                                <h3 class="section-title"><i class="fas fa-briefcase"></i> Work History</h3>
                                ${data.workExperience.map(exp => `
                                    <div class="job-entry">
                                        <h4>${exp.jobTitle}</h4>
                                        <p class="company-info">${exp.company} | ${exp.startDate} - ${exp.endDate}</p>
                                        <p>${exp.responsibilities}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="education-section">
                                <h3 class="section-title"><i class="fas fa-graduation-cap"></i> Education</h3>
                                ${data.education.map(edu => `
                                    <div class="edu-entry">
                                        <h4>${edu.degree}</h4>
                                        <p class="school-info">${edu.school} | ${edu.startDate} - ${edu.endDate}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="skills-section">
                                <h3 class="section-title"><i class="fas fa-flask"></i> Skills</h3>
                                <p>${data.skills.join(', ')}</p>
                            </section>
                        </main>
                    </div>
                `;
            case '3': // Creative Template (based on Don Draper)
                return `
                    <div class="resume-pdf-container creative-theme">
                        <div class="sidebar">
                            ${photoHtml}
                            <section class="about-me">
                                <h3>ABOUT ME</h3>
                                <p>${data.summary}</p>
                            </section>
                            <section class="links-section">
                                <h3>LINKS</h3>
                                ${data.links.map(link => `<p><b>${link.label}:</b> <a href="${link.url}">${link.url}</a></p>`).join('')}
                            </section>
                            <section class="contact-section">
                                <h3>CONTACT</h3>
                                <p>Email: ${data.email}</p>
                                <p>Phone: ${data.phone || ''}</p>
                                <p>Address: ${data.address || ''}</p>
                            </section>
                        </div>
                        <div class="main-content-creative">
                            <header class="creative-header">
                                <h1>${data.fullName}</h1>
                                <p>${data.jobTitle || 'Creative Director'}</p>
                            </header>
                            <section class="experience-section">
                                <h3>WORK EXPERIENCE</h3>
                                ${data.workExperience.map(exp => `
                                    <div class="job-entry">
                                        <h4>${exp.jobTitle}</h4>
                                        <p class="company">${exp.company}</p>
                                        <p class="dates">${exp.startDate} - ${exp.endDate}</p>
                                        <p>${exp.responsibilities}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="education-section">
                                <h3>EDUCATION</h3>
                                ${data.education.map(edu => `
                                    <div class="edu-entry">
                                        <h4>${edu.degree} from ${edu.school}</h4>
                                        <p class="dates">${edu.startDate} - ${edu.endDate}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="skills-section">
                                <h3>SKILLS</h3>
                                <p>${data.skills.join(', ')}</p>
                            </section>
                        </div>
                    </div>
                `;
            case '4': // Professional Template - using a variation of the Modern theme
                return `
                    <div class="resume-pdf-container professional-theme">
                        <header class="resume-header">
                            <h1>${data.fullName}</h1>
                            <div class="contact-info-professional">
                                <p>${data.email} | ${data.phone || ''} | ${data.address || ''}</p>
                            </div>
                        </header>
                        <main class="resume-main">
                            <section class="summary-section">
                                <h3>Summary</h3>
                                <p>${data.summary}</p>
                            </section>
                            <section class="experience-section">
                                <h3>Work Experience</h3>
                                ${data.workExperience.map(exp => `
                                    <div class="job-entry">
                                        <h4>${exp.jobTitle} at ${exp.company}</h4>
                                        <p class="dates">${exp.startDate} - ${exp.endDate}</p>
                                        <p>${exp.responsibilities}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="education-section">
                                <h3>Education</h3>
                                ${data.education.map(edu => `
                                    <div class="edu-entry">
                                        <h4>${edu.degree} from ${edu.school}</h4>
                                        <p class="dates">${edu.startDate} - ${edu.endDate}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="skills-section">
                                <h3>Skills</h3>
                                <p>${data.skills.join(', ')}</p>
                            </section>
                        </main>
                    </div>
                `;
            case '5': // Minimalist Template - a very clean, simple layout
                return `
                    <div class="resume-pdf-container minimalist-theme">
                        <header class="resume-header">
                            <h1>${data.fullName}</h1>
                            <p>${data.summary}</p>
                        </header>
                        <div class="main-content-minimalist">
                            <div class="column-left">
                                <section class="contact-section">
                                    <h3>Contact</h3>
                                    <p>${data.phone || ''}</p>
                                    <p>${data.email}</p>
                                    <p>${data.address || ''}</p>
                                </section>
                                <section class="skills-section">
                                    <h3>Skills</h3>
                                    <ul>
                                        ${data.skills.map(skill => `<li>${skill}</li>`).join('')}
                                    </ul>
                                </section>
                                <section class="links-section">
                                    <h3>Links</h3>
                                    <ul>
                                        ${data.links.map(link => `<li><a href="${link.url}">${link.label}</a></li>`).join('')}
                                    </ul>
                                </section>
                            </div>
                            <div class="column-right">
                                <section class="experience-section">
                                    <h3>Work Experience</h3>
                                    ${data.workExperience.map(exp => `
                                        <div class="job-entry">
                                            <h4>${exp.jobTitle} at ${exp.company}</h4>
                                            <p>${exp.startDate} - ${exp.endDate}</p>
                                            <p>${exp.responsibilities}</p>
                                        </div>
                                    `).join('')}
                                </section>
                                <section class="education-section">
                                    <h3>Education</h3>
                                    ${data.education.map(edu => `
                                        <div class="edu-entry">
                                            <h4>${edu.degree} from ${edu.school}</h4>
                                            <p>${edu.startDate} - ${edu.endDate}</p>
                                        </div>
                                    `).join('')}
                                </section>
                            </div>
                        </div>
                    </div>
                `;
            case '6': // Executive Template - a more formal layout
                return `
                    <div class="resume-pdf-container executive-theme">
                        <header class="resume-header">
                            ${photoHtml}
                            <h1>${data.fullName}</h1>
                            <p class="summary">${data.summary}</p>
                            <div class="contact-info-executive">
                                <p><b>Email:</b> ${data.email}</p>
                                <p><b>Phone:</b> ${data.phone || ''}</p>
                                <p><b>Address:</b> ${data.address || ''}</p>
                            </div>
                        </header>
                        <main class="executive-main">
                            <section class="experience-section">
                                <h3>Work Experience</h3>
                                ${data.workExperience.map(exp => `
                                    <div class="job-entry">
                                        <h4>${exp.jobTitle} at ${exp.company}</h4>
                                        <p class="dates">${exp.startDate} - ${exp.endDate}</p>
                                        <p>${exp.responsibilities}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="education-section">
                                <h3>Education</h3>
                                ${data.education.map(edu => `
                                    <div class="edu-entry">
                                        <h4>${edu.degree} from ${edu.school}</h4>
                                        <p class="dates">${edu.startDate} - ${edu.endDate}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="skills-section">
                                <h3>Skills</h3>
                                <p>${data.skills.join(', ')}</p>
                            </section>
                            <section class="links-section">
                                <h3>Links</h3>
                                ${data.links.map(link => `
                                    <p><b>${link.label}:</b> <a href="${link.url}">${link.url}</a></p>
                                `).join('')}
                            </section>
                        </main>
                    </div>
                `;
            case '7': // NEW Template 7 (Isabel Schumacher)
                return `
                    <div class="resume-pdf-container template-7">
                        <div class="sidebar-7">
                            ${photoHtml}
                            <h2 class="name-7">${data.fullName}</h2>
                            <p class="title-7">${data.jobTitle || 'Graphics Designer'}</p>
                            <div class="section-title-7">About Me</div>
                            <p class="about-text-7">${data.summary}</p>
                            <div class="section-title-7">Contact</div>
                            <div class="contact-info-7">
                                <div class="contact-item-7"><i class="fas fa-phone"></i><span>${data.phone || ''}</span></div>
                                <div class="contact-item-7"><i class="fas fa-envelope"></i><span>${data.email}</span></div>
                                <div class="contact-item-7"><i class="fas fa-map-marker-alt"></i><span>${data.address || ''}</span></div>
                            </div>
                            <div class="section-title-7">Skills</div>
                            <ul class="skills-list-7">
                                ${data.skills.map(skill => `<li>${skill}</li>`).join('')}
                            </ul>
                            <div class="section-title-7">Languages</div>
                            <ul class="language-list-7">
                                ${data.languages.split(',').map(lang => `<li>${lang.trim()}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="main-content-7">
                            <div class="section-title-7">Education</div>
                            ${data.education.map(edu => `
                                <div class="education-item-7">
                                    <h4>${edu.degree}</h4>
                                    <p>${edu.school}</p>
                                    <p>${edu.startDate} - ${edu.endDate}</p>
                                </div>
                            `).join('')}
                            <div class="section-title-7">Experience</div>
                            ${data.workExperience.map(exp => `
                                <div class="experience-item-7">
                                    <h4>${exp.jobTitle}</h4>
                                    <p>${exp.company}</p>
                                    <p>${exp.startDate} - ${exp.endDate}</p>
                                    <p>${exp.responsibilities}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            case '8': // NEW Template 8 (Rachel Matthews)
                return `
                    <div class="resume-pdf-container template-8">
                        <div class="sidebar-8">
                            <div class="photo-container-8">
                                ${photoHtml}
                            </div>
                            <div class="contact-info-8">
                                <h3>Contact</h3>
                                <p><i class="fas fa-phone"></i>${data.phone || ''}</p>
                                <p><i class="fas fa-envelope"></i>${data.email}</p>
                                <p><i class="fas fa-map-marker-alt"></i>${data.address || ''}</p>
                                <p><i class="fas fa-link"></i>${data.links.map(link => `<a href="${link.url}">${link.label}</a>`).join(', ')}</p>
                            </div>
                            <div class="skills-8">
                                <h3>Key Skills</h3>
                                <ul>
                                    ${data.skills.map(skill => `<li>${skill}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                        <div class="main-content-8">
                            <header class="name-header-8">
                                <h1>${data.fullName}</h1>
                            </header>
                            <div class="summary-8">
                                <h3>About Me</h3>
                                <p>${data.summary}</p>
                            </div>
                            <div class="experience-8">
                                <h3>Professional Experience</h3>
                                ${data.workExperience.map(exp => `
                                    <div class="job-entry-8">
                                        <h4>${exp.jobTitle}</h4>
                                        <p>${exp.company} | ${exp.startDate} - ${exp.endDate}</p>
                                        <p>${exp.responsibilities}</p>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="education-8">
                                <h3>Education</h3>
                                ${data.education.map(edu => `
                                    <div class="education-entry-8">
                                        <h4>${edu.degree}</h4>
                                        <p>${edu.school} | ${edu.startDate} - ${edu.endDate}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `;
            default: // Fallback
                return `
                    <div class="resume-pdf-container default-theme">
                        <h1>${data.fullName}</h1>
                        <p>${data.summary}</p>
                        </div>`;
        }
    }

    resumeContainer.innerHTML = generateResumeHtml(resumeData, selectedTemplateId);

    downloadBtn.addEventListener('click', function() {
        const element = document.getElementById('resume-container');
        const opt = {
            margin: 0.5,
            filename: 'Resumify-Resume.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    });
});// js/download.js

document.addEventListener('DOMContentLoaded', function() {
    const resumeContainer = document.getElementById('resume-container');
    const downloadBtn = document.getElementById('downloadPdfBtn');
    const templateCssLink = document.getElementById('resumeTemplateCss');

    const resumeData = JSON.parse(localStorage.getItem('resumeData'));
    const selectedTemplateId = localStorage.getItem('selectedTemplateId');

    if (!resumeData || !selectedTemplateId) {
        resumeContainer.innerHTML = '<p>No resume data found. Please go back to the form and fill it out.</p>';
        return;
    }

    templateCssLink.href = `css/template-${selectedTemplateId}.css`;

    function generateResumeHtml(data, templateId) {
        const photoHtml = data.photoData
            ? `<img class="profile-photo" src="${data.photoData}" alt="Profile Photo">`
            : '';

        switch (templateId) {
            case '1': // Classic Template (based on John Doe)
                return `
                    <div class="resume-pdf-container classic-theme">
                        <header class="resume-header">
                            <h1>${data.fullName}</h1>
                            <p class="contact-info">
                                ${data.address || ''} • ${data.phone || ''} • ${data.email}
                            </p>
                        </header>
                        <div class="divider"></div>
                        <section class="summary-section">
                            <h3>OBJECTIVE</h3>
                            <p>${data.summary}</p>
                        </section>
                        <section class="education-section">
                            <h3>EDUCATION</h3>
                            ${data.education.map(edu => `
                                <div class="edu-entry">
                                    <div class="details-left">
                                        <h4>${edu.school}</h4>
                                        <p>${edu.degree}</p>
                                    </div>
                                    <div class="details-right">
                                        <p class="dates">${edu.startDate} - ${edu.endDate}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </section>
                        <section class="experience-section">
                            <h3>WORK EXPERIENCE</h3>
                            ${data.workExperience.map(exp => `
                                <div class="job-entry">
                                    <div class="details-left">
                                        <h4>${exp.company}</h4>
                                        <p>${exp.jobTitle}</p>
                                    </div>
                                    <div class="details-right">
                                        <p class="dates">${exp.startDate} - ${exp.endDate}</p>
                                    </div>
                                    <p>${exp.responsibilities}</p>
                                </div>
                            `).join('')}
                        </section>
                        <section class="skills-section">
                            <h3>SKILLS</h3>
                            <p>${data.skills.join(', ')}</p>
                        </section>
                    </div>
                `;
            case '2': // Modern Template (based on Samantha L. Carter)
                return `
                    <div class="resume-pdf-container modern-theme">
                        <header class="resume-header">
                            <h1>${data.fullName}</h1>
                            <div class="contact-info-modern">
                                <p><i class="fas fa-envelope"></i> ${data.email}</p>
                                <p><i class="fas fa-phone"></i> ${data.phone || ''}</p>
                                <p><i class="fas fa-link"></i> ${data.links.map(link => `<a href="${link.url}">${link.label}</a>`).join(', ')}</p>
                            </div>
                        </header>
                        <main class="resume-main">
                            <section class="summary-section">
                                <h3 class="section-title"><i class="fas fa-user-circle"></i> About Me</h3>
                                <p>${data.summary}</p>
                            </section>
                            <section class="experience-section">
                                <h3 class="section-title"><i class="fas fa-briefcase"></i> Work History</h3>
                                ${data.workExperience.map(exp => `
                                    <div class="job-entry">
                                        <h4>${exp.jobTitle}</h4>
                                        <p class="company-info">${exp.company} | ${exp.startDate} - ${exp.endDate}</p>
                                        <p>${exp.responsibilities}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="education-section">
                                <h3 class="section-title"><i class="fas fa-graduation-cap"></i> Education</h3>
                                ${data.education.map(edu => `
                                    <div class="edu-entry">
                                        <h4>${edu.degree}</h4>
                                        <p class="school-info">${edu.school} | ${edu.startDate} - ${edu.endDate}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="skills-section">
                                <h3 class="section-title"><i class="fas fa-flask"></i> Skills</h3>
                                <p>${data.skills.join(', ')}</p>
                            </section>
                        </main>
                    </div>
                `;
            case '3': // Creative Template (based on Don Draper)
                return `
                    <div class="resume-pdf-container creative-theme">
                        <div class="sidebar">
                            ${photoHtml}
                            <section class="about-me">
                                <h3>ABOUT ME</h3>
                                <p>${data.summary}</p>
                            </section>
                            <section class="links-section">
                                <h3>LINKS</h3>
                                ${data.links.map(link => `<p><b>${link.label}:</b> <a href="${link.url}">${link.url}</a></p>`).join('')}
                            </section>
                            <section class="contact-section">
                                <h3>CONTACT</h3>
                                <p>Email: ${data.email}</p>
                                <p>Phone: ${data.phone || ''}</p>
                                <p>Address: ${data.address || ''}</p>
                            </section>
                        </div>
                        <div class="main-content-creative">
                            <header class="creative-header">
                                <h1>${data.fullName}</h1>
                                <p>${data.jobTitle || 'Creative Director'}</p>
                            </header>
                            <section class="experience-section">
                                <h3>WORK EXPERIENCE</h3>
                                ${data.workExperience.map(exp => `
                                    <div class="job-entry">
                                        <h4>${exp.jobTitle}</h4>
                                        <p class="company">${exp.company}</p>
                                        <p class="dates">${exp.startDate} - ${exp.endDate}</p>
                                        <p>${exp.responsibilities}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="education-section">
                                <h3>EDUCATION</h3>
                                ${data.education.map(edu => `
                                    <div class="edu-entry">
                                        <h4>${edu.degree} from ${edu.school}</h4>
                                        <p class="dates">${edu.startDate} - ${edu.endDate}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="skills-section">
                                <h3>SKILLS</h3>
                                <p>${data.skills.join(', ')}</p>
                            </section>
                        </div>
                    </div>
                `;
            // Updated new template IDs
            case '4': // NEW Template 4 (Isabel Schumacher)
                return `
                    <div class="resume-pdf-container template-4">
                        <div class="sidebar-4">
                            ${photoHtml}
                            <h2 class="name-4">${data.fullName}</h2>
                            <p class="title-4">${data.jobTitle || 'Graphics Designer'}</p>
                            <div class="section-title-4">About Me</div>
                            <p class="about-text-4">${data.summary}</p>
                            <div class="section-title-4">Contact</div>
                            <div class="contact-info-4">
                                <div class="contact-item-4"><i class="fas fa-phone"></i><span>${data.phone || ''}</span></div>
                                <div class="contact-item-4"><i class="fas fa-envelope"></i><span>${data.email}</span></div>
                                <div class="contact-item-4"><i class="fas fa-map-marker-alt"></i><span>${data.address || ''}</span></div>
                            </div>
                            <div class="section-title-4">Skills</div>
                            <ul class="skills-list-4">
                                ${data.skills.map(skill => `<li>${skill}</li>`).join('')}
                            </ul>
                            <div class="section-title-4">Languages</div>
                            <ul class="language-list-4">
                                ${data.languages.split(',').map(lang => `<li>${lang.trim()}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="main-content-4">
                            <div class="section-title-4">Education</div>
                            ${data.education.map(edu => `
                                <div class="education-item-4">
                                    <h4>${edu.degree}</h4>
                                    <p>${edu.school}</p>
                                    <p>${edu.startDate} - ${edu.endDate}</p>
                                </div>
                            `).join('')}
                            <div class="section-title-4">Experience</div>
                            ${data.workExperience.map(exp => `
                                <div class="experience-item-4">
                                    <h4>${exp.jobTitle}</h4>
                                    <p>${exp.company}</p>
                                    <p>${exp.startDate} - ${exp.endDate}</p>
                                    <p>${exp.responsibilities}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            case '5': // NEW Template 5 (Rachel Matthews)
                return `
                    <div class="resume-pdf-container template-5">
                        <div class="sidebar-5">
                            <div class="photo-container-5">
                                ${photoHtml}
                            </div>
                            <div class="contact-info-5">
                                <h3>Contact</h3>
                                <p><i class="fas fa-phone"></i>${data.phone || ''}</p>
                                <p><i class="fas fa-envelope"></i>${data.email}</p>
                                <p><i class="fas fa-map-marker-alt"></i>${data.address || ''}</p>
                                <p><i class="fas fa-link"></i>${data.links.map(link => `<a href="${link.url}">${link.label}</a>`).join(', ')}</p>
                            </div>
                            <div class="skills-5">
                                <h3>Key Skills</h3>
                                <ul>
                                    ${data.skills.map(skill => `<li>${skill}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                        <div class="main-content-5">
                            <header class="name-header-5">
                                <h1>${data.fullName}</h1>
                            </header>
                            <div class="summary-5">
                                <h3>About Me</h3>
                                <p>${data.summary}</p>
                            </div>
                            <div class="experience-5">
                                <h3>Professional Experience</h3>
                                ${data.workExperience.map(exp => `
                                    <div class="job-entry-5">
                                        <h4>${exp.jobTitle}</h4>
                                        <p>${exp.company} | ${exp.startDate} - ${exp.endDate}</p>
                                        <p>${exp.responsibilities}</p>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="education-5">
                                <h3>Education</h3>
                                ${data.education.map(edu => `
                                    <div class="education-entry-5">
                                        <h4>${edu.degree}</h4>
                                        <p>${edu.school} | ${edu.startDate} - ${edu.endDate}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `;
            case '6': // Executive Template - a more formal layout
                return `
                    <div class="resume-pdf-container executive-theme">
                        <header class="resume-header">
                            ${photoHtml}
                            <h1>${data.fullName}</h1>
                            <p class="summary">${data.summary}</p>
                            <div class="contact-info-executive">
                                <p><b>Email:</b> ${data.email}</p>
                                <p><b>Phone:</b> ${data.phone || ''}</p>
                                <p><b>Address:</b> ${data.address || ''}</p>
                            </div>
                        </header>
                        <main class="executive-main">
                            <section class="experience-section">
                                <h3>Work Experience</h3>
                                ${data.workExperience.map(exp => `
                                    <div class="job-entry">
                                        <h4>${exp.jobTitle} at ${exp.company}</h4>
                                        <p class="dates">${exp.startDate} - ${exp.endDate}</p>
                                        <p>${exp.responsibilities}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="education-section">
                                <h3>Education</h3>
                                ${data.education.map(edu => `
                                    <div class="edu-entry">
                                        <h4>${edu.degree} from ${edu.school}</h4>
                                        <p class="dates">${edu.startDate} - ${edu.endDate}</p>
                                    </div>
                                `).join('')}
                            </section>
                            <section class="skills-section">
                                <h3>Skills</h3>
                                <p>${data.skills.join(', ')}</p>
                            </section>
                            <section class="links-section">
                                <h3>Links</h3>
                                ${data.links.map(link => `
                                    <p><b>${link.label}:</b> <a href="${link.url}">${link.url}</a></p>
                                `).join('')}
                            </section>
                        </main>
                    </div>
                `;
            default: // Default fallback
                return `<div class="resume-pdf-container default-theme">
                        <h1>${data.fullName}</h1>
                        <p>${data.summary}</p>
                        </div>`;
        }
    }

    resumeContainer.innerHTML = generateResumeHtml(resumeData, selectedTemplateId);

    downloadBtn.addEventListener('click', function() {
        const element = document.getElementById('resume-container');
        const opt = {
            margin: 0.5,
            filename: 'Resumify-Resume.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    });
});