const Editor = {
    canvas: null,
    project: null,
    selectedId: null,
    zoom: 1,
    isDragging: false,
    dragTarget: null,
    dragOffset: { x: 0, y: 0 },
    isResizing: false,
    resizeHandle: null,

    init: function () {
        this.canvas = Utils.qs('#design-canvas');
        this.setupEventListeners();
    },

    loadProject: function (project) {
        this.project = project;
        this.render();
        Utils.qs('#project-title').value = project.title;
        this.updateZoom(0.5); // Initial zoom to fit
    },

    render: function () {
        this.canvas.style.width = this.project.width + 'px';
        this.canvas.style.height = this.project.height + 'px';
        this.canvas.innerHTML = '';

        // Sort layers by zIndex
        const sortedLayers = [...this.project.layers].sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0));

        sortedLayers.forEach(layer => {
            const el = this.createElementDOM(layer);
            this.canvas.appendChild(el);
        });

        this.updateLayersUI();
    },

    createElementDOM: function (layer) {
        const div = document.createElement('div');
        div.className = 'canvas-element';
        div.id = 'el-' + layer.id;
        div.style.left = layer.x + 'px';
        div.style.top = layer.y + 'px';
        div.style.width = (layer.w || 100) + 'px';
        div.style.height = (layer.h || 100) + 'px';
        div.style.zIndex = layer.zIndex || 0;
        div.style.opacity = layer.opacity || 1;

        if (layer.type === 'text') {
            div.innerText = layer.text;
            div.style.color = layer.fill;
            div.style.fontSize = layer.fontSize + 'px';
            div.style.fontWeight = layer.fontWeight;
            div.style.fontFamily = layer.fontFamily;
            div.style.textAlign = layer.textAlign || 'left';
            div.style.whiteSpace = 'pre-wrap';
        } else if (layer.type === 'rect') {
            div.style.backgroundColor = layer.fill;
            div.style.borderRadius = (layer.radius || 0) + 'px';
        } else if (layer.type === 'circle') {
            div.style.backgroundColor = layer.fill;
            div.style.borderRadius = '50%';
        } else if (layer.type === 'image') {
            const img = document.createElement('img');
            img.src = layer.src;
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'contain';
            div.appendChild(img);
        }

        if (this.selectedId === layer.id) {
            div.classList.add('selected');
            this.addHandles(div);
        }

        div.addEventListener('mousedown', (e) => this.onElementMouseDown(e, layer));
        return div;
    },

    addHandles: function (div) {
        ['nw', 'ne', 'sw', 'se'].forEach(pos => {
            const h = document.createElement('div');
            h.className = `handle ${pos}`;
            h.addEventListener('mousedown', (e) => {
                e.stopPropagation();
                this.isResizing = true;
                this.resizeHandle = pos;
                this.dragOffset = { x: e.clientX, y: e.clientY };
            });
            div.appendChild(h);
        });
    },

    updateLayersUI: function () {
        const list = Utils.qs('#layers-list');
        list.innerHTML = '';
        [...this.project.layers].reverse().forEach(layer => {
            const item = document.createElement('div');
            item.className = `layer-item ${this.selectedId === layer.id ? 'active' : ''}`;
            item.innerHTML = `<span>${layer.type} - ${layer.id.substr(0, 4)}</span>`;
            item.onclick = () => this.selectElement(layer.id);
            list.appendChild(item);
        });
    },

    selectElement: function (id) {
        this.selectedId = id;
        this.render();
        this.showProperties(id);
    },

    showProperties: function (id) {
        const layer = this.project.layers.find(l => l.id === id);
        if (!layer) {
            Utils.hide('#properties-panel');
            Utils.show('#no-selection-msg');
            return;
        }

        Utils.hide('#no-selection-msg');
        Utils.show('#properties-panel');

        // Toggle visibility based on type
        if (layer.type === 'text') {
            Utils.qsa('.text-only').forEach(el => Utils.show(el));
            Utils.qsa('.shape-only').forEach(el => Utils.hide(el));
            Utils.qs('#prop-text-content').value = layer.text;
            Utils.qs('#prop-font-size').value = layer.fontSize;
            Utils.qs('#prop-font').value = layer.fontFamily;
            Utils.qs('#prop-font-weight').value = layer.fontWeight;
        } else {
            Utils.qsa('.text-only').forEach(el => Utils.hide(el));
            Utils.qsa('.shape-only').forEach(el => Utils.show(el));
            if (layer.type === 'rect') Utils.qs('#prop-radius').value = layer.radius || 0;
        }

        Utils.qs('#prop-color').value = layer.fill;
        Utils.qs('#prop-opacity').value = layer.opacity || 1;
        Utils.qs('#prop-x').value = Math.round(layer.x);
        Utils.qs('#prop-y').value = Math.round(layer.y);
        Utils.qs('#prop-w').value = Math.round(layer.w);
        Utils.qs('#prop-h').value = Math.round(layer.h);
    },

    onElementMouseDown: function (e, layer) {
        e.stopPropagation();
        this.selectElement(layer.id);
        this.isDragging = true;
        this.dragTarget = layer;
        this.dragOffset = {
            x: e.clientX / this.zoom - layer.x,
            y: e.clientY / this.zoom - layer.y
        };
    },

    setupEventListeners: function () {
        window.addEventListener('mousemove', (e) => {
            if (this.isDragging && this.dragTarget) {
                this.dragTarget.x = e.clientX / this.zoom - this.dragOffset.x;
                this.dragTarget.y = e.clientY / this.zoom - this.dragOffset.y;
                this.renderSelectionOnly();
            } else if (this.isResizing) {
                this.handleResize(e);
            }
        });

        window.addEventListener('mouseup', () => {
            if (this.isDragging || this.isResizing) {
                this.isDragging = false;
                this.isResizing = false;
                this.render(); // Final stable render
            }
        });

        // Property changes
        Utils.listen('#prop-text-content', 'input', (e) => this.updateSelectedLayer('text', e.target.value));
        Utils.listen('#prop-color', 'input', (e) => this.updateSelectedLayer('fill', e.target.value));
        Utils.listen('#prop-opacity', 'input', (e) => this.updateSelectedLayer('opacity', parseFloat(e.target.value)));
        Utils.listen('#prop-font-size', 'input', (e) => this.updateSelectedLayer('fontSize', parseInt(e.target.value)));
        Utils.listen('#prop-radius', 'input', (e) => this.updateSelectedLayer('radius', parseInt(e.target.value)));

        // Manual pos/size
        Utils.listen('#prop-x', 'input', (e) => this.updateSelectedLayer('x', parseInt(e.target.value)));
        Utils.listen('#prop-y', 'input', (e) => this.updateSelectedLayer('y', parseInt(e.target.value)));
        Utils.listen('#prop-w', 'input', (e) => this.updateSelectedLayer('w', parseInt(e.target.value)));
        Utils.listen('#prop-h', 'input', (e) => this.updateSelectedLayer('h', parseInt(e.target.value)));

        // Zoom
        Utils.listen('#zoom-in', 'click', () => this.updateZoom(this.zoom + 0.1));
        Utils.listen('#zoom-out', 'click', () => this.updateZoom(this.zoom - 0.1));

        // Sidebar Tabs
        Utils.qsa('.tab-btn').forEach(btn => {
            btn.onclick = () => {
                Utils.qsa('.tab-btn').forEach(b => b.classList.remove('active'));
                Utils.qsa('.tab-content').forEach(c => Utils.hide(c));
                btn.classList.add('active');
                Utils.show(`#sidebar-${btn.dataset.tab}`);
            };
        });

        // Add Elements
        Utils.qsa('.add-el').forEach(btn => {
            btn.onclick = () => this.addNewElement(btn.dataset.type);
        });

        // Actions
        Utils.listen('#prop-delete', 'click', () => this.deleteElement());
        Utils.listen('#prop-duplicate', 'click', () => this.duplicateElement());
        Utils.listen('#prop-to-front', 'click', () => this.changeZIndex(10));
        Utils.listen('#prop-to-back', 'click', () => this.changeZIndex(-10));
    },

    handleResize: function (e) {
        const layer = this.project.layers.find(l => l.id === this.selectedId);
        if (!layer) return;

        const mouseX = e.clientX / this.zoom;
        const mouseY = e.clientY / this.zoom;

        if (this.resizeHandle === 'se') {
            layer.w = Math.max(10, mouseX - layer.x);
            layer.h = Math.max(10, mouseY - layer.y);
        } else if (this.resizeHandle === 'sw') {
            const newW = layer.x + layer.w - mouseX;
            if (newW > 10) {
                layer.x = mouseX;
                layer.w = newW;
            }
            layer.h = Math.max(10, mouseY - layer.y);
        }
        // ... other handles could be added similarly
        this.renderSelectionOnly();
    },

    renderSelectionOnly: function () {
        const div = Utils.qs('#el-' + this.selectedId);
        if (!div) return;
        const layer = this.project.layers.find(l => l.id === this.selectedId);
        div.style.left = layer.x + 'px';
        div.style.top = layer.y + 'px';
        div.style.width = layer.w + 'px';
        div.style.height = layer.h + 'px';
        this.showProperties(this.selectedId);
    },

    updateSelectedLayer: function (prop, val) {
        const layer = this.project.layers.find(l => l.id === this.selectedId);
        if (!layer) return;
        layer[prop] = val;
        this.render();
    },

    updateZoom: function (val) {
        this.zoom = Math.max(0.1, Math.min(3, val));
        this.canvas.style.transform = `scale(${this.zoom})`;
        Utils.qs('#zoom-level').innerText = Math.round(this.zoom * 100) + '%';
    },

    addNewElement: function (type) {
        const newEl = {
            id: Utils.generateId(),
            type: type,
            x: 100, y: 100, w: 200, h: 200,
            fill: '#6366f1',
            opacity: 1,
            zIndex: this.project.layers.length + 1
        };

        if (type === 'text') {
            newEl.text = 'Nuevo Texto';
            newEl.fontSize = 50;
            newEl.fontWeight = '600';
            newEl.fontFamily = 'Inter';
            newEl.h = 60;
        }

        this.project.layers.push(newEl);
        this.selectElement(newEl.id);
    },

    deleteElement: function () {
        this.project.layers = this.project.layers.filter(l => l.id !== this.selectedId);
        this.selectedId = null;
        this.render();
        this.showProperties(null);
    },

    duplicateElement: function () {
        const layer = this.project.layers.find(l => l.id === this.selectedId);
        if (!layer) return;
        const newLayer = JSON.parse(JSON.stringify(layer));
        newLayer.id = Utils.generateId();
        newLayer.x += 20;
        newLayer.y += 20;
        newLayer.zIndex = this.project.layers.length + 1;
        this.project.layers.push(newLayer);
        this.selectElement(newLayer.id);
    },

    changeZIndex: function (delta) {
        const layer = this.project.layers.find(l => l.id === this.selectedId);
        if (!layer) return;
        layer.zIndex = (layer.zIndex || 0) + delta;
        this.render();
    }
};
