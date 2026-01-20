const App = {
    currentScreen: 'login',

    init: async function () {
        console.log('App initializing...');
        await Storage.init();
        await this.seedDemoData();
        Editor.init();
        this.setupEventListeners();
        this.checkSession();
        this.renderProjects();
    },

    setupEventListeners: function () {
        // Login
        Utils.listen('#login-form', 'submit', (e) => {
            e.preventDefault();
            const user = Utils.qs('#username').value;
            const pass = Utils.qs('#password').value;

            if (user === 'admin' && pass === '1234567') {
                Storage.setSession({ user: 'admin', loggedIn: true });
                this.navigate('dashboard');
            } else {
                Utils.qs('#login-error').innerText = 'Credenciales incorrectas.';
            }
        });

        // Logout
        Utils.listen('#logout-btn', 'click', () => {
            Storage.clearSession();
            this.navigate('login');
        });

        // Modals
        Utils.listen('#new-design-btn', 'click', () => Utils.show('#new-design-modal'));
        Utils.listen('.close-modal', 'click', () => Utils.hide('#new-design-modal'));

        // Generator
        Utils.listen('#generator-form', 'submit', async (e) => {
            e.preventDefault();
            const config = {
                type: Utils.qs('#design-type').value,
                niche: Utils.qs('#business-niche').value,
                prompt: Utils.qs('#design-prompt').value,
                style: Utils.qs('#visual-style').value
            };

            const project = await Generator.generate(config);
            Utils.hide('#new-design-modal');
            this.openEditor(project);
        });

        // Editor Actions
        Utils.listen('#back-to-dash', 'click', () => {
            if (confirm('¿Deseas volver sin guardar?')) {
                this.navigate('dashboard');
            }
        });

        Utils.listen('#save-project', 'click', async () => {
            Editor.project.title = Utils.qs('#project-title').value;
            Editor.project.thumbnail = await Export.getThumbnail();
            await Storage.saveProject(Editor.project);
            alert('¡Diseño guardado correctamente!');
            this.renderProjects();
            this.navigate('dashboard');
        });

        // Exports
        Utils.listen('#download-png-2x', 'click', () => Export.exportImage('png', 2));
        Utils.listen('#download-png-4x', 'click', () => Export.exportImage('png', 4));
        Utils.listen('#download-jpg-2x', 'click', () => Export.exportImage('jpg', 2));
        Utils.listen('#export-json', 'click', () => Export.exportJSON(Editor.project));

        // Uploads
        Utils.listen('#file-input', 'change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const newImg = {
                        id: Utils.generateId(),
                        type: 'image',
                        src: event.target.result,
                        x: 100, y: 100, w: 300, h: 300,
                        zIndex: Editor.project.layers.length + 1
                    };
                    Editor.project.layers.push(newImg);
                    Editor.selectElement(newImg.id);
                };
                reader.readAsDataURL(file);
            }
        });
    },

    checkSession: function () {
        const session = Storage.getSession();
        if (session && session.loggedIn) {
            this.navigate('dashboard');
        } else {
            this.navigate('login');
        }
    },

    navigate: function (screen) {
        this.currentScreen = screen;
        Utils.qsa('.screen').forEach(s => s.classList.remove('active'));
        Utils.show(`#${screen}-screen`);
        Utils.qs(`#${screen}-screen`).classList.add('active');

        if (screen === 'dashboard') {
            this.renderProjects();
        }
    },

    renderProjects: async function () {
        const projects = await Storage.getAllProjects();
        const grid = Utils.qs('#projects-grid');

        if (projects.length === 0) {
            grid.innerHTML = '<div class="empty-state">No hay diseños. Crea uno nuevo.</div>';
            return;
        }

        grid.innerHTML = '';
        projects.sort((a, b) => b.createdAt - a.createdAt).forEach(p => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.innerHTML = `
                <div class="project-thumb">
                    <img src="${p.thumbnail || 'https://via.placeholder.com/280x180?text=No+Preview'}" />
                </div>
                <div class="project-info">
                    <h4>${p.title}</h4>
                    <p>${p.type.toUpperCase()} - ${p.niche}</p>
                    <div style="margin-top: 10px; display: flex; gap: 5px;">
                        <button class="btn-outline-sm btn-edit" data-id="${p.id}">Editar</button>
                        <button class="btn-outline-sm btn-delete" data-id="${p.id}" style="border-color: #ef4444; color: #ef4444;">Eliminar</button>
                    </div>
                </div>
            `;

            card.querySelector('.btn-edit').onclick = (e) => { e.stopPropagation(); this.openEditor(p); };
            card.querySelector('.btn-delete').onclick = async (e) => {
                e.stopPropagation();
                if (confirm('¿Eliminar este diseño?')) {
                    await Storage.deleteProject(p.id);
                    this.renderProjects();
                }
            };
            card.onclick = () => this.openEditor(p);

            grid.appendChild(card);
        });
    },

    openEditor: function (project) {
        this.navigate('editor');
        Editor.loadProject(project);
    },

    seedDemoData: async function () {
        const projects = await Storage.getAllProjects();
        if (projects.length > 0) return;

        console.log('Seeding demo data...');
        const niches = ['barberia', 'restaurante', 'gimnasio', 'inmobiliaria', 'salud', 'educacion', 'eventos', 'retail', 'tech', 'beauty'];

        for (const niche of niches) {
            const config = {
                type: 'post',
                niche: niche,
                prompt: `Diseño demo para ${niche}`,
                style: 'modern'
            };
            const project = await Generator.generate(config);
            project.title = `Demo: ${niche.charAt(0).toUpperCase() + niche.slice(1)}`;
            await Storage.saveProject(project);
        }
    }
};

// Start App
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
