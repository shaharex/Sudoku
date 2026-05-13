<!-- Design System -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Sudoku Editorial | Intellectual Rigor</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries">
    // Grid highlighting logic
    const cells = document.querySelectorAll('.sudoku-cell');
    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const row = cell.getAttribute('data-row');
            const col = cell.getAttribute('data-col');
            
            // Remove previous highlights
            cells.forEach(c => {
                c.classList.remove('highlight-lane', 'cell-selected');
                const existingSelectionOverlay = c.querySelector('.selection-overlay');
                if (existingSelectionOverlay) existingSelectionOverlay.remove();
            });

            // Highlight row and column
            cells.forEach(c => {
                if (c.getAttribute('data-row') === row || c.getAttribute('data-col') === col) {
                    c.classList.add('highlight-lane');
                }
            });

            // Mark selected
            cell.classList.add('cell-selected');
            const selectionOverlay = document.createElement('div');
            selectionOverlay.className = 'selection-overlay absolute inset-0 border-2 border-secondary';
            cell.appendChild(selectionOverlay);
        });
    });

    // Refined S-shape mapping (row * 9 + col)
    const refinedS = [
        3,4,5,6, 12,21,30, 39,40,41, 50,59, 68, 77,76,75,74, 65, 56, 47, 38, 37, 31, 22, 13
    ];
    
    cells.forEach((cell, index) => {
        const row = parseInt(cell.getAttribute('data-row'));
        const col = parseInt(cell.getAttribute('data-col'));
        
        // Animation logic: start from corners and sides, flow toward center
        // Distance from edges (max distance is 4 for a 9x9 grid center at index 4,4)
        const distFromEdge = Math.min(row, 8 - row, col, 8 - col);
        // We want edges to start first (delay 0) and center last. 
        // Max possible distance from edge is 4. 
        const delay = (4 - distFromEdge) * 0.15;

        if (refinedS.includes(index)) {
            cell.classList.add('s-part');
            cell.style.transitionDelay = `${delay}s`;
        } else {
            cell.style.transitionDelay = `${delay}s`;
        }
    });
</script>
<link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:wght@400;700&amp;family=Hanken+Grotesk:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style>
        body {
            background-color: #faf9f6;
            position: relative;
        }
        body::before {
            content: "";
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 9999;
            opacity: 0.08;
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }
        .sudoku-grid {
            display: grid;
            grid-template-columns: repeat(9, 1fr);
            border: 2px solid #000000;
        }
        .sudoku-cell {
            aspect-ratio: 1 / 1;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 0.5px solid #dbdad7;
            position: relative;
            cursor: pointer;
            /* Highlighting is now instantaneous; animation only applies to transform/radius for solving */
            transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), border-radius 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s ease;
        }
        
        /* Grid Highlighting - Static and Instant */
        .highlight-lane {
            background-color: rgba(252, 145, 116, 0.08) !important;
        }
        .cell-selected {
            background-color: rgba(252, 145, 116, 0.15) !important;
        }

        .subgrid-border-right { border-right: 2px solid #000000; }
        .subgrid-border-bottom { border-bottom: 2px solid #000000; }
        
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }

        /* Completion Animation Styles triggered by .solved class */
        .solved .sudoku-cell {
            border-color: transparent !important;
            color: transparent !important;
        }
        .solved .sudoku-cell.s-part {
            background-color: #000000 !important;
            border-radius: 12px;
            transform: scale(0.95);
            color: transparent !important;
        }
        .solved .sudoku-cell:not(.s-part) {
            background-color: transparent !important;
            opacity: 0;
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-tertiary-fixed": "#271900",
                      "primary-fixed": "#e5e2e1",
                      "secondary-container": "#fc9174",
                      "tertiary-container": "#271900",
                      "on-primary": "#ffffff",
                      "outline": "#747878",
                      "on-background": "#1a1c1a",
                      "on-primary-fixed": "#1c1b1b",
                      "on-primary-fixed-variant": "#474746",
                      "surface-container": "#efeeeb",
                      "inverse-primary": "#c8c6c5",
                      "error-container": "#ffdad6",
                      "inverse-on-surface": "#f2f1ee",
                      "on-secondary-fixed-variant": "#7c2e19",
                      "secondary": "#9a442d",
                      "on-primary-container": "#858383",
                      "surface-container-high": "#e9e8e5",
                      "tertiary-fixed-dim": "#e6c185",
                      "on-secondary": "#ffffff",
                      "primary-container": "#1c1b1b",
                      "on-error": "#ffffff",
                      "tertiary-fixed": "#ffdeab",
                      "primary-fixed-dim": "#c8c6c5",
                      "on-surface-variant": "#444748",
                      "primary": "#000000",
                      "surface-container-low": "#f4f3f1",
                      "surface-dim": "#dbdad7",
                      "error": "#ba1a1a",
                      "on-tertiary-fixed-variant": "#5c4212",
                      "surface-container-lowest": "#ffffff",
                      "on-error-container": "#93000a",
                      "on-tertiary": "#ffffff",
                      "tertiary": "#000000",
                      "surface-container-highest": "#e3e2e0",
                      "surface": "#faf9f6",
                      "surface-variant": "#e3e2e0",
                      "surface-bright": "#faf9f6",
                      "secondary-fixed": "#ffdbd2",
                      "background": "#faf9f6",
                      "inverse-surface": "#2f312f",
                      "on-secondary-fixed": "#3c0800",
                      "on-surface": "#1a1c1a",
                      "on-secondary-container": "#742814",
                      "outline-variant": "#c4c7c7",
                      "on-tertiary-container": "#9f7f49",
                      "surface-tint": "#5f5e5e",
                      "secondary-fixed-dim": "#ffb4a1"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "unit": "8px",
                      "section-margin": "64px",
                      "grid-gap": "1px",
                      "block-padding": "24px",
                      "container-max": "1200px"
              },
              "fontFamily": {
                      "headline-lg": ["Libre Caslon Text"],
                      "ui-label": ["Hanken Grotesk"],
                      "grid-number": ["Hanken Grotesk"],
                      "headline-lg-mobile": ["Libre Caslon Text"],
                      "display-title": ["Libre Caslon Text"],
                      "body-md": ["Hanken Grotesk"]
              },
              "fontSize": {
                      "headline-lg": ["32px", {"lineHeight": "1.2", "fontWeight": "600"}],
                      "ui-label": ["14px", {"lineHeight": "1.4", "letterSpacing": "0.05em", "fontWeight": "600"}],
                      "grid-number": ["24px", {"lineHeight": "1", "fontWeight": "500"}],
                      "headline-lg-mobile": ["24px", {"lineHeight": "1.2", "fontWeight": "600"}],
                      "display-title": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                      "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}]
              }
            },
          },
        }
    </script>
