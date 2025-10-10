import { createGlobalStyle, keyframes } from "styled-components";

const GlobalStyles = createGlobalStyle`
    :root {
        &, &.light-mode {
            /* Grey */
            --color-grey-0: #ffffff;
            --color-grey-50: #f9fafb;
            --color-grey-100: #f3f4f6;
            --color-grey-200: #e5e7eb;
            --color-grey-300: #d1d5db;
            --color-grey-400: #9ca3af;
            --color-grey-500: #6b7280;
            --color-grey-600: #4b5563;
            --color-grey-700: #374151;
            --color-grey-800: #1f2937;
            --color-grey-900: #111827;

            --color-grey-no-status: #6c757d;

            --color-grey-monday: #e2e9ff;
            
            --color-terravio-900: #2b559cff;
            


            --color-sky-100: #609cd4;

            --color-blue-100: #e0f2fe;
            --color-blue-200:rgb(169, 231, 252);
            --color-blue-300: #64d9ff;
            --color-blue-400: #3398dd;
            --color-blue-450: #4d93d9;
            --color-blue-500: #007bff;
            --color-blue-700: #0369a1;
            --color-blue-900: #2f5597;
            --color-blue-910: #3431ab;

            --color-green-pure: #139e76;
            --color-green-100: #dcfce7;
            --color-green-200:rgb(207, 247, 221);
            --color-green-300: #70bf9c;
            --color-green-400: #66BB6A;  //added from light
            --color-green-450: #92d050;
            --color-green-500:#61d345;
            --color-green-700: #15803d;

            --color-yellow-pure: #fff200;
            --color-yellow-100: #fef9c3;
            --color-yellow-200: #ffd966;
            --color-yellow-300: #FFD54F;
            --color-yellow-400: #ffff00;
            --color-yellow-700: #a16207;

            --color-gold-pure: #FFC107;

            --color-brown-pure: #795548;
            --color-brown-500:rgb(235, 173, 57);
            
            --color-silver-100: #e5e7eb;
            --color-silver-700: #374151;

            --color-indigo-pure:#673AB7;
            --color-indigo-100: #e0e7ff;
            --color-indigo-700: #4338ca;
            --color-indigo-800: #3F51B5;

            --color-violet-pure:#8E24AA;
            --color-violet-100: #ff00ff;

            --color-red-100: #fee2e2;
            --color-red-pure: #FF0000;
            --color-red-700: #C62828;
            --color-red-800: #991b1b; 

            --color-orange-100:#fab845; 
            --color-orange-200:#ffc000;
            --color-orange-700: #ed7d31;
            --color-orange-900: #f4511e;

            --color-flesh-100: #f4b183;

            --color-pink-pure: #FF4081;

            --backdrop-color: rgba(255, 255, 255, 0.1);

            --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
            --shadow-md: 0px 0.6rem 2.4rem rgba(0, 0, 0, 0.06);
            --shadow-lg: 0 2.4rem 3.2rem rgba(0, 0, 0, 0.12);

            /* For dark mode */
            --image-grayscale: 0;
            --image-opacity: 100%;
       
            /* NBI Color Theme */
            --color-nbi-color : #006873;

            /* VM Color Theme */
            --color-vm-color: #ee213d
        }

        &.dark-mode {
           /* Grey */
           --color-grey-0: #18212f;
            --color-grey-50: #111827;
            --color-grey-100:#3B4757; //added from light
            --color-grey-200: #374151;
            --color-grey-300: #4b5563;
            --color-grey-400: #6b7280;
            --color-grey-500: #9ca3af;
            --color-grey-600: #d1d5db;
            --color-grey-700: #e5e7eb;
            --color-grey-800: #f3f4f6;
            --color-grey-900: #f9fafb;

            --color-grey-no-status: #6c757d;

            --color-grey-monday: #000000; //added from light
            
            --color-terravio-900: #2b559cff; //added from light
            
            --color-sky-100: #609cd4; //added from light

            --color-blue-100: #075985;
            --color-blue-200:rgb(118 156 169); //added from light
            --color-blue-300: #64d9ff; //added from light
            --color-blue-400: #3398dd; //added from light
            --color-blue-450: #4d93d9;
            --color-blue-700: #e0f2fe;
            --color-blue-900: #2f5597; //added from light
            --color-blue-910: #3431ab;
            
            --color-green-pure: #166534;
            --color-green-100: #dcfce7;  //added from light
            --color-green-200:rgb(98 127 108);  //added from light
            --color-green-300: #70bf9c;  //added from light
            --color-green-400: #66BB6A;  //added from light
            --color-green-450: #92d050;
            --color-green-500:#61d345;
            --color-green-700: #3c5143;
            
            --color-yellow-pure: #9f9921;  //added from light
            --color-yellow-100:rgb(68, 39, 6);
            --color-yellow-200: #917623; //added from light
            --color-yellow-300: #FFD54F; //added from light
            --color-yellow-400: #ffff00;
            --color-yellow-700: #fef9c3;
            
            --color-gold-pure: #a97f01; //added from light

            --color-brown-pure: #795548; //added from light
            --color-brown-500:rgb(235, 173, 57); //added from light
            
            --color-silver-100: #374151;
            --color-silver-700: #f3f4f6;
            
            --color-indigo-pure:#673AB7;  //added from light
            --color-indigo-100: #3730a3;
            --color-indigo-700: #e0e7ff;
            --color-indigo-800: #3F51B5; //added from light

            --color-violet-pure:#8E24AA;
            --color-violet-100: #ff00ff;

            --color-red-100: #fee2e2;
            --color-red-pure: #FF0000;  //added from light
            --color-red-700: #b91c1c;
            --color-red-800: #991b1b;
            
            --color-orange-100:#fab845;  //added from light
            --color-orange-200:#ffc000
            --color-orange-700: #ed7d31; //added from light
            --color-orange-900: #f4511e; //added from light

            --color-flesh-100: #f4b183; //added from light

            --color-pink-pure: #FF4081; //added from light

            --backdrop-color: rgba(0, 0, 0, 0.3);

            --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.4);
            --shadow-md: 0px 0.6rem 2.4rem rgba(0, 0, 0, 0.3);
            --shadow-lg: 0 2.4rem 3.2rem rgba(0, 0, 0, 0.4);

            --image-grayscale: 10%;
            --image-opacity: 90%;
        }

        /* Indigo */
        --color-brand-50: #eef2ff;
        --color-brand-100: #e0e7ff;
        --color-brand-200: #c7d2fe;
        --color-brand-500: #6366f1;
        --color-brand-600: #4f46e5;
        --color-brand-700: #4338ca;
        --color-brand-800: #3730a3;
        --color-brand-900: #312e81;

        --border-radius-tiny: 3px;
        --border-radius-sm: 5px;
        --border-radius-md: 7px;
        --border-radius-lg: 9px;

    }

    *,
    *::before,
    *::after {
        box-sizing: border-box;
        padding: 0;
        margin: 0;

        /* Creating animations for dark mode */
        transition: background-color 0.3s, border 0.3s;
    }

    html {
        font-size: 62.5%;
    }

    body {
        font-family: "Poppins", sans-serif;
        color: var(--color-grey-700);

        transition: color 0.3s, background-color 0.3s;
        min-height: 100vh;
        line-height: 1.5;
        font-size: 1.6rem;

        background-color: var(--color-grey-monday);
    }

    input,
    button,
    textarea,
    select {
        font-family: inherit;
        color: inherit;
    }

    button {
        cursor: pointer;
    }

    *:disabled {
        cursor: not-allowed;
        background-color: var(--color-grey-200);
        color: var(--color-grey-500);
    }

    select:disabled,
    input:disabled {
        background-color: var(--color-grey-200);
        color: var(--color-grey-500);
    }

    input:focus,
    button:focus,
    textarea:focus,
    select:focus {
        outline: none;
        outline-offset: -1px;
    }

    button:has(svg) {
        line-height: 0;
    }

    a {
        color: inherit;
        text-decoration: none;
    }

    ul {
        list-style: none;
    }

    p,
    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
        overflow-wrap: break-word;
        hyphens: auto;
    }
    img {
        max-width: 100%;

        /* For dark mode */
        filter: grayscale(var(--image-grayscale)) opacity(var(--image-opacity));
    }

    // civils_schedule - Gantt Chart
    button.wx-button.wx-danger {
        display: none !important;
        visibility: hidden !important;
    }



    .wx-willow-theme {
        border-radius: 5px;
        --wx-gantt-border: 1px solid #1d1e261a;
        --wx-gantt-border-radius: 5px !important;
        --wx-gantt-form-header-border: none;
        --wx-gantt-icon-color: #9fa1ae;
        --wx-font-size: 1.1rem;
        --wx-font-weight: 500;
        --wx-font-family: "Poppins", sans-serif;
        --wx-color-font-disabled: var(--color-grey-700);

        /* bars */
        --wx-gantt-bar-font: var(--wx-font-weight) var(--wx-font-size)
            var(--wx-font-family);
        --wx-gantt-bar-border-radius: 3px;
        --wx-gantt-milestone-border-radius: 3px;

        --wx-gantt-task-color: #3983eb;
        --wx-gantt-task-font-color: #fff;
        --wx-gantt-task-fill-color: #1f6bd9;
        --wx-gantt-task-border-color: #1f6bd9;
        --wx-gantt-task-border: 1px solid transparent;

        --wx-gantt-project-color: #00ba94;
        --wx-gantt-project-font-color: #ffffff;
        --wx-gantt-project-fill-color: #099f81;
        --wx-gantt-project-border-color: #099f81;
        --wx-gantt-project-border: 1px solid transparent;

        --wx-gantt-milestone-color: #ad44ab;

        --wx-gantt-select-color: #eaedf5;
        --wx-gantt-link-color: #9fa1ae;
        --wx-gantt-link-marker-background: #eaedf5;
        --wx-gantt-link-marker-color: #9fa1ae;

        --wx-gantt-bar-shadow: 0px 1px 2px rgba(44, 47, 60, 0.06),
            0px 3px 10px rgba(44, 47, 60, 0.12);

        --wx-gantt-progress-marker-height: 26px;
        --wx-gantt-progress-border-color: #c0c3ce;

        --wx-gantt-baseline-border-radius: 100px;

        /* grid */
        --wx-grid-header-font: var(--wx-font-weight-md) var(--wx-font-size)
            var(--wx-font-family);
        --wx-grid-header-font-color: var(--wx-color-font);
        --wx-grid-header-text-transform: capitalize;
        --wx-grid-header-shadow: none;

        --wx-grid-body-font: var(--wx-font-weight) var(--wx-font-size)
            var(--wx-font-family);
        --wx-grid-body-font-color: var(--wx-color-font);
        --wx-grid-body-row-border: var(--wx-gantt-border);
        --wx-grid-body-cell-border: 1px solid transparent;

        /* timescale */
        --wx-timescale-font: var(--wx-font-weight-md) var(--wx-font-size-sm)
            var(--wx-font-family);
        --wx-timescale-font-color: var(--wx-color-font);
        --wx-timescale-text-transform: uppercase;
        --wx-timescale-shadow: none;
        --wx-timescale-border: var(--wx-gantt-border);

        /* grid and timescale */
        --wx-gantt-holiday-background: #f0f6fa;
        --wx-gantt-holiday-color: #9fa1ae;

        /* markers */
        --wx-gantt-marker-font: var(--wx-font-weight-md) var(--wx-font-size-sm)
            var(--wx-font-family);
        --wx-gantt-marker-font-color: #fff;
        --wx-gantt-marker-color: rgba(6, 189, 248, 0.77);

        /* tooltips */
        --wx-tooltip-font: var(--wx-font-weight) var(--wx-font-size)
            var(--wx-font-family);
        --wx-tooltip-font-color: #e6e6e6;
        --wx-tooltip-background: #4f525a;

        /* sidebar */
        --wx-sidebar-close-icon: #c0c3ce;
    }

`;

export default GlobalStyles;

export const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;
