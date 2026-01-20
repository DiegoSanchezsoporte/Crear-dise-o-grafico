const Storage = {
    dbName: 'DesignAIStudioDB',
    dbVersion: 1,
    db: null,

    init: function () {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.dbVersion);

            request.onerror = (event) => reject('IndexedDB error: ' + event.target.errorCode);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains('projects')) {
                    db.createObjectStore('projects', { keyPath: 'id' });
                }
            };

            request.onsuccess = (event) => {
                this.db = event.target.result;
                resolve(this.db);
            };
        });
    },

    saveProject: function (project) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['projects'], 'readwrite');
            const store = transaction.objectStore('projects');
            const request = store.put(project);

            request.onsuccess = () => resolve(project);
            request.onerror = () => reject('Error saving project');
        });
    },

    getAllProjects: function () {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['projects'], 'readonly');
            const store = transaction.objectStore('projects');
            const request = store.getAll();

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject('Error getting projects');
        });
    },

    getProject: function (id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['projects'], 'readonly');
            const store = transaction.objectStore('projects');
            const request = store.get(id);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject('Error getting project');
        });
    },

    deleteProject: function (id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['projects'], 'readwrite');
            const store = transaction.objectStore('projects');
            const request = store.delete(id);

            request.onsuccess = () => resolve();
            request.onerror = () => reject('Error deleting project');
        });
    },

    // Session logic (localStorage)
    setSession: (userData) => {
        localStorage.setItem('studio_session', JSON.stringify(userData));
    },

    getSession: () => {
        return JSON.parse(localStorage.getItem('studio_session'));
    },

    clearSession: () => {
        localStorage.removeItem('studio_session');
    }
};