</head>
<body class="font-body-md text-on-surface">
<header class="bg-background dark:bg-background border-b border-outline-variant full-width top-0 z-50">
<nav class="flex justify-between items-center px-10 py-6 max-w-[1400px] mx-auto">
<div class="font-display-title text-display-title text-primary dark:text-primary-fixed">
                Sudoku Editorial
            </div>
<div class="hidden md:flex items-center gap-8">
<a class="text-on-surface-variant dark:text-on-primary-container font-ui-label hover:text-secondary transition-colors duration-200" href="#">How to Play</a>
<a class="text-on-surface-variant dark:text-on-primary-container font-ui-label hover:text-secondary transition-colors duration-200" href="#">Archive</a>
<a class="text-on-surface-variant dark:text-on-primary-container font-ui-label hover:text-secondary transition-colors duration-200" href="#">Leaderboard</a>
</div>
<div class="flex items-center gap-6">
<div class="flex items-center gap-4 text-on-surface-variant">
<button class="material-symbols-outlined hover:text-secondary transition-transform active:scale-95">settings</button>
<button class="material-symbols-outlined hover:text-secondary transition-transform active:scale-95">dark_mode</button>
</div>
<button class="bg-primary text-on-primary px-6 py-2.5 rounded-full font-ui-label text-ui-label hover:bg-secondary active:scale-95 transition-all">
                    New Game
                </button>
</div>
</nav>
</header>
<aside class="hidden lg:flex flex-col p-8 fixed right-0 top-24 h-[calc(100vh-6rem)] bg-surface-container-low dark:bg-primary-container w-80 border-l border-outline-variant">
<div class="mb-8">
<h2 class="font-headline-lg text-headline-lg text-primary mb-1">Difficulty</h2>
<p class="font-ui-label text-ui-label text-on-surface-variant opacity-70">Current Session</p>
</div>
<nav class="flex flex-col gap-2 mb-auto">
<button class="flex items-center gap-4 p-4 text-on-surface-variant dark:text-on-primary-container hover:bg-surface-container-high rounded-lg transition-all font-ui-label text-ui-label">
<span class="material-symbols-outlined">grid_on</span>
                Classic
            </button>
<button class="flex items-center gap-4 p-4 text-on-surface-variant dark:text-on-primary-container hover:bg-surface-container-high rounded-lg transition-all font-ui-label text-ui-label">
<span class="material-symbols-outlined">calendar_today</span>
                Daily Challenge
            </button>
<button class="flex items-center gap-4 p-4 bg-secondary text-on-secondary rounded-lg font-bold font-ui-label text-ui-label">
<span class="material-symbols-outlined">bolt</span>
                Hard Mode
            </button>
<button class="flex items-center gap-4 p-4 text-on-surface-variant dark:text-on-primary-container hover:bg-surface-container-high rounded-lg transition-all font-ui-label text-ui-label">
<span class="material-symbols-outlined">psychology</span>
                Expert
            </button>
</nav>
<div class="mt-8 border-t border-outline-variant pt-8">
<button class="w-full bg-primary-container text-on-primary-container border border-outline px-6 py-4 rounded-xl font-bold flex items-center justify-between hover:bg-surface-container-highest transition-colors">
                Hint (3)
                <span class="material-symbols-outlined">lightbulb</span>
