// assistant.js

document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('form.html')) {
        const form = document.getElementById('resumeForm');
        const assistantSidebar = document.getElementById('resumeAssistant');
        const jobDescriptionInput = document.getElementById('jobDescription');
        const atsScoreDisplay = document.getElementById('atsScore');
        const atsScoreBar = document.getElementById('atsScoreBar');
        const atsChecklist = document.getElementById('atsChecklist');
        const skillList = document.getElementById('skillList');
        const copySkillsBtn = document.getElementById('copySkillsBtn');
        const copyConfirmation = document.getElementById('copyConfirmation');
        const visualizeBtn = document.getElementById('visualizePathBtn');
        const modal = document.getElementById('careerModal');
        const closeModalBtn = document.getElementById('closeModalBtn');
        const chartContainer = document.getElementById('careerChartContainer');
        const suggestionsBox = document.getElementById('writingSuggestions');
        const generateSummaryBtn = document.getElementById('generateSummaryBtn');
        const summaryTextarea = document.getElementById('summary');

        const errorMessage = document.getElementById('errorMessage');
        const errorTitle = document.getElementById('errorTitle');
        const errorText = document.getElementById('errorText');

        function showAssistantError(message) {
            errorTitle.innerText = "Action Required";
            errorText.innerHTML = message;
            errorMessage.classList.remove('hidden');
            errorMessage.classList.add('flex');
        }

        let extractedKeywords = [];

        // --- FEATURE 1: AI KEYWORD EXTRACTION ---
        async function extractKeywords(text) {
            const apiKey = 'AIzaSyA4U2hrdXMIBaATzcnD_9R_2ijDI2ADK7E';
            if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
                const knownSkills = ['javascript','typescript','react','node','express','python','java','spring','c++','c#','go','ruby','php','sql','nosql','mongodb','postgres','mysql','docker','kubernetes','aws','gcp','azure','html','css','sass','tailwind','next.js','redux','graphql','rest','ci/cd','git','agile','scrum','leadership','communication','problem solving'];
                const textLower = text.toLowerCase();
                const found = Array.from(new Set(knownSkills.filter(s => textLower.includes(s))));
                return found.slice(0, 10);
            }
            const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;
            const prompt = `You are an expert technical recruiter. Analyze the following job description. Extract the top 10 most important technical skills, programming languages, and soft skills. Return the result ONLY as a valid JavaScript array of strings, like ["Java", "React", "Problem Solving"]. Do not include markdown or any other explanatory text. Job Description: ${text}`;
            try {
                const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
                if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
                const data = await response.json();
                const aiResponseText = data.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
                const cleanedText = aiResponseText.replace(/```javascript|```/g, '').trim();
                try { return JSON.parse(cleanedText); } catch (e) { return cleanedText.replace(/[\[\]"]/g, '').split(',').map(k => k.trim()).filter(Boolean); }
            } catch (error) {
                console.error("Failed to fetch from AI:", error);
                return [];
            }
        }
        
        function populateSkillsList() {
            if (extractedKeywords.length > 0) {
                skillList.innerHTML = '';
                extractedKeywords.forEach(skill => { skillList.innerHTML += `<p class="text-gray-800">${skill}</p>`; });
                copySkillsBtn.style.display = 'block';
            } else {
                skillList.innerHTML = `<p class="text-gray-500">Paste a job description to see skills.</p>`;
                copySkillsBtn.style.display = 'none';
            }
        }

        // --- FEATURE 2: LIVE ATS SCORE ---
        function calculateAtsScore() {
            let score = 0;
            let checklistHTML = '';
            
            const name = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            if (name && email && email.includes('@')) { score += 20; checklistHTML += `<p class="text-green-600">✅ Contact Info</p>`; } else { checklistHTML += `<p class="text-red-500">❌ Contact Info</p>`; }
            const summary = document.getElementById('summary').value;
            if (summary.trim().length > 50) { score += 20; checklistHTML += `<p class="text-green-600">✅ Professional Summary</p>`; } else { checklistHTML += `<p class="text-red-500">❌ Professional Summary</p>`; }
            const skills = document.getElementById('skills').value;
            if (skills.trim().length > 10) { score += 20; checklistHTML += `<p class="text-green-600">✅ Skills Section</p>`; } else { checklistHTML += `<p class="text-red-500">❌ Skills Section</p>`; }
            
            const jobTitle = document.querySelector('input[name="jobTitle[]"]').value;
            if (jobTitle.trim() !== '') { score += 20; checklistHTML += `<p class="text-green-600">✅ Work Experience</p>`; } else { checklistHTML += `<p class="text-red-500">❌ Work Experience</p>`; }
            
            if (extractedKeywords.length > 0) {
                const resumeText = (summary + ' ' + skills + ' ' + Array.from(document.querySelectorAll('textarea[name="responsibilities[]"]')).map(el => el.value).join(' ')).toLowerCase();
                const matchedKeywords = extractedKeywords.filter(k => resumeText.includes(k.toLowerCase())).length;
                const matchPercentage = matchedKeywords / extractedKeywords.length;
                score += Math.round(matchPercentage * 20);
                checklistHTML += `<p class="text-green-600">✅ Keyword Match (${matchedKeywords}/${extractedKeywords.length})</p>`;
            } else { checklistHTML += `<p class="text-gray-500">⚪ Keyword Match (No job desc.)</p>`; }

            atsScoreDisplay.innerText = `${score}/100`;
            atsScoreBar.style.width = `${score}%`;
            atsChecklist.innerHTML = checklistHTML;
        }

        // --- FEATURE 3: AI-POWERED CAREER PATH VISUALIZER ---
        async function generateCareerPathWithAI(jobTitle) {
            const apiKey = 'AIzaSyA4U2hrdXMIBaATzcnD_9R_2ijDI2ADK7E';
            if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
                const jt = jobTitle.toLowerCase();
                if (!/^[a-z\s]+$/.test(jt) || jt.length < 3) return 'INVALID_ROLE';
                const nodes = {
                    developer: 'Junior Developer-->Developer-->Senior Developer-->Tech Lead-->Engineering Manager',
                    designer: 'Junior Designer-->Designer-->Senior Designer-->Design Lead-->Design Manager',
                    analyst: 'Junior Analyst-->Analyst-->Senior Analyst-->Analytics Lead-->Head of Analytics',
                    marketer: 'Marketing Associate-->Marketing Specialist-->Marketing Manager-->Senior Marketing Manager-->Director of Marketing',
                };
                let chain = nodes.developer;
                if (jt.includes('design')) chain = nodes.designer;
                else if (jt.includes('analyst') || jt.includes('analytics') || jt.includes('data')) chain = nodes.analyst;
                else if (jt.includes('market')) chain = nodes.marketer;
                const parts = chain.split('-->');
                let graph = 'graph TD; ';
                for (let i = 0; i < parts.length - 1; i++) { graph += `N${i}[${parts[i]}]-->N${i+1}[${parts[i+1]}]; `; }
                return graph.trim();
            }
            const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;
            const prompt = `You are an expert career coach. A user has entered their job title: "${jobTitle}". 1. First, determine if this is a real, valid job title. 2. If it is a valid job title, create a potential career path for them. Return the path ONLY as Mermaid.js graph TD syntax, like "graph TD; A[Junior Developer] --> B[Senior Developer];". 3. If "${jobTitle}" does not seem like a real or valid job title, return the single phrase: "INVALID_ROLE". Do not include any other text, explanations, or markdown formatting.`;
            try {
                const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
                if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
                const data = await response.json();
                return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || 'API_ERROR';
            } catch (error) { console.error("Failed to fetch from AI for career path:", error); return 'API_ERROR'; }
        }

        // --- FEATURE 4: BULLET POINT "WEAKNESS" IDENTIFIER ---
        const weakVerbs = ['responsible for', 'worked on', 'was part of', 'helped with', 'assisted with'];
        const strongVerbSuggestions = {
            'responsible for': 'Try a stronger verb like: **Managed, Led, Owned, Orchestrated**',
            'worked on': 'Try a more specific verb like: **Engineered, Developed, Designed, Created, Implemented**',
            'was part of': 'Try a more active phrase like: **Collaborated on, Contributed to, Co-developed**',
            'helped with': 'Try a more impactful verb like: **Supported, Facilitated, Accelerated, Coordinated**',
            'assisted with': 'Try a more direct verb like: **Aided, Supported, Facilitated, Contributed to**'
        };

        // FIX: Now correctly checks both job description and responsibilities fields for content
        function analyzeWriting() {
            if (!suggestionsBox) return;

            const jobDescText = jobDescriptionInput.value.toLowerCase().trim();
            const experienceTextareas = document.querySelectorAll('textarea[name="responsibilities[]"]');
            let hasText = jobDescText.length > 0;
            let combinedText = jobDescText;
            
            experienceTextareas.forEach(textarea => {
                const text = textarea.value.toLowerCase().trim();
                if (text.length > 0) {
                    hasText = true;
                    combinedText += ' ' + text;
                }
            });

            if (!hasText) {
                suggestionsBox.innerHTML = '';
            } else {
                let suggestions = new Set();
                for (const weakVerb of weakVerbs) {
                    if (combinedText.includes(weakVerb)) {
                        suggestions.add(strongVerbSuggestions[weakVerb]);
                    }
                }

                if (suggestions.size > 0) {
                    suggestionsBox.innerHTML = Array.from(suggestions).map(s => `<p class="mb-1">${s}</p>`).join('');
                } else {
                    suggestionsBox.innerHTML = `<p class="text-green-600">✅ Your writing looks strong!</p>`;
                }
            }
        }
        
        // --- FEATURE 5: AI-POWERED SUMMARY GENERATOR ---
        async function generateSummaryWithAI(skills, jobTitles) {
            const apiKey = 'AIzaSyA4U2hrdXMIBaATzcnD_9R_2ijDI2ADK7E';
            if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
                const jobs = jobTitles.join(', ');
                const s = skills.split(',').map(x => x.trim()).filter(Boolean).slice(0, 6).join(', ');
                return `I am an experienced professional with roles including ${jobs}. I leverage ${s} to deliver impactful results and collaborate effectively across teams.`;
            }
            const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;
            const prompt = `You are a professional resume writer helping a client. Your task is to write a professional summary for their resume based on the information they provided.
            **Instructions for the tone and style:**
            - Write in the first person (e.g., "I am a...", "My passion is...").
            - Adopt a confident, professional, and natural tone. Avoid overly robotic language or excessive jargon.
            - Weave their skills and experience into a short, compelling story about who they are professionally. Focus on what drives them and what they have accomplished.
            **Client's Information:**
            - Key Skills: "${skills}"
            - Past Job Titles: "${jobTitles.join(', ')}"
            **Your Task:**
            Based on the instructions and the client's information, write a compelling, 2-3 sentence professional summary. Return ONLY the paragraph of text.`;
            try {
                const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
                if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
                const data = await response.json();
                return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
            } catch (error) {
                console.error("Failed to generate summary:", error);
                return "Sorry, there was an error generating the summary. Please try again.";
            }
        }
        
        const assistantToggleBtn = document.getElementById('assistantToggleBtn');
        const assistantContent = document.getElementById('assistantContent');
        if (assistantToggleBtn && assistantContent) {
            const openIcon = assistantToggleBtn.querySelector('.open-icon');
            const closeIcon = assistantToggleBtn.querySelector('.close-icon');
            assistantToggleBtn.addEventListener('click', function() {
                const isHidden = assistantContent.classList.toggle('hidden');
                if (openIcon && closeIcon) {
                    if (isHidden) { openIcon.classList.remove('hidden'); closeIcon.classList.add('hidden'); }
                    else { openIcon.classList.add('hidden'); closeIcon.classList.remove('hidden'); }
                }
            });
        }

        if (jobDescriptionInput) {
            jobDescriptionInput.addEventListener('input', async () => {
                const text = jobDescriptionInput.value;
                if (text.trim().length > 50) {
                    assistantSidebar.style.display = 'block';
                    skillList.innerHTML = `<p class="text-gray-500">🧠 Analyzing job description...</p>`;
                    extractedKeywords = await extractKeywords(text);
                    populateSkillsList();
                    calculateAtsScore();
                } else { assistantSidebar.style.display = 'none'; extractedKeywords = []; }
            });
        }
        if (copySkillsBtn) {
            copySkillsBtn.addEventListener('click', () => {
                const skillsText = extractedKeywords.join(', ');
                navigator.clipboard.writeText(skillsText).then(() => {
                    copyConfirmation.style.display = 'block';
                    setTimeout(() => { copyConfirmation.style.display = 'none'; }, 2000);
                });
            });
        }
        if (visualizeBtn) {
            visualizeBtn.addEventListener('click', async () => {
                const titleInput = document.querySelector('input[name="jobTitle[]"]');
                const currentJob = titleInput ? titleInput.value : '';
                if (!currentJob.trim()) { showAssistantError("Please enter a job title first."); return; }
                chartContainer.innerHTML = `<p>🧠 Generating career path...</p>`;
                modal.style.display = 'flex';
                document.body.classList.add('modal-open');
                const mermaidSyntax = await generateCareerPathWithAI(currentJob);
                if (mermaidSyntax === 'INVALID_ROLE') { chartContainer.innerHTML = `<p class="text-red-500">"${currentJob}" does not seem to be a valid role. Please choose a real career path.</p>`; return; }
                if (mermaidSyntax === 'API_ERROR') { chartContainer.innerHTML = `<p class="text-red-500">Sorry, there was an error connecting to the AI.</p>`; return; }
                if (typeof window.mermaid === 'undefined') { chartContainer.innerHTML = `<pre class="text-left whitespace-pre-wrap">${mermaidSyntax}</pre>`; return; }
                chartContainer.innerHTML = `<div class="mermaid">${mermaidSyntax}</div>`;
                window.mermaid.initialize({ startOnLoad: false });
                window.mermaid.run({ querySelector: '.mermaid' });
            });
        }
        if (closeModalBtn) { 
            closeModalBtn.addEventListener('click', () => { 
                modal.style.display = 'none'; 
                document.body.classList.remove('modal-open');
            }); 
        }
        if (form) {
            form.addEventListener('input', () => {
                calculateAtsScore();
                analyzeWriting();
            });
        }
        if (generateSummaryBtn) {
            generateSummaryBtn.addEventListener('click', async () => {
                const skills = document.getElementById('skills').value;
                const jobTitles = Array.from(document.querySelectorAll('input[name="jobTitle[]"]')).map(input => input.value).filter(Boolean);
                if (!skills || jobTitles.length === 0) {
                    showAssistantError("Please fill out your Skills and at least one Work Experience entry first.");
                    return;
                }
                summaryTextarea.value = "🧠 Generating a professional summary with AI...";
                const aiSummary = await generateSummaryWithAI(skills, jobTitles);
                summaryTextarea.value = aiSummary;
            });
        }
        
        calculateAtsScore();
        analyzeWriting();
    }
});