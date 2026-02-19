document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const randomizeBtn = document.getElementById('randomize-btn');
    const downloadBtn = document.getElementById('download-btn');
    const typographyDisplay = document.getElementById('typography-display');
    const transparentBgCheckbox = document.getElementById('transparent-bg-checkbox');

    // Will probably change this
    const fonts = [
        'Arial', 'Helvetica', 'Verdana', 'Georgia', 'Times New Roman',
        'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins',
        'Playfair Display', 'Merriweather', 'Nunito', 'Raleway', 'Oswald',
        'Lobster', 'Pacifico', 'Shadows Into Light', 'Bangers', 'Creepster',
        'Kaushan Script', 'Press Start 2P', 'Sacramento', 'Special Elite', 'Uncial Antiqua'
    ];

    function loadGoogleFonts() {
        // Load the Google Fonts by creating a link element and appending it to the head
        const fontFamilies = fonts.slice(5).map(font => font.replace(/ /g, '+')).join('|');

        if (fontFamilies) 
        {
            const link = document.createElement('link');
            link.href = `https://fonts.googleapis.com/css?family=${fontFamilies}`;
            link.rel = 'stylesheet';
            document.head.appendChild(link);
        }
    }

    // Randomize the style of a single letter
    function randomizeLetterStyle(letterSpan) {
        const randomFont = fonts[Math.floor(Math.random() * fonts.length)]; // Random font from the list
        const randomColor = `#${Math.floor(Math.random()*16777215).toString(16)}`; // Random hex color
        const randomSize = `${Math.floor(Math.random() * 60) + 20}px`; // Random font size between 20px and 80px

        letterSpan.style.fontFamily = randomFont;
        letterSpan.style.color = randomColor;
        letterSpan.style.fontSize = randomSize;
        letterSpan.style.display = 'inline-block'; // Better control over spacing and layout
    }

    // Randomize the style of all letters
    function randomizeAllLetters() {
        const letterSpans = typographyDisplay.querySelectorAll('span');

        if (letterSpans.length > 0) 
        {
            letterSpans.forEach(span => randomizeLetterStyle(span));
        } 

        else 
        {
            // 
            typographyDisplay.innerHTML = '<span>E</span><span>n</span><span>t</span><span>e</span><span>r</span> <span>t</span><span>e</span><span>x</span><span>t</span><span>!</span>';
            const initialSpans = typographyDisplay.querySelectorAll('span');
            initialSpans.forEach(span => randomizeLetterStyle(span));
        }
    }

    // Update the typography display based on the input text, preserving spaces
    function updateText() {
        typographyDisplay.innerHTML = '';
        const text = textInput.value;
        if (text) 
            {
            for (const char of text) 
                {
                const span = document.createElement('span');
                span.textContent = char;

                // Ensure spaces are preserved
                if (char === ' ') 
                { 
                    span.style.whiteSpace = 'pre';
                }
                
                typographyDisplay.appendChild(span);
            }
            randomizeAllLetters();
        } 
        else 
        {
            typographyDisplay.innerHTML = '<p>Your text will appear here.</p>';
        }
    }


    // Event listeners
    textInput.addEventListener('input', updateText);

    randomizeBtn.addEventListener('click', randomizeAllLetters);




    // Download the typography display as an image
    downloadBtn.addEventListener('click', () => {

        const options = {};

        if (transparentBgCheckbox.checked) {
            options.backgroundColor = null;
        }

        else 
        {
            options.backgroundColor = '#FFFFFF';
        }

        // Use html2canvas to capture the typography display and trigger a download
        html2canvas(typographyDisplay, options).then(canvas => {
            const link = document.createElement('a');
            link.download = 'typography.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        });
    });

    // Randomize the main title, uses the same function as the main text xd
    function randomizeMainTitle() {
        const titleSpans = document.getElementById('main-title').querySelectorAll('span');
        titleSpans.forEach(span => randomizeLetterStyle(span));
    }

    // Store original updateText and randomizeAllLetters
    const originalUpdateText = updateText;
    const originalRandomizeAllLetters = randomizeAllLetters;

    // Override updateText to also update code display
    updateText = function() {
        originalUpdateText();
        CodeViewer.updateDisplay(typographyDisplay);
    };

    // Override randomizeAllLetters to also update code display
    randomizeAllLetters = function() {
        originalRandomizeAllLetters();
        CodeViewer.updateDisplay(typographyDisplay);
    };

    randomizeBtn.addEventListener('click', () => {
        randomizeAllLetters();
    });

    loadGoogleFonts();
    randomizeMainTitle();
    updateText(); // Initial call - this will also initialize code viewer
});