</button>
<div class="flex flex-col gap-2 mt-6">
<button class="flex items-center gap-3 font-ui-label text-ui-label text-on-surface-variant"><span class="material-symbols-outlined text-[20px]">settings</span> Settings</button>
<button class="flex items-center gap-3 font-ui-label text-ui-label text-on-surface-variant"><span class="material-symbols-outlined text-[20px]">help_outline</span> Help</button>
</div>
</div>
</aside>
<main class="max-w-[1400px] mx-auto px-10 py-12 lg:pr-96">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-16">
<div class="lg:col-span-7 flex flex-col items-center">
<div class="w-full flex justify-between items-end mb-8">
<div>
<span class="px-3 py-1 border border-secondary text-secondary font-ui-label text-[12px] rounded-full uppercase tracking-widest">Hard Mode</span>
<h1 class="font-display-title text-headline-lg mt-2">Puzzle #4,209</h1>
</div>
<div class="text-right flex flex-col items-end">
<p class="font-ui-label text-[12px] text-secondary font-bold uppercase tracking-[0.2em] mb-1">Time Elapsed</p>
<p class="font-display-title text-[56px] leading-none text-primary tabular-nums tracking-tighter">12:44</p>
</div>
</div>
<!-- Added data-row and data-col for highlighting logic; id for animation test -->
<div class="sudoku-grid w-full bg-surface-container-lowest shadow-sm" id="game-grid">
<div class="sudoku-cell highlight-lane font-grid-number text-grid-number font-bold" data-col="0" data-row="0">5</div>
<div class="sudoku-cell highlight-lane font-grid-number text-grid-number font-bold" data-col="1" data-row="0">3</div>
<div class="sudoku-cell highlight-lane subgrid-border-right" data-col="2" data-row="0"></div>
<div class="sudoku-cell highlight-lane" data-col="3" data-row="0"></div>
<div class="sudoku-cell highlight-lane font-grid-number text-grid-number font-bold" data-col="4" data-row="0">7</div>
<div class="sudoku-cell highlight-lane subgrid-border-right" data-col="5" data-row="0"></div>
<div class="sudoku-cell highlight-lane" data-col="6" data-row="0"></div>
<div class="sudoku-cell highlight-lane" data-col="7" data-row="0"></div>
<div class="sudoku-cell highlight-lane" data-col="8" data-row="0"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="0" data-row="1">6</div>
<div class="sudoku-cell" data-col="1" data-row="1"></div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="1"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="3" data-row="1">1</div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="4" data-row="1">9</div>
<div class="sudoku-cell subgrid-border-right font-grid-number text-grid-number font-bold" data-col="5" data-row="1">5</div>
<div class="sudoku-cell" data-col="6" data-row="1"></div>
<div class="sudoku-cell" data-col="7" data-row="1"></div>
<div class="sudoku-cell" data-col="8" data-row="1"></div>
<div class="sudoku-cell subgrid-border-bottom" data-col="0" data-row="2"></div>
<div class="sudoku-cell subgrid-border-bottom font-grid-number text-grid-number font-bold" data-col="1" data-row="2">9</div>
<div class="sudoku-cell subgrid-border-right subgrid-border-bottom font-grid-number text-grid-number font-bold" data-col="2" data-row="2">8</div>
<div class="sudoku-cell subgrid-border-bottom" data-col="3" data-row="2"></div>
<div class="sudoku-cell subgrid-border-bottom" data-col="4" data-row="2"></div>
<div class="sudoku-cell subgrid-border-right subgrid-border-bottom" data-col="5" data-row="2"></div>
<div class="sudoku-cell subgrid-border-bottom" data-col="6" data-row="2"></div>
<div class="sudoku-cell subgrid-border-bottom font-grid-number text-grid-number font-bold" data-col="7" data-row="2">6</div>
<div class="sudoku-cell subgrid-border-bottom" data-col="8" data-row="2"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="0" data-row="3">8</div>
<div class="sudoku-cell" data-col="1" data-row="3"></div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="3"></div>
<div class="sudoku-cell" data-col="3" data-row="3"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="4" data-row="3">6</div>
<div class="sudoku-cell subgrid-border-right" data-col="5" data-row="3"></div>
<div class="sudoku-cell" data-col="6" data-row="3"></div>
<div class="sudoku-cell" data-col="7" data-row="3"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="8" data-row="3">3</div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="0" data-row="4">4</div>
<div class="sudoku-cell" data-col="1" data-row="4"></div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="4"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="3" data-row="4">8</div>
<!-- SELECTED CELL -->
<div class="sudoku-cell cell-selected bg-secondary-container/20 text-secondary font-grid-number text-grid-number font-bold" data-col="4" data-row="4">
                        2
                        <div class="absolute inset-0 border-2 border-secondary"></div>
