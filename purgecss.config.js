module.exports = {
    content: [
        "_site/**/*.html",
        "_site/**/*.js"
    ],
    css: [
        "_site/assets/css/*.css"
    ],
    output: "_site/assets/css/",
    skippedContentGlobs: [
        "_site/assets/**/*.html"
    ],
    safelist: {
        standard: [
            'research-interests',
            'research-highlight',
            'method-badge',
            'medium-zoom-overlay',
            'medium-zoom-image--opened'
        ],
        greedy: [
            /^method-/
        ]
    }
};
