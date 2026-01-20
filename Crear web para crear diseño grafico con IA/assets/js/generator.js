const Generator = {
    generate: async function (config) {
        console.log('Generating design with config:', config);

        // Mode A: Local Logic (Default)
        // In a real scenario, this could call an API if Modo B is enabled

        const elements = Templates.baseElements(config.type, config.niche, config.prompt);
        const size = Templates.sizes[config.type];

        const project = {
            id: Utils.generateId(),
            title: `Diseño ${config.niche} - ${new Date().toLocaleDateString()}`,
            type: config.type,
            niche: config.niche,
            width: size.w,
            height: size.h,
            layers: elements,
            createdAt: new Date().getTime(),
            thumbnail: '' // Will be generated on save
        };

        return project;
    }
};
