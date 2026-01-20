const Templates = {
    sizes: {
        post: { w: 1080, h: 1080 },
        flyer: { w: 1080, h: 1350 },
        story: { w: 1080, h: 1920 },
        business_card: { w: 1050, h: 600 },
        banner: { w: 1920, h: 1080 }
    },

    palettes: {
        barberia: { bg: '#000000', primary: '#DAA520', secondary: '#FFFFFF', text: '#FFFFFF' },
        restaurante: { bg: '#FFFFFF', primary: '#E44D26', secondary: '#F16529', text: '#333333' },
        gimnasio: { bg: '#1a1a1a', primary: '#ebfe00', secondary: '#ffffff', text: '#ffffff' },
        tech: { bg: '#0f172a', primary: '#38bdf8', secondary: '#94a3b8', text: '#f1f5f9' },
        beauty: { bg: '#fff5f5', primary: '#ff85a1', secondary: '#ffb3c1', text: '#4a4a4a' },
        inmobiliaria: { bg: '#f8fafc', primary: '#1e293b', secondary: '#64748b', text: '#0f172a' }
    },

    getNicheData: (niche) => {
        const data = {
            barberia: {
                title: 'ESTILO & CORTE',
                subtitle: 'LO MEJOR PARA TU LOOK',
                cta: 'RESERVA TU CITA',
                promo: '2x1 EN BARBA'
            },
            restaurante: {
                title: 'SABOR AUTÉNTICO',
                subtitle: 'COMIDA CASERA CADA DÍA',
                cta: 'PIDE AHORA',
                promo: 'DESCUENTO 20%'
            },
            gimnasio: {
                title: 'ENTRENA DURO',
                subtitle: 'SIN EXCUSAS, SOLO RESULTADOS',
                cta: 'ÚNETE HOY',
                promo: 'MATRICULA GRATIS'
            }
            // Add more as needed
        };
        return data[niche] || { title: 'TU NEGOCIO', subtitle: 'Calidad garantizada', cta: 'CONTÁCTANOS', promo: 'PROMO ESPECIAL' };
    },

    baseElements: (type, niche, prompt) => {
        const size = Templates.sizes[type] || Templates.sizes.post;
        const nicheInfo = Templates.getNicheData(niche);
        const palette = Templates.palettes[niche] || { bg: '#ffffff', primary: '#333333', text: '#333333' };

        // Simple Rule Engine
        const elements = [];

        // 1. Background
        elements.push({
            id: 'bg-rect',
            type: 'rect',
            x: 0, y: 0, w: size.w, h: size.h,
            fill: palette.bg,
            opacity: 1,
            zIndex: 0
        });

        // 2. Decorative Shape
        elements.push({
            id: 'decor-1',
            type: 'rect',
            x: -100, y: size.h - 200, w: size.w + 200, h: 400,
            fill: palette.primary,
            opacity: 0.2,
            radius: 0,
            zIndex: 1
        });

        // 3. Title
        elements.push({
            id: 'title-txt',
            type: 'text',
            text: nicheInfo.title,
            x: 50, y: 150, w: size.w - 100,
            fontSize: 120,
            fontWeight: '800',
            fill: palette.primary,
            fontFamily: 'Outfit',
            textAlign: 'left',
            zIndex: 10
        });

        // 4. Subtitle
        elements.push({
            id: 'subtitle-txt',
            type: 'text',
            text: nicheInfo.subtitle,
            x: 50, y: 280, w: size.w - 100,
            fontSize: 40,
            fontWeight: '400',
            fill: palette.text,
            fontFamily: 'Inter',
            textAlign: 'left',
            zIndex: 11
        });

        // 5. Promo Badge / Circle
        elements.push({
            id: 'promo-circle',
            type: 'circle',
            x: size.w - 250, y: 400, w: 200, h: 200,
            fill: palette.primary,
            opacity: 1,
            zIndex: 5
        });

        elements.push({
            id: 'promo-txt',
            type: 'text',
            text: nicheInfo.promo,
            x: size.w - 240, y: 470, w: 180,
            fontSize: 30,
            fontWeight: '700',
            fill: palette.bg === '#000000' ? '#000000' : '#ffffff',
            textAlign: 'center',
            zIndex: 15
        });

        // 6. CTA Button
        elements.push({
            id: 'cta-bg',
            type: 'rect',
            x: size.w / 2 - 150, y: size.h - 150, w: 300, h: 80,
            fill: palette.primary,
            radius: 40,
            zIndex: 20
        });

        elements.push({
            id: 'cta-txt',
            type: 'text',
            text: nicheInfo.cta,
            x: size.w / 2 - 140, y: size.h - 125, w: 280,
            fontSize: 25,
            fontWeight: '700',
            fill: palette.bg === '#000000' ? '#000000' : '#ffffff',
            textAlign: 'center',
            zIndex: 21
        });

        return elements;
    }
};
