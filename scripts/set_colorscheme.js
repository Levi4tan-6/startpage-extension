var colorschemeList = {
    "dracula-light": {
        '--color-foreground-1': '#504945',
        '--color-foreground-2': '#504945',
        '--color-background-1': '#D4C4D2',
        '--color-background-2': '#f9e2af',
        '--color-background-3': '#D1BFAE',
        '--color-accent-1': '#855D4F',
        '--color-accent-2': '#F0A8D0',
        '--color-shadow-1': '#665C54',
        '--color-shadow-2': '#85AEBB',
        '--icon-settings-open-1': 'url("../images/dracula-settings-open-3.svg")',
        '--icon-settings-open-2': 'url("../images/dracula-settings-open-2.svg")',
        '--icon-settings-close-1': 'url("../images/dracula-settings-close-3.svg")',
        '--icon-settings-close-2': 'url("../images/dracula-settings-close-2.svg")',
    },
};

function changeColorScheme() {
    var root = document.documentElement;
    var colorscheme = document.getElementById("colorscheme-selector");
    var selectedScheme = colorschemeList[colorscheme.value];

    for (var property in selectedScheme) {
        root.style.setProperty(property, selectedScheme[property]);
    }

    localStorage.setItem("selectedColorscheme", colorscheme.value);
}

function loadSavedColorscheme() {
    var savedColorscheme = localStorage.getItem("selectedColorscheme");
    var colorscheme = document.getElementById("colorscheme-selector");

    if (savedColorscheme) {
        colorscheme.value = savedColorscheme;
    } else {
        colorscheme.value = "dracula-light";
    }

    changeColorScheme();
}

loadSavedColorscheme();
