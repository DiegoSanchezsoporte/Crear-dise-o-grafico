const Export = {
    exportImage: async function (format, scale) {
        const node = Utils.qs('#design-canvas');

        // Hide handles during export
        const handles = node.querySelectorAll('.handle');
        handles.forEach(h => h.style.display = 'none');

        // Remove selection border
        const selected = node.querySelector('.selected');
        if (selected) selected.style.outline = 'none';

        const pixelRatio = scale;

        try {
            let dataUrl;
            const options = {
                pixelRatio: pixelRatio,
                backgroundColor: '#ffffff'
            };

            if (format === 'png') {
                dataUrl = await htmlToImage.toPng(node, options);
            } else {
                dataUrl = await htmlToImage.toJpeg(node, options);
            }

            const link = document.createElement('a');
            link.download = `diseno-${Utils.generateId()}.${format}`;
            link.href = dataUrl;
            link.click();

        } catch (error) {
            console.error('Export failed', error);
            alert('Error al exportar imagen.');
        } finally {
            // Restore UI
            handles.forEach(h => h.style.display = 'block');
            if (selected) selected.style.outline = '2px solid var(--primary)';
        }
    },

    getThumbnail: async function () {
        const node = Utils.qs('#design-canvas');
        // Simple scale down
        return await htmlToImage.toJpeg(node, { quality: 0.5, pixelRatio: 0.2 });
    },

    exportJSON: function (project) {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(project));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", project.title + ".json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    }
};