</div>
<div class="sudoku-cell subgrid-border-right font-grid-number text-grid-number font-bold" data-col="5" data-row="4">3</div>
<div class="sudoku-cell" data-col="6" data-row="4"></div>
<div class="sudoku-cell" data-col="7" data-row="4"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="8" data-row="4">1</div>
<div class="sudoku-cell subgrid-border-bottom font-grid-number text-grid-number font-bold" data-col="0" data-row="5">7</div>
<div class="sudoku-cell subgrid-border-bottom" data-col="1" data-row="5"></div>
<div class="sudoku-cell subgrid-border-right subgrid-border-bottom" data-col="2" data-row="5"></div>
<div class="sudoku-cell subgrid-border-bottom" data-col="3" data-row="5"></div>
<div class="sudoku-cell subgrid-border-bottom font-grid-number text-grid-number font-bold" data-col="4" data-row="5">2</div>
<div class="sudoku-cell subgrid-border-right subgrid-border-bottom" data-col="5" data-row="5"></div>
<div class="sudoku-cell subgrid-border-bottom" data-col="6" data-row="5"></div>
<div class="sudoku-cell subgrid-border-bottom" data-col="7" data-row="5"></div>
<div class="sudoku-cell subgrid-border-bottom font-grid-number text-grid-number font-bold" data-col="8" data-row="5">6</div>
<div class="sudoku-cell" data-col="0" data-row="6"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="1" data-row="6">6</div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="6"></div>
<div class="sudoku-cell" data-col="3" data-row="6"></div>
<div class="sudoku-cell" data-col="4" data-row="6"></div>
<div class="sudoku-cell subgrid-border-right" data-col="5" data-row="6"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="6" data-row="6">2</div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="7" data-row="6">8</div>
<div class="sudoku-cell" data-col="8" data-row="6"></div>
<div class="sudoku-cell" data-col="0" data-row="7"></div>
<div class="sudoku-cell" data-col="1" data-row="7"></div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="7"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="3" data-row="7">4</div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="4" data-row="7">1</div>
<div class="sudoku-cell subgrid-border-right font-grid-number text-grid-number font-bold" data-col="5" data-row="7">9</div>
<div class="sudoku-cell" data-col="6" data-row="7"></div>
<div class="sudoku-cell" data-col="7" data-row="7"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="8" data-row="7">5</div>
<div class="sudoku-cell" data-col="0" data-row="8"></div>
<div class="sudoku-cell" data-col="1" data-row="8"></div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="8"></div>
<div class="sudoku-cell" data-col="3" data-row="8"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="4" data-row="8">8</div>
<div class="sudoku-cell subgrid-border-right" data-col="5" data-row="8"></div>
<div class="sudoku-cell" data-col="6" data-row="8"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="7" data-row="8">7</div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold" data-col="8" data-row="8">9</div>
</div>
<div class="w-full mt-8 flex justify-between">
<div class="flex gap-4">
<button class="flex flex-col items-center group">
<div class="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center mb-1 group-hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined text-on-surface">undo</span>
</div>
<span class="font-ui-label text-[10px] uppercase tracking-tighter">Undo</span>
</button>
<button class="flex flex-col items-center group">
<div class="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center mb-1 group-hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined text-on-surface">backspace</span>
</div>
<span class="font-ui-label text-[10px] uppercase tracking-tighter">Erase</span>
</button>
<button class="flex flex-col items-center group" onclick="document.getElementById('game-grid').classList.toggle('solved')">
<div class="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center mb-1 group-hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined text-on-surface">edit</span>
</div>
<span class="font-ui-label text-[10px] uppercase tracking-tighter">Notes</span>
</button>
</div>
<div class="flex items-center gap-8">
<div class="flex items-center gap-3">
<span class="font-ui-label text-ui-label">Mistakes Mode</span>
<div class="w-10 h-5 bg-secondary rounded-full relative p-0.5 cursor-pointer">
<div class="w-4 h-4 bg-white rounded-full ml-auto"></div>
</div>
</div>
<div class="flex items-center gap-3">
<span class="font-ui-label text-ui-label">Fast Mode</span>
<div class="w-10 h-5 bg-surface-container-highest rounded-full relative p-0.5 border border-outline-variant cursor-pointer">
<div class="w-4 h-4 bg-outline-variant rounded-full"></div>
</div>
</div>
</div>
</div>
</div>
<div class="lg:col-span-5 flex flex-col gap-8">
<div class="bg-surface-container-low p-8 rounded-2xl">
<div class="flex justify-between items-center mb-6">
<h3 class="font-headline-lg text-headline-lg">Controls</h3>
<div class="flex gap-1">
<button class="px-4 py-1.5 rounded-full bg-secondary text-on-secondary font-ui-label text-[12px]">Normal</button>
<button class="px-4 py-1.5 rounded-full bg-transparent border border-outline-variant text-on-surface-variant font-ui-label text-[12px]">Pencil</button>
</div>
</div>
<div class="grid grid-cols-3 gap-3 mb-8">
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title hover:border-secondary hover:text-secondary transition-all active:scale-95">1</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title hover:border-secondary hover:text-secondary transition-all active:scale-95">2</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title hover:border-secondary hover:text-secondary transition-all active:scale-95">3</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title hover:border-secondary hover:text-secondary transition-all active:scale-95">4</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title hover:border-secondary hover:text-secondary transition-all active:scale-95">5</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title hover:border-secondary hover:text-secondary transition-all active:scale-95">6</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title hover:border-secondary hover:text-secondary transition-all active:scale-95">7</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title hover:border-secondary hover:text-secondary transition-all active:scale-95">8</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title hover:border-secondary hover:text-secondary transition-all active:scale-95">9</button>
</div>
<div class="space-y-4">
<div class="flex justify-between font-ui-label text-ui-label text-on-surface-variant">
<span>MISTAKES</span>
<span class="text-error font-bold">2 / 3</span>
</div>
<div class="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
<div class="w-2/3 h-full bg-error"></div>
</div>
</div>
</div>
<div class="relative overflow-hidden rounded-2xl h-64 bg-primary flex items-end p-8">
<img class="absolute inset-0 object-cover opacity-60 mix-blend-overlay" data-alt="A sophisticated macro photograph of a dark ink pen lying on top of a high-quality, cream-colored textured paper with a faint grid pattern. The lighting is dramatic and moody, casting long soft shadows. The overall aesthetic is minimalist editorial, using deep blacks and warm ivory tones to evoke a sense of focused intellectual rigor." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQOoY_lhD4ZRevgC3tKkreijGMdckS1f4tCW_3Q8ZSCYb80fTQDxmPkhK10ghxnqZ3S1HKkVfY8aspijtSuShBRdHCLKc0L0Uqb0E2zih5f_yMWbBScQ77FQfQlJT2RKIBDjsCxpyzE1opvcCMwjmONATR8AbAB-OMERN9_gFEomeX4ayk6gMAUc9Q-Q5m9cOCgoGFtN4cD0jr8VnZ1Qe9TauZEudAzyJA2jHWYeDJtHjIxfKwTsHdFp42erTVhxem7xXpLYZ3RcsX"/>
<div class="relative z-10">
<h4 class="font-headline-lg text-white mb-2">Master the Grid</h4>
<p class="text-surface-variant font-ui-label max-w-xs">Read our latest editorial on the mathematical beauty of logical deduction.</p>
<button class="mt-4 text-white font-bold border-b-2 border-white pb-1 hover:text-secondary hover:border-secondary transition-all">Read Story</button>
</div>
</div>
</div>
</div>
</main>
<footer class="bg-background dark:bg-background border-t border-outline-variant mt-section-margin">
<div class="flex justify-between items-center px-10 py-12 max-w-[1400px] mx-auto">
<div class="flex flex-col gap-2">
<span class="font-display-title text-headline-lg">Sudoku Editorial</span>
<p class="font-body-md text-ui-label text-on-surface-variant">© 2024 Sudoku Editorial. All rights reserved.</p>
</div>
<div class="flex gap-8">
<a class="text-on-surface-variant hover:text-secondary font-ui-label text-ui-label" href="#">Privacy Policy</a>
<a class="text-on-surface-variant hover:text-secondary font-ui-label text-ui-label" href="#">Terms of Service</a>
<a class="text-on-surface-variant hover:text-secondary font-ui-label text-ui-label" href="#">Accessibility</a>
</div>
</div>
</footer>
<script>
    // Grid highlighting logic
    const cells = document.querySelectorAll('.sudoku-cell');
    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const row = cell.getAttribute('data-row');
            const col = cell.getAttribute('data-col');
            
            // Remove previous highlights
            cells.forEach(c => {
                c.classList.remove('highlight-lane', 'cell-selected');
                const existingSelectionOverlay = c.querySelector('.selection-overlay');
                if (existingSelectionOverlay) existingSelectionOverlay.remove();
            });

            // Highlight row and column
            cells.forEach(c => {
                if (c.getAttribute('data-row') === row || c.getAttribute('data-col') === col) {
                    c.classList.add('highlight-lane');
                }
            });

            // Mark selected
            cell.classList.add('cell-selected');
            const selectionOverlay = document.createElement('div');
            selectionOverlay.className = 'selection-overlay absolute inset-0 border-2 border-secondary';
            cell.appendChild(selectionOverlay);
        });
    });

    // Refined S-shape mapping (row * 9 + col)
    const refinedS = [
        3,4,5,6, 12,21,30, 39,40,41, 50,59, 68, 77,76,75,74, 65, 56, 47, 38, 37, 31, 22, 13
    ];
    
    cells.forEach((cell, index) => {
        const row = parseInt(cell.getAttribute('data-row'));
        const col = parseInt(cell.getAttribute('data-col'));
        
        // Animation logic: start from corners and sides, flow toward center
        // Distance from edges (max distance is 4 for a 9x9 grid center at index 4,4)
        const distFromEdge = Math.min(row, 8 - row, col, 8 - col);
        // We want edges to start first (delay 0) and center last. 
        // Max possible distance from edge is 4. 
        const delay = (4 - distFromEdge) * 0.15;

        if (refinedS.includes(index)) {
            cell.classList.add('s-part');
            cell.style.transitionDelay = `${delay}s`;
        } else {
            cell.style.transitionDelay = `${delay}s`;
        }
    });
