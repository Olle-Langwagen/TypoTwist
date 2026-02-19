// Export Module for PNG and SVG downloads
const ExportManager = {
    /**
     * Download typography display as PNG
     * @param {HTMLElement} typographyDisplay - The element to export
     * @param {boolean} transparentBg - Whether to use transparent background
     */
    downloadAsPNG(typographyDisplay, transparentBg) {
        const options = {};

        if (transparentBg) {
            options.backgroundColor = null;
        } else {
            options.backgroundColor = '#FFFFFF';
        }

        // Use html2canvas to capture the typography display and trigger a download
        html2canvas(typographyDisplay, options).then(canvas => {
            const link = document.createElement('a');
            link.download = 'typography.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        });
    },

    /**
     * Download typography display as SVG
     * @param {HTMLElement} typographyDisplay - The element to export
     * @param {boolean} transparentBg - Whether to use transparent background
     */
    downloadAsSVG(typographyDisplay, transparentBg) {
        const letterSpans = typographyDisplay.querySelectorAll('span');
        
        if (letterSpans.length === 0) {
            alert('Please enter some text first!');
            return;
        }

        
        // Create SVG element
        // Size is hardcoded; TODO: Dynamically calculate size based on content
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        svg.setAttribute('viewBox', '0 0 800 200');
        svg.setAttribute('width', '800');
        svg.setAttribute('height', '200');
        
        // Add background
        const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        if (!transparentBg) { // Only add background if not transparent
            bg.setAttribute('width', '800');
            bg.setAttribute('height', '200');
            bg.setAttribute('fill', '#FFFFFF');
            svg.appendChild(bg);
        }

        // Add text elements for each span
        let xOffset = 40;
        letterSpans.forEach(span => {
            const char = span.textContent;
            const fontSize = window.getComputedStyle(span).fontSize || '24px';
            const fontFamily = window.getComputedStyle(span).fontFamily || 'sans-serif';
            const color = window.getComputedStyle(span).color || '#000000';
            
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', xOffset);
            text.setAttribute('y', '120');
            text.setAttribute('font-size', fontSize);
            text.setAttribute('font-family', fontFamily);
            text.setAttribute('fill', color);
            text.setAttribute('dominant-baseline', 'middle');
            text.textContent = char;
            
            svg.appendChild(text);
            
            // Calculate width for next character
            xOffset += parseInt(fontSize) * 0.6;
        });

        // Download SVG
        const svgString = new XMLSerializer().serializeToString(svg);
        const blob = new Blob([svgString], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = 'typography.svg';
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
    }
};
