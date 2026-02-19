// Code Viewer Module
const CodeViewer = {
    init() {
        this.setupCopyButton();
    },

    setupCopyButton() {
        const copyBtn = document.getElementById('copy-btn');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                this.copyToClipboard();
            });
        }
    },

    copyToClipboard() {
        const codeText = this.rawHtmlCode;
        
        if (!codeText) return;
        
        navigator.clipboard.writeText(codeText).then(() => {
            const copyBtn = document.getElementById('copy-btn');
            const originalText = copyBtn.textContent;
            
            // Visual feedback
            copyBtn.textContent = 'Copied!';
            copyBtn.classList.add('copied');
            
            // Reset after 2 seconds
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.classList.remove('copied');
            }, 2000);
        })
    },

    updateDisplay(typographyDisplay) {
        this.updateHtmlCode(typographyDisplay);
    },

    updateHtmlCode(typographyDisplay) {
        const letterSpans = typographyDisplay.querySelectorAll('span');
        
        // Collect all fonts used
        const fontsUsed = new Set();
        letterSpans.forEach(span => {
            if (span.style.fontFamily) {
                fontsUsed.add(span.style.fontFamily);
            }
        });
        
        // Generate Google Fonts link if needed
        let googleFontsLink = '';
        if (fontsUsed.size > 0) {
            const fontList = Array.from(fontsUsed)
                .filter(font => !['Arial', 'Helvetica', 'Verdana', 'Georgia', 'Times New Roman'].includes(font))
                .map(font => font.replace(/ /g, '+'))
                .join('|');
            
            if (fontList) {
                googleFontsLink = `    <link href="https://fonts.googleapis.com/css?family=${fontList}" rel="stylesheet">\n`;
            }
        }
        
        // Generate complete HTML with proper indentation
        const innerHtml = typographyDisplay.innerHTML;
        
        // Properly format the inner spans with indentation
        const formattedSpans = innerHtml
            .replace(/></g, '>\n        <')
            .split('\n')
            .map(line => line.trim() ? '        ' + line : line)
            .join('\n');
        
        const completeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TypoTwist Typography</title>
${googleFontsLink}    <style>
        body {
            font-family: sans-serif;
            background-color: #f4f4f9;
            color: #333;
            margin: 0;
            padding: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }

        .typography-display {
            padding: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-wrap: wrap;
            gap: 5px;
        }

        .typography-display span {
            transition: all 0.3s ease-in-out;
            display: inline-block;
        }
    </style>
</head>
<body>
    <div class="typography-display">
${formattedSpans}
    </div>
</body>
</html>`;

        // Store raw code for copying
        this.rawHtmlCode = completeHtml;
        
        // HTML escaping for display only - we want to show the code, not render it
        const htmlDisplay = completeHtml
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        
        document.getElementById('html-code-content').textContent = htmlDisplay;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    CodeViewer.init();
});