</script>
</body></html>

<!-- Sudoku with Completion Logic Refined -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Sudoku Editorial | Intellectual Rigor</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:wght@400;700&amp;family=Hanken+Grotesk:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style>
        body {
            background-color: #131313;
            color: #e5e2e1;
            position: relative;
        }
        /* Removed noise texture as requested */
        
        .sudoku-grid {
            display: grid;
            grid-template-columns: repeat(9, 1fr);
            border: 2px solid #8d919a; /* Calibrated for dark background */
        }
        .sudoku-cell {
            aspect-ratio: 1 / 1;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 0.5px solid #43474f; /* Subtle but visible lines */
            position: relative;
            cursor: pointer;
            transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), border-radius 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s ease;
        }
        
        /* Grid Highlighting - Hydro Blue (#325788) */
        .highlight-lane {
            background-color: rgba(50, 87, 136, 0.15) !important;
        }
        .cell-selected {
            background-color: rgba(50, 87, 136, 0.3) !important;
        }

        .subgrid-border-right { border-right: 2px solid #8d919a; }
        .subgrid-border-bottom { border-bottom: 2px solid #8d919a; }
        
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }

        /* Completion Animation Styles */
        .solved .sudoku-cell {
            border-color: transparent !important;
            color: transparent !important;
        }
        .solved .sudoku-cell.s-part {
            background-color: #a6c8ff !important;
            border-radius: 12px;
            transform: scale(0.95);
            color: transparent !important;
        }
        .solved .sudoku-cell:not(.s-part) {
            background-color: transparent !important;
            opacity: 0;
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "surface-bright": "#3a3939",
                        "secondary-container": "#474746",
                        "on-secondary-fixed": "#1c1b1b",
                        "on-primary-fixed": "#001c3a",
                        "inverse-primary": "#3b5f91",
                        "surface-dim": "#131313",
                        "surface-container-highest": "#353534",
                        "primary-container": "#325788",
                        "on-primary": "#001c3a",
                        "outline": "#8d919a",
                        "on-surface-variant": "#c3c6d0",
                        "secondary-fixed": "#e5e2e1",
                        "on-tertiary-fixed": "#1a1c1c",
                        "inverse-on-surface": "#313030",
                        "surface-tint": "#a6c8ff",
                        "surface-container-high": "#2a2a2a",
                        "surface-variant": "#353534",
                        "background": "#131313",
                        "on-error-container": "#ffdad6",
                        "on-secondary-container": "#b7b5b4",
                        "tertiary-fixed": "#e2e2e2",
                        "secondary-fixed-dim": "#c8c6c5",
                        "on-background": "#e5e2e1",
                        "surface-container-low": "#1c1b1b",
                        "on-error": "#690005",
                        "outline-variant": "#43474f",
                        "surface-container": "#201f1f",
                        "error-container": "#93000a",
                        "on-tertiary-fixed-variant": "#454747",
                        "primary-fixed": "#d4e3ff",
                        "tertiary-fixed-dim": "#c6c6c7",
                        "on-primary-fixed-variant": "#204878",
                        "tertiary-container": "#545656",
                        "secondary": "#c8c6c5",
                        "surface": "#131313",
                        "on-tertiary-container": "#cbcbcb",
                        "tertiary": "#c6c6c7",
                        "error": "#ffb4ab",
                        "on-secondary": "#313030",
                        "on-primary-container": "#aecdff",
                        "primary": "#a6c8ff",
                        "primary-fixed-dim": "#a6c8ff",
                        "on-secondary-fixed-variant": "#474746",
                        "surface-container-lowest": "#0e0e0e",
                        "on-surface": "#e5e2e1",
                        "inverse-surface": "#e5e2e1",
                        "on-tertiary": "#2f3131",
                        "hydro-blue": "#325788"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "unit": "8px",
                        "section-margin": "64px",
                        "grid-gap": "1px",
                        "block-padding": "24px",
                        "container-max": "1200px"
                    },
                    "fontFamily": {
                        "display-title": ["Libre Caslon Text"],
                        "headline-lg": ["Libre Caslon Text"],
                        "ui-label": ["Hanken Grotesk"],
                        "grid-number": ["Hanken Grotesk"],
                        "body-md": ["Hanken Grotesk"]
                    },
                    "fontSize": {
                        "display-title": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "400"}],
                        "headline-lg": ["32px", {"lineHeight": "1.2", "fontWeight": "400"}],
                        "ui-label": ["14px", {"lineHeight": "1.4", "letterSpacing": "0.05em", "fontWeight": "600"}],
                        "grid-number": ["24px", {"lineHeight": "1", "fontWeight": "500"}],
                        "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}]
                    }
                },
            },
        }
    </script>
</head>
<body class="font-body-md bg-background text-on-surface">
<header class="bg-surface-container-lowest border-b border-outline-variant full-width sticky top-0 z-50">
<nav class="flex justify-between items-center px-10 py-6 max-w-[1400px] mx-auto">
<div class="font-display-title text-display-title text-on-surface">
                Sudoku Editorial
            </div>
