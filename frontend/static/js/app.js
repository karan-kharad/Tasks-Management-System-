document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const userInfo = document.getElementById('user-info');
    const usernameDisplay = document.getElementById('username-display');
    const logoutBtn = document.getElementById('logout-btn');

    // Task Forms
    const taskForm = document.getElementById('task-form');
    const taskList = document.getElementById('task-list');
    const taskIdInput = document.getElementById('task-id');
    const titleInput = document.getElementById('task-title');
    const descInput = document.getElementById('task-desc');
    const statusInput = document.getElementById('task-status');
    const submitBtn = document.getElementById('submit-btn');
    const cancelBtn = document.getElementById('cancel-btn');

    const API_BASE = '/api';

    // --- Auth Logic ---

    // Dropdown Logic
    const userMenuButton = document.getElementById('user-menu-button');
    const userMenuDropdown = document.getElementById('user-menu-dropdown');

    if (userMenuButton && userMenuDropdown) {
        userMenuButton.addEventListener('click', () => {
            const isHidden = userMenuDropdown.classList.contains('hidden');
            if (isHidden) {
                userMenuDropdown.classList.remove('hidden');
                // Small timeout to allow transition
                setTimeout(() => {
                    userMenuDropdown.classList.remove('opacity-0', 'scale-95');
                    userMenuDropdown.classList.add('opacity-100', 'scale-100');
                }, 10);
                userMenuButton.setAttribute('aria-expanded', 'true');
            } else {
                closeDropdown();
            }
        });

        // Close on clicking outside
        document.addEventListener('click', (e) => {
            if (!userMenuButton.contains(e.target) && !userMenuDropdown.contains(e.target)) {
                closeDropdown();
            }
        });

        function closeDropdown() {
            userMenuDropdown.classList.remove('opacity-100', 'scale-100');
            userMenuDropdown.classList.add('opacity-0', 'scale-95');

            // Wait for transition to finish before hiding
            setTimeout(() => {
                if (userMenuDropdown.classList.contains('opacity-0')) { // Check if still closing
                    userMenuDropdown.classList.add('hidden');
                }
            }, 100); // Transition duration
            userMenuButton.setAttribute('aria-expanded', 'false');
        }
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            await fetch(`${API_BASE}/logout/`, {
                method: 'POST',
                headers: { 'X-CSRFToken': getCookie('csrftoken') }
            });
            window.location.href = '/login/';
        });
    }

    // Check Auth on Load
    // Note: Since we use Django LoginRequiredMixin, we are likely logged in if we see index.html.
    // But we still fetch tasks to confirm API access.
    async function checkAuth() {
        try {
            const res = await fetch(`${API_BASE}/tasks/`);
            if (res.ok) {
                // Logged in: Fetch tasks
                renderTasks(await res.json());
            } else if (res.status === 403 || res.status === 401) {
                window.location.href = '/login/';
            }
        } catch (e) {
            console.error(e);
        }
    }

    // --- Task Logic ---

    async function fetchTasks() {
        try {
            const response = await fetch(`${API_BASE}/tasks/`);
            if (response.ok) {
                const tasks = await response.json();
                renderTasks(tasks);
            } else if (response.status === 403) {
                window.location.href = '/login/';
            }
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    }

    // Handle form submit
    if (taskForm) {
        taskForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const taskData = {
                title: titleInput.value,
                description: descInput.value,
                status: statusInput.value
            };

            const id = taskIdInput.value;
            const method = id ? 'PUT' : 'POST';
            const url = id ? `${API_BASE}/tasks/${id}/` : `${API_BASE}/tasks/`;

            try {
                const response = await fetch(url, {
                    method: method,
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCookie('csrftoken')
                    },
                    body: JSON.stringify(taskData)
                });

                if (response.ok) {
                    resetForm();
                    fetchTasks();
                } else {
                    alert('Failed to save task.');
                }
            } catch (error) {
                console.error('Error:', error);
            }
        });
    }

    // Handle Cancel
    if (cancelBtn) {
        cancelBtn.addEventListener('click', resetForm);
    }


    function renderTasks(tasks) {
        taskList.innerHTML = '';
        if (tasks.length === 0) {
            taskList.innerHTML = `
                <li class="text-center py-10 bg-white rounded-xl border-2 border-dashed border-gray-200">
                    <p class="text-gray-500">No tasks found. Create one above!</p>
                </li>
            `;
            return;
        }

        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = 'bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center hover:border-indigo-300 transition-colors';

            // Status colors
            let statusClass = 'bg-gray-100 text-gray-800';
            if (task.status === 'Pending') statusClass = 'bg-orange-50 text-orange-700 ring-1 ring-orange-200';
            if (task.status === 'In Progress') statusClass = 'bg-blue-50 text-blue-700 ring-1 ring-blue-200';
            if (task.status === 'Completed') statusClass = 'bg-green-50 text-green-700 ring-1 ring-green-200';

            li.innerHTML = `
                <div class="flex-1">
                    <div class="flex items-center gap-3 mb-1">
                        <h3 class="font-bold text-gray-900 text-lg">${task.title}</h3>
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusClass}">
                            ${task.status}
                        </span>
                    </div>
                    <p class="text-gray-600 text-sm leading-relaxed">${task.description || ''}</p>
                    <div class="text-xs text-gray-400 mt-2">
                        Created: ${new Date(task.created_at).toLocaleDateString()}
                    </div>
                </div>
                <div class="flex gap-2 self-end sm:self-center">
                    <button class="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors" 
                        onclick="editTask(${task.id})">Edit</button>
                    <button class="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg border border-red-100 transition-colors" 
                        onclick="deleteTask(${task.id})">Delete</button>
                </div>
            `;
            taskList.appendChild(li);
        });
    }

    window.editTask = async (id) => {
        try {
            const response = await fetch(`${API_BASE}/tasks/${id}/`);
            const task = await response.json();

            taskIdInput.value = task.id;
            titleInput.value = task.title;
            descInput.value = task.description;
            statusInput.value = task.status;

            submitBtn.textContent = 'Update Task';
            cancelBtn.style.display = 'inline-block';

            // Scroll to form
            taskForm.scrollIntoView({ behavior: 'smooth' });
        } catch (error) {
            console.error('Error fetching task details:', error);
        }
    };

    window.deleteTask = async (id) => {
        if (!confirm('Are you sure you want to delete this task?')) return;

        try {
            await fetch(`${API_BASE}/tasks/${id}/`, {
                method: 'DELETE',
                headers: { 'X-CSRFToken': getCookie('csrftoken') }
            });
            fetchTasks();
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    function resetForm() {
        taskIdInput.value = '';
        titleInput.value = '';
        descInput.value = '';
        statusInput.value = 'Pending';
        submitBtn.textContent = 'Add Task';
        cancelBtn.style.display = 'none';
        delete window.editTask.currentId;
    }

    // Helper for CSRF
    function getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }

    // Init
    checkAuth();
});
