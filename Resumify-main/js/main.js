// main.js

document.addEventListener('DOMContentLoaded', function() {
    
    // --- Code for all pages ---
    
    // --- Logic for the Landing Page (index.html) ---
    const startBtn = document.getElementById('startBtn');
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            localStorage.removeItem('step1Complete');
            localStorage.removeItem('step2Complete');
            localStorage.removeItem('selectedTemplateId');
            localStorage.removeItem('resumeData');
            window.location.href = 'steps.html';
        });
    }

    // --- Logic for the Steps Page (steps.html) ---
    if (window.location.pathname.includes('steps.html')) {
        const step1Link = document.getElementById('step1-link');
        const step2Link = document.getElementById('step2-link');
        const step3Link = document.getElementById('step3-link');
        const step1Card = document.querySelector('.step[data-step="1"]');
        const step2Card = document.querySelector('.step[data-step="2"]');
        const step3Card = document.querySelector('.step[data-step="3"]');
        const isStep1Complete = localStorage.getItem('step1Complete') === 'true';
        const isStep2Complete = localStorage.getItem('step2Complete') === 'true';

        if (isStep1Complete) {
            step1Card.classList.add('completed');
            const checkmark = step1Card.querySelector('.checkmark-icon');
            if (checkmark) { checkmark.style.display = 'block'; }
            step1Link.href = 'template.html';
            step1Card.classList.remove('disabled');
        } else {
            step1Link.href = 'template.html';
            step1Card.classList.remove('disabled');
        }
        
        if (isStep1Complete) {
            step2Link.href = 'form.html';
            step2Card.classList.remove('disabled');
        } else {
            step2Link.href = '#';
            step2Card.classList.add('disabled');
        }
        
        if (isStep2Complete) {
            step2Card.classList.add('completed');
            const checkmark = step2Card.querySelector('.checkmark-icon');
            if (checkmark) { checkmark.style.display = 'block'; }
            step3Link.href = 'download.html';
            step3Card.classList.remove('disabled');
        } else {
            step3Link.href = '#';
            step3Card.classList.add('disabled');
        }
    }
    
    // --- Logic for the Template Selection Page (template.html) ---
    if (window.location.pathname.includes('template.html')) {
        const templateLinks = document.querySelectorAll('.template-link');
        
        templateLinks.forEach(link => {
            link.addEventListener('click', function(event) {
                event.preventDefault();
                const templateId = this.getAttribute('data-template-id');
                localStorage.setItem('selectedTemplateId', templateId);
                localStorage.setItem('step1Complete', 'true');
                window.location.href = 'steps.html';
            });
        });

        const selectedTemplateId = localStorage.getItem('selectedTemplateId');
        if (selectedTemplateId) {
            const selectedLink = document.querySelector(`[data-template-id="${selectedTemplateId}"]`);
            if (selectedLink) {
                selectedLink.classList.add('selected-template');
            }
        }
    }

    // --- Logic for the Form Page (form.html) ---
    if (window.location.pathname.includes('form.html')) {
        const form = document.getElementById('resumeForm');
        const workExperienceContainer = document.getElementById('workExperienceContainer');
        const educationContainer = document.getElementById('educationContainer');
        const linksContainer = document.getElementById('linksContainer');
        const addWorkButton = document.getElementById('addWorkExperience');
        const addEducationButton = document.getElementById('addEducation');
        const addLinkButton = document.getElementById('addLink');
        const photoUploadInput = document.getElementById('photoUpload');
        const profilePhotoPreview = document.getElementById('profilePhotoPreview');
        const successMessage = document.getElementById('successMessage');
        const errorMessage = document.getElementById('errorMessage');
        const closeErrorBtn = document.getElementById('closeErrorBtn');
        const errorTitle = document.getElementById('errorTitle');
        const errorText = document.getElementById('errorText');
        const formProgressBar = document.getElementById('formProgressBar');

        const modeToggle = document.getElementById('modeToggle');
        const mainWrapper = document.querySelector('.main-wrapper');
        const savedTheme = localStorage.getItem('theme');

        if (savedTheme) {
            mainWrapper.classList.add(savedTheme);
            updateModeToggleButton(savedTheme);
        } else {
            mainWrapper.classList.add('dark-mode');
            updateModeToggleButton('dark-mode');
        }

        function updateModeToggleButton(theme) {
            if (theme === 'dark-mode') {
                modeToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;
                modeToggle.classList.remove('bg-gray-200');
                modeToggle.classList.add('bg-gray-800');
            } else {
                modeToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`;
                modeToggle.classList.remove('bg-gray-800');
                modeToggle.classList.add('bg-gray-200');
            }
        }

        modeToggle.addEventListener('click', function() {
            if (mainWrapper.classList.contains('dark-mode')) {
                mainWrapper.classList.remove('dark-mode');
                mainWrapper.classList.add('light-mode');
                localStorage.setItem('theme', 'light-mode');
                updateModeToggleButton('light-mode');
            } else {
                mainWrapper.classList.remove('light-mode');
                mainWrapper.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark-mode');
                updateModeToggleButton('dark-mode');
            }
        });

        // The AI Assistant toggle button is now removed. All assistant code is managed by CSS.
        
        function showError(title, message) {
            errorTitle.innerText = title;
            errorText.innerHTML = message;
            errorMessage.classList.remove('hidden');
            errorMessage.classList.add('flex');
        }

        closeErrorBtn.addEventListener('click', () => {
            errorMessage.classList.add('hidden');
            errorMessage.classList.remove('flex');
        });

        function loadFormData() {
            const savedData = localStorage.getItem('resumeData');
            if (savedData) {
                const data = JSON.parse(savedData);
                document.getElementById('fullName').value = data.fullName || '';
                document.getElementById('email').value = data.email || '';
                document.getElementById('phone').value = data.phone || '';
                document.getElementById('address').value = data.address || '';
                document.getElementById('summary').value = data.summary || '';
                document.getElementById('skills').value = data.skills ? data.skills.join(', ') : '';
                document.getElementById('languages').value = data.languages || '';
                if (data.photoData) { profilePhotoPreview.src = data.photoData; }
                workExperienceContainer.innerHTML = '';
                educationContainer.innerHTML = '';
                linksContainer.innerHTML = '';
                if (data.workExperience && data.workExperience.length > 0) { data.workExperience.forEach(entry => createWorkExperienceEntry(entry)); } else { createWorkExperienceEntry(); }
                if (data.education && data.education.length > 0) { data.education.forEach(entry => createEducationEntry(entry)); } else { createEducationEntry(); }
                if (data.links && data.links.length > 0) { data.links.forEach(entry => createLinkEntry(entry)); } else { createLinkEntry(); }
            } else {
                createWorkExperienceEntry();
                createEducationEntry();
                createLinkEntry();
            }
            updateRemoveButtonsVisibility();
            updateProgressBar();
        }
        
        // --- Fix for auto-expanding textareas ---
        function autoExpandTextarea(element) {
            element.style.height = 'auto';
            element.style.height = element.scrollHeight + 'px';
        }

        // Add event listeners to all textareas to make them auto-expand
        document.querySelectorAll('textarea').forEach(textarea => {
            textarea.addEventListener('input', () => {
                autoExpandTextarea(textarea);
            });
        });
        
        function updateProgressBar() {
            let totalFields = 0;
            let completedFields = 0;
            const requiredFields = [
                document.getElementById('fullName'),
                document.getElementById('email'),
                document.getElementById('summary'),
                document.getElementById('skills')
            ];

            requiredFields.forEach(field => {
                totalFields++;
                if (field.value.trim() !== '') {
                    completedFields++;
                }
            });

            totalFields += 2;
            if (document.querySelector('.work-experience-item input[name="jobTitle[]"]').value.trim() !== '') {
                completedFields++;
            }
            if (document.querySelector('.education-item input[name="degree[]"]').value.trim() !== '') {
                completedFields++;
            }

            const progress = Math.min(100, (completedFields / totalFields) * 100);
            formProgressBar.style.width = `${progress}%`;
        }

        function createWorkExperienceEntry(data = {}) {
            const newEntry = document.createElement('div');
            newEntry.classList.add('work-experience-item', 'p-4', 'border', 'rounded-lg', 'bg-gray-50', 'flex', 'items-start', 'gap-4');
            newEntry.innerHTML = `
                <div class="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="form-group"><label class="block text-sm font-medium text-gray-700">Job Title</label><input type="text" name="jobTitle[]" placeholder="e.g., Senior Software Engineer" value="${data.jobTitle || ''}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"></div>
                    <div class="form-group"><label class="block text-sm font-medium text-gray-700">Company</label><input type="text" name="company[]" placeholder="e.g., Tech Solutions Inc." value="${data.company || ''}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"></div>
                    <div class="form-group"><label class="block text-sm font-medium text-gray-700">Start Date</label><input type="date" name="workStartDate[]" value="${data.startDate || ''}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"></div>
                    <div class="form-group"><label class="block text-sm font-medium text-gray-700">End Date</label><input type="date" name="workEndDate[]" value="${data.endDate || ''}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"></div>
                    <div class="form-group md:col-span-2"><label class="block text-sm font-medium text-gray-700">Responsibilities</label><textarea name="responsibilities[]" rows="4" placeholder="Describe your key responsibilities and achievements." class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500">${data.responsibilities || ''}</textarea></div>
                </div>
                <button type="button" class="remove-button self-center text-red-500 hover:text-red-700 transition-colors hidden" aria-label="Remove work experience"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></button>
            `;
            workExperienceContainer.appendChild(newEntry);
        }

        function createEducationEntry(data = {}) {
            const newEntry = document.createElement('div');
            newEntry.classList.add('education-item', 'p-4', 'border', 'rounded-lg', 'bg-gray-50', 'flex', 'items-start', 'gap-4');
            newEntry.innerHTML = `
                <div class="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="form-group"><label class="block text-sm font-medium text-gray-700">Degree</label><input type="text" name="degree[]" placeholder="e.g., Bachelor of Science in Computer Science" value="${data.degree || ''}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"></div>
                    <div class="form-group"><label class="block text-sm font-medium text-gray-700">University/School</label><input type="text" name="school[]" placeholder="e.g., State University" value="${data.school || ''}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"></div>
                    <div class="form-group"><label class="block text-sm font-medium text-gray-700">Start Date</label><input type="date" name="eduStartDate[]" value="${data.startDate || ''}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"></div>
                    <div class="form-group"><label class="block text-sm font-medium text-gray-700">End Date</label><input type="date" name="eduEndDate[]" value="${data.endDate || ''}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"></div>
                </div>
                <button type="button" class="remove-button self-center text-red-500 hover:text-red-700 transition-colors hidden" aria-label="Remove education entry"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></button>
            `;
            educationContainer.appendChild(newEntry);
        }

        function createLinkEntry(data = {}) {
            const newEntry = document.createElement('div');
            newEntry.classList.add('link-item', 'flex', 'items-start', 'gap-4', 'p-4', 'border', 'rounded-lg', 'bg-gray-50', 'flex', 'items-start', 'gap-4');
            newEntry.innerHTML = `
                <div class="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="form-group"><label class="block text-sm font-medium text-gray-700">Link Label</label><input type="text" name="linkLabel[]" placeholder="e.g., LinkedIn, GitHub" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"></div>
                    <div class="form-group"><label class="block text-sm font-medium text-gray-700">Link URL</label><input type="url" name="linkUrl[]" placeholder="https://www.linkedin.com/in/johndoe" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"></div>
                </div>
                <button type="button" class="remove-button self-center text-red-500 hover:text-red-700 transition-colors hidden" aria-label="Remove link"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></button>
            `;
            linksContainer.appendChild(newEntry);
        }
        
        function updateRemoveButtonsVisibility() {
            const allItemContainers = [workExperienceContainer, educationContainer, linksContainer];
            allItemContainers.forEach(container => {
                const items = container.children;
                if (items.length <= 1) {
                    if (items[0]) {
                        items[0].querySelector('.remove-button').classList.add('hidden');
                    }
                } else {
                    Array.from(items).forEach(item => {
                        item.querySelector('.remove-button').classList.remove('hidden');
                    });
                }
            });
        }

        if (addWorkButton) {
            addWorkButton.addEventListener('click', () => {
                createWorkExperienceEntry();
                updateRemoveButtonsVisibility();
            });
        }
        if (addEducationButton) {
            addEducationButton.addEventListener('click', () => {
                createEducationEntry();
                updateRemoveButtonsVisibility();
            });
        }
        if (addLinkButton) {
            addLinkButton.addEventListener('click', () => {
                createLinkEntry();
                updateRemoveButtonsVisibility();
            });
        }

        form.addEventListener('click', function(event) {
            const removeButton = event.target.closest('.remove-button');
            if (removeButton) {
                const itemToRemove = removeButton.closest('.work-experience-item, .education-item, .link-item');
                const container = itemToRemove.parentElement;

                if (container.children.length > 1) {
                    itemToRemove.remove();
                    updateRemoveButtonsVisibility();
                }
            }
        });

        if (photoUploadInput && profilePhotoPreview) {
            photoUploadInput.addEventListener('change', function(event) {
                const file = event.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) { profilePhotoPreview.src = e.target.result; };
                    reader.readAsDataURL(file);
                }
            });
        }

        function validateForm() {
            let isValid = true;
            let errorMessages = [];

            const fullName = document.getElementById('fullName');
            const email = document.getElementById('email');
            const summary = document.getElementById('summary');
            const skills = document.getElementById('skills');
            
            if (fullName.value.trim() === '') {
                fullName.classList.add('border-red-500');
                errorMessages.push('Full Name is required.');
                isValid = false;
            } else { fullName.classList.remove('border-red-500'); }
            
            if (email.value.trim() === '') {
                email.classList.add('border-red-500');
                errorMessages.push('Email Address is required.');
                isValid = false;
            } else { email.classList.remove('border-red-500'); }
            
            if (summary.value.trim() === '') {
                summary.classList.add('border-red-500');
                errorMessages.push('Professional Summary is required.');
                isValid = false;
            } else { summary.classList.remove('border-red-500'); }

            if (skills.value.trim() === '') {
                skills.classList.add('border-red-500');
                errorMessages.push('Skills are required.');
                isValid = false;
            } else { skills.classList.remove('border-red-500'); }

            const workExperienceItems = document.querySelectorAll('.work-experience-item');
            let hasWorkExperience = false;
            workExperienceItems.forEach(item => {
                const jobTitle = item.querySelector('input[name="jobTitle[]"]');
                const company = item.querySelector('input[name="company[]"]');
                if (jobTitle.value.trim() !== '' || company.value.trim() !== '') {
                    hasWorkExperience = true;
                }
            });

            if (!hasWorkExperience) {
                errorMessages.push('At least one Work Experience entry (Job Title or Company) is required.');
                isValid = false;
            }

            const educationItems = document.querySelectorAll('.education-item');
            let hasEducation = false;
            educationItems.forEach(item => {
                const degree = item.querySelector('input[name="degree[]"]');
                const school = item.querySelector('input[name="school[]"]');
                if (degree.value.trim() !== '' || school.value.trim() !== '') {
                    hasEducation = true;
                }
            });

            if (!hasEducation) {
                errorMessages.push('At least one Education entry (Degree or School) is required.');
                isValid = false;
            }

            if (!isValid) {
                showError('Please complete all required fields', errorMessages.join('<br>'));
            }

            return isValid;
        }

        form.addEventListener('submit', function(event) {
            event.preventDefault();
            if (!validateForm()) {
                return;
            }
            const formData = new FormData(form);
            const data = {};
            data.fullName = formData.get('fullName');
            data.email = formData.get('email');
            data.phone = formData.get('phone');
            data.address = formData.get('address');
            data.summary = formData.get('summary');
            data.skills = formData.get('skills').split(',').map(skill => skill.trim()).filter(Boolean);
            data.languages = formData.get('languages');
            
            const photoFile = photoUploadInput.files[0];
            const saveAndRedirect = (resumeData) => {
                resumeData.workExperience = [];
                const jobTitles = formData.getAll('jobTitle[]');
                const companies = formData.getAll('company[]');
                const workStartDates = formData.getAll('workStartDate[]');
                const workEndDates = formData.getAll('workEndDate[]');
                const responsibilities = formData.getAll('responsibilities[]');
                for (let i = 0; i < jobTitles.length; i++) {
                    if (jobTitles[i].trim() !== '') {
                        resumeData.workExperience.push({
                            jobTitle: jobTitles[i],
                            company: companies[i],
                            startDate: workStartDates[i],
                            endDate: workEndDates[i],
                            responsibilities: responsibilities[i]
                        });
                    }
                }
                resumeData.education = [];
                const degrees = formData.getAll('degree[]');
                const schools = formData.getAll('school[]');
                const eduStartDates = formData.getAll('eduStartDate[]');
                const eduEndDates = formData.getAll('eduEndDate[]');
                for (let i = 0; i < degrees.length; i++) {
                    if (degrees[i].trim() !== '') {
                        resumeData.education.push({
                            degree: degrees[i],
                            school: schools[i],
                            startDate: eduStartDates[i],
                            endDate: eduEndDates[i]
                        });
                    }
                }
                resumeData.links = [];
                const linkLabels = formData.getAll('linkLabel[]');
                const linkUrls = formData.getAll('linkUrl[]');
                for (let i = 0; i < linkLabels.length; i++) {
                    if (linkLabels[i].trim() !== '' || linkUrls[i].trim() !== '') {
                        resumeData.links.push({
                            label: linkLabels[i],
                            url: linkUrls[i]
                        });
                    }
                }
                localStorage.setItem('resumeData', JSON.stringify(resumeData));
                localStorage.setItem('step2Complete', 'true');
                successMessage.classList.remove('hidden');
                successMessage.classList.add('flex');
                setTimeout(() => {
                    successMessage.classList.add('hidden');
                    successMessage.classList.remove('flex');
                    window.location.href = 'steps.html';
                }, 1500);
            };

            if (photoFile) {
                const reader = new FileReader();
                reader.onloadend = function() {
                    data.photoData = reader.result;
                    saveAndRedirect(data);
                };
                reader.readAsDataURL(photoFile);
            } else {
                const existingData = JSON.parse(localStorage.getItem('resumeData'));
                data.photoData = existingData ? existingData.photoData : '';
                saveAndRedirect(data);
            }
        });

        form.addEventListener('input', updateProgressBar);
        
        loadFormData();
    }
});