<div class="hidden md:flex items-center gap-8">
<a class="text-on-surface-variant font-ui-label hover:text-primary transition-colors duration-200" href="#">How to Play</a>
<a class="text-on-surface-variant font-ui-label hover:text-primary transition-colors duration-200" href="#">Archive</a>
<a class="text-on-surface-variant font-ui-label hover:text-primary transition-colors duration-200" href="#">Leaderboard</a>
</div>
<div class="flex items-center gap-6">
<div class="flex items-center gap-4 text-on-surface-variant">
<button class="material-symbols-outlined hover:text-primary transition-transform active:scale-95">settings</button>
<button class="material-symbols-outlined hover:text-primary transition-transform active:scale-95">light_mode</button>
</div>
<button class="bg-hydro-blue text-white px-6 py-2.5 rounded-full font-ui-label text-ui-label hover:opacity-90 active:scale-95 transition-all">
                    New Game
                </button>
</div>
</nav>
</header>
<aside class="hidden lg:flex flex-col p-8 fixed right-0 top-24 h-[calc(100vh-6rem)] bg-surface-container-low w-80 border-l border-outline-variant">
<div class="mb-8">
<h2 class="font-headline-lg text-headline-lg text-on-surface mb-1">Difficulty</h2>
<p class="font-ui-label text-ui-label text-on-surface-variant opacity-70">Current Session</p>
</div>
<nav class="flex flex-col gap-2 mb-auto">
<button class="flex items-center gap-4 p-4 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all font-ui-label text-ui-label">
<span class="material-symbols-outlined">grid_on</span>
                Classic
            </button>
<button class="flex items-center gap-4 p-4 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all font-ui-label text-ui-label">
<span class="material-symbols-outlined">calendar_today</span>
                Daily Challenge
            </button>
<button class="flex items-center gap-4 p-4 bg-hydro-blue text-white rounded-lg font-bold font-ui-label text-ui-label shadow-lg">
<span class="material-symbols-outlined">bolt</span>
                Hard Mode
            </button>
<button class="flex items-center gap-4 p-4 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-all font-ui-label text-ui-label">
<span class="material-symbols-outlined">psychology</span>
                Expert
            </button>
</nav>
<div class="mt-8 border-t border-outline-variant pt-8">
<button class="w-full bg-surface-container-highest text-on-surface border border-outline px-6 py-4 rounded-xl font-bold flex items-center justify-between hover:bg-surface-bright transition-colors">
                Hint (3)
                <span class="material-symbols-outlined">lightbulb</span>
</button>
<div class="flex flex-col gap-2 mt-6">
<button class="flex items-center gap-3 font-ui-label text-ui-label text-on-surface-variant hover:text-on-surface"><span class="material-symbols-outlined text-[20px]">settings</span> Settings</button>
<button class="flex items-center gap-3 font-ui-label text-ui-label text-on-surface-variant hover:text-on-surface"><span class="material-symbols-outlined text-[20px]">help_outline</span> Help</button>
</div>
</div>
</aside>
<main class="max-w-[1400px] mx-auto px-10 py-12 lg:pr-96">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-16">
<div class="lg:col-span-7 flex flex-col items-center">
<div class="w-full flex justify-between items-end mb-8">
<div>
<span class="px-3 py-1 border border-hydro-blue text-hydro-blue font-ui-label text-[12px] rounded-full uppercase tracking-widest font-bold">Hard Mode</span>
<h1 class="font-display-title text-headline-lg mt-2 text-on-surface">Puzzle #4,209</h1>
</div>
<div class="text-right flex flex-col items-end">
<p class="font-ui-label text-[12px] text-on-surface-variant font-bold uppercase tracking-[0.2em] mb-1">Time Elapsed</p>
<p class="font-display-title text-[56px] leading-none text-on-surface tabular-nums tracking-tighter">12:44</p>
</div>
</div>
<div class="sudoku-grid w-full bg-surface-container-lowest shadow-2xl" id="game-grid">
<!-- Row 0 -->
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="0" data-row="0">5</div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="1" data-row="0">3</div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="0"></div>
<div class="sudoku-cell" data-col="3" data-row="0"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="4" data-row="0">7</div>
<div class="sudoku-cell subgrid-border-right" data-col="5" data-row="0"></div>
<div class="sudoku-cell" data-col="6" data-row="0"></div>
<div class="sudoku-cell" data-col="7" data-row="0"></div>
<div class="sudoku-cell" data-col="8" data-row="0"></div>
<!-- Row 1 -->
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="0" data-row="1">6</div>
<div class="sudoku-cell" data-col="1" data-row="1"></div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="1"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="3" data-row="1">1</div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="4" data-row="1">9</div>
<div class="sudoku-cell subgrid-border-right font-grid-number text-grid-number font-bold text-on-surface" data-col="5" data-row="1">5</div>
<div class="sudoku-cell" data-col="6" data-row="1"></div>
<div class="sudoku-cell" data-col="7" data-row="1"></div>
<div class="sudoku-cell" data-col="8" data-row="1"></div>
<!-- Row 2 -->
<div class="sudoku-cell subgrid-border-bottom" data-col="0" data-row="2"></div>
<div class="sudoku-cell subgrid-border-bottom font-grid-number text-grid-number font-bold text-on-surface" data-col="1" data-row="2">9</div>
<div class="sudoku-cell subgrid-border-right subgrid-border-bottom font-grid-number text-grid-number font-bold text-on-surface" data-col="2" data-row="2">8</div>
<div class="sudoku-cell subgrid-border-bottom" data-col="3" data-row="2"></div>
<div class="sudoku-cell subgrid-border-bottom" data-col="4" data-row="2"></div>
<div class="sudoku-cell subgrid-border-right subgrid-border-bottom" data-col="5" data-row="2"></div>
<div class="sudoku-cell subgrid-border-bottom" data-col="6" data-row="2"></div>
<div class="sudoku-cell subgrid-border-bottom font-grid-number text-grid-number font-bold text-on-surface" data-col="7" data-row="2">6</div>
<div class="sudoku-cell subgrid-border-bottom" data-col="8" data-row="2"></div>
<!-- Row 3 -->
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="0" data-row="3">8</div>
<div class="sudoku-cell" data-col="1" data-row="3"></div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="3"></div>
<div class="sudoku-cell" data-col="3" data-row="3"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="4" data-row="3">6</div>
<div class="sudoku-cell subgrid-border-right" data-col="5" data-row="3"></div>
<div class="sudoku-cell" data-col="6" data-row="3"></div>
<div class="sudoku-cell" data-col="7" data-row="3"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="8" data-row="3">3</div>
<!-- Row 4 (Selected Row) -->
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="0" data-row="4">4</div>
<div class="sudoku-cell" data-col="1" data-row="4"></div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="4"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="3" data-row="4">8</div>
<div class="sudoku-cell cell-selected font-grid-number text-grid-number font-bold text-primary" data-col="4" data-row="4">
        2
        <div class="selection-overlay absolute inset-0 border-2 border-hydro-blue"></div>
</div>
<div class="sudoku-cell subgrid-border-right font-grid-number text-grid-number font-bold text-on-surface" data-col="5" data-row="4">3</div>
<div class="sudoku-cell" data-col="6" data-row="4"></div>
<div class="sudoku-cell" data-col="7" data-row="4"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="8" data-row="4">1</div>
<!-- Row 5 -->
<div class="sudoku-cell subgrid-border-bottom font-grid-number text-grid-number font-bold text-on-surface" data-col="0" data-row="5">7</div>
<div class="sudoku-cell subgrid-border-bottom" data-col="1" data-row="5"></div>
<div class="sudoku-cell subgrid-border-right subgrid-border-bottom" data-col="2" data-row="5"></div>
<div class="sudoku-cell subgrid-border-bottom" data-col="3" data-row="5"></div>
<div class="sudoku-cell subgrid-border-bottom font-grid-number text-grid-number font-bold text-on-surface" data-col="4" data-row="5">2</div>
<div class="sudoku-cell subgrid-border-right subgrid-border-bottom" data-col="5" data-row="5"></div>
<div class="sudoku-cell subgrid-border-bottom" data-col="6" data-row="5"></div>
<div class="sudoku-cell subgrid-border-bottom" data-col="7" data-row="5"></div>
<div class="sudoku-cell subgrid-border-bottom font-grid-number text-grid-number font-bold text-on-surface" data-col="8" data-row="5">6</div>
<!-- Row 6 -->
<div class="sudoku-cell" data-col="0" data-row="6"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="1" data-row="6">6</div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="6"></div>
<div class="sudoku-cell" data-col="3" data-row="6"></div>
<div class="sudoku-cell" data-col="4" data-row="6"></div>
<div class="sudoku-cell subgrid-border-right" data-col="5" data-row="6"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="6" data-row="6">2</div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="7" data-row="6">8</div>
<div class="sudoku-cell" data-col="8" data-row="6"></div>
<!-- Row 7 -->
<div class="sudoku-cell" data-col="0" data-row="7"></div>
<div class="sudoku-cell" data-col="1" data-row="7"></div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="7"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="3" data-row="7">4</div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="4" data-row="7">1</div>
<div class="sudoku-cell subgrid-border-right font-grid-number text-grid-number font-bold text-on-surface" data-col="5" data-row="7">9</div>
<div class="sudoku-cell" data-col="6" data-row="7"></div>
<div class="sudoku-cell" data-col="7" data-row="7"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="8" data-row="7">5</div>
<!-- Row 8 -->
<div class="sudoku-cell" data-col="0" data-row="8"></div>
<div class="sudoku-cell" data-col="1" data-row="8"></div>
<div class="sudoku-cell subgrid-border-right" data-col="2" data-row="8"></div>
<div class="sudoku-cell" data-col="3" data-row="8"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="4" data-row="8">8</div>
<div class="sudoku-cell subgrid-border-right" data-col="5" data-row="8"></div>
<div class="sudoku-cell" data-col="6" data-row="8"></div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="7" data-row="8">7</div>
<div class="sudoku-cell font-grid-number text-grid-number font-bold text-on-surface" data-col="8" data-row="8">9</div>
</div>
<div class="w-full mt-8 flex justify-between">
<div class="flex gap-4">
<button class="flex flex-col items-center group">
<div class="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center mb-1 group-hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined text-on-surface">undo</span>
</div>
<span class="font-ui-label text-[10px] uppercase tracking-tighter text-on-surface-variant">Undo</span>
</button>
<button class="flex flex-col items-center group">
<div class="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center mb-1 group-hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined text-on-surface">backspace</span>
</div>
<span class="font-ui-label text-[10px] uppercase tracking-tighter text-on-surface-variant">Erase</span>
</button>
<button class="flex flex-col items-center group" onclick="document.getElementById('game-grid').classList.toggle('solved')">
<div class="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center mb-1 group-hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined text-on-surface">edit</span>
</div>
<span class="font-ui-label text-[10px] uppercase tracking-tighter text-on-surface-variant">Notes</span>
</button>
</div>
<div class="flex items-center gap-8">
<div class="flex items-center gap-3">
<span class="font-ui-label text-ui-label text-on-surface-variant">Mistakes Mode</span>
<div class="w-10 h-5 bg-hydro-blue rounded-full relative p-0.5 cursor-pointer">
<div class="w-4 h-4 bg-white rounded-full ml-auto"></div>
</div>
</div>
<div class="flex items-center gap-3">
<span class="font-ui-label text-ui-label text-on-surface-variant">Fast Mode</span>
<div class="w-10 h-5 bg-surface-container-highest rounded-full relative p-0.5 border border-outline-variant cursor-pointer">
<div class="w-4 h-4 bg-outline-variant rounded-full"></div>
</div>
</div>
</div>
</div>
</div>
<div class="lg:col-span-5 flex flex-col gap-8">
<div class="bg-surface-container-low p-8 rounded-2xl">
<div class="flex justify-between items-center mb-6">
<h3 class="font-headline-lg text-headline-lg text-on-surface">Controls</h3>
<div class="flex gap-1">
<button class="px-4 py-1.5 rounded-full bg-hydro-blue text-white font-ui-label text-[12px]">Normal</button>
<button class="px-4 py-1.5 rounded-full bg-transparent border border-outline-variant text-on-surface-variant font-ui-label text-[12px] hover:border-on-surface">Pencil</button>
</div>
</div>
<div class="grid grid-cols-3 gap-3 mb-8">
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title text-on-surface hover:border-hydro-blue hover:text-hydro-blue transition-all active:scale-95">1</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title text-on-surface hover:border-hydro-blue hover:text-hydro-blue transition-all active:scale-95">2</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title text-on-surface hover:border-hydro-blue hover:text-hydro-blue transition-all active:scale-95">3</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title text-on-surface hover:border-hydro-blue hover:text-hydro-blue transition-all active:scale-95">4</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title text-on-surface hover:border-hydro-blue hover:text-hydro-blue transition-all active:scale-95">5</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title text-on-surface hover:border-hydro-blue hover:text-hydro-blue transition-all active:scale-95">6</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title text-on-surface hover:border-hydro-blue hover:text-hydro-blue transition-all active:scale-95">7</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title text-on-surface hover:border-hydro-blue hover:text-hydro-blue transition-all active:scale-95">8</button>
<button class="aspect-square rounded-xl bg-surface-container-lowest border border-outline-variant font-grid-number text-display-title text-on-surface hover:border-hydro-blue hover:text-hydro-blue transition-all active:scale-95">9</button>
</div>
<div class="space-y-4">
<div class="flex justify-between font-ui-label text-ui-label text-on-surface-variant">
<span>MISTAKES</span>
<span class="text-error font-bold">2 / 3</span>
</div>
<div class="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
<div class="w-2/3 h-full bg-error"></div>
</div>
</div>
</div>
<div class="relative overflow-hidden rounded-2xl h-64 bg-surface-container-lowest flex items-end p-8 border border-outline-variant">
<img class="absolute inset-0 object-cover opacity-40 mix-blend-luminosity" data-alt="A sophisticated macro photograph of a dark ink pen lying on top of high-quality dark paper. Minimalist editorial aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQOoY_lhD4ZRevgC3tKkreijGMdckS1f4tCW_3Q8ZSCYb80fTQDxmPkhK10ghxnqZ3S1HKkVfY8aspijtSuShBRdHCLKc0L0Uqb0E2zih5f_yMWbBScQ77FQfQlJT2RKIBDjsCxpyzE1opvcCMwjmONATR8AbAB-OMERN9_gFEomeX4ayk6gMAUc9Q-Q5m9cOCgoGFtN4cD0jr8VnZ1Qe9TauZEudAzyJA2jHWYeDJtHjIxfKwTsHdFp42erTVhxem7xXpLYZ3RcsX"/>
<div class="relative z-10">
<h4 class="font-headline-lg text-on-surface mb-2">Master the Grid</h4>
<p class="text-on-surface-variant font-ui-label max-w-xs">Read our latest editorial on the mathematical beauty of logical deduction.</p>
<button class="mt-4 text-hydro-blue font-bold border-b-2 border-hydro-blue pb-1 hover:text-primary hover:border-primary transition-all">Read Story</button>
</div>
</div>
</div>
</div>
</main>
<footer class="bg-surface-container-lowest border-t border-outline-variant mt-section-margin">
<div class="flex flex-col md:flex-row justify-between items-center px-10 py-12 max-w-[1400px] mx-auto gap-8">
<div class="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
<span class="font-display-title text-headline-lg text-on-surface">Sudoku Editorial</span>
<p class="font-body-md text-ui-label text-on-surface-variant">© 2024 Sudoku Editorial. All rights reserved.</p>
</div>
<div class="flex gap-8">
<a class="text-on-surface-variant hover:text-primary font-ui-label text-ui-label" href="#">Privacy Policy</a>
<a class="text-on-surface-variant hover:text-primary font-ui-label text-ui-label" href="#">Terms of Service</a>
<a class="text-on-surface-variant hover:text-primary font-ui-label text-ui-label" href="#">Accessibility</a>
</div>
</div>
</footer>
<script>
    // Grid highlighting logic
    const cells = document.querySelectorAll('.sudoku-cell');
    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const row = cell.getAttribute('data-row');
            const col = cell.getAttribute('data-col');
            
            // Remove previous highlights
            cells.forEach(c => {
                c.classList.remove('highlight-lane', 'cell-selected');
                const existingSelectionOverlay = c.querySelector('.selection-overlay');
                if (existingSelectionOverlay) existingSelectionOverlay.remove();
            });

            // Highlight row and column
            cells.forEach(c => {
                if (c.getAttribute('data-row') === row || c.getAttribute('data-col') === col) {
                    c.classList.add('highlight-lane');
                }
            });

            // Mark selected
            cell.classList.add('cell-selected');
            const selectionOverlay = document.createElement('div');
            selectionOverlay.className = 'selection-overlay absolute inset-0 border-2 border-hydro-blue';
            cell.appendChild(selectionOverlay);
        });
    });

    // S-shape mapping for completion animation
    const refinedS = [
        3,4,5,6, 12,21,30, 39,40,41, 50,59, 68, 77,76,75,74, 65, 56, 47, 38, 37, 31, 22, 13
    ];
    
    cells.forEach((cell, index) => {
        const row = parseInt(cell.getAttribute('data-row'));
        const col = parseInt(cell.getAttribute('data-col'));
        const distFromEdge = Math.min(row, 8 - row, col, 8 - col);
        const delay = (4 - distFromEdge) * 0.15;

        if (refinedS.includes(index)) {
            cell.classList.add('s-part');
            cell.style.transitionDelay = `${delay}s`;
        } else {
            cell.style.transitionDelay = `${delay}s`;
        }
    });
</script>
</body></html>