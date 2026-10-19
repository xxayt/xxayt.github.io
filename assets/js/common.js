$(document).ready(function () {
    const publicationButtons = document.querySelectorAll('.publication-filters button');
    const publications = document.querySelectorAll('#home-publications ol.bibliography > li');

    // 根据所选类别筛选首页论文，并同步按钮状态。
    function filterPublications(filter) {
        // 标记当前选中的筛选按钮。
        publicationButtons.forEach(function (button) {
            button.setAttribute('aria-pressed', button.dataset.filter === filter ? 'true' : 'false');
        });
        // 按论文标记显示或隐藏整个条目。
        publications.forEach(function (publication) {
            const entry = publication.querySelector('[data-core]');
            publication.hidden = filter !== 'all' && entry.dataset[filter] !== 'true';
        });
    }

    // 为首页筛选按钮绑定点击事件。
    publicationButtons.forEach(function (button) {
        // 点击后切换论文类别。
        button.addEventListener('click', function () {
            filterPublications(button.dataset.filter);
        });
    });
    filterPublications('core');

    // add toggle functionality to abstract and bibtex buttons
    $('a.abstract').click(function () {
        $(this).parent().parent().find(".abstract.hidden").toggleClass('open');
        $(this).parent().parent().find(".bibtex.hidden.open").toggleClass('open');
    });
    $('a.bibtex').click(function () {
        $(this).parent().parent().find(".bibtex.hidden").toggleClass('open');
        $(this).parent().parent().find(".abstract.hidden.open").toggleClass('open');
    });
    $('a').removeClass('waves-effect waves-light');

    // bootstrap-toc
    if ($('#toc-sidebar').length) {
        var navSelector = "#toc-sidebar";
        var $myNav = $(navSelector);
        Toc.init($myNav);
        $("body").scrollspy({
            target: navSelector,
        });
    }

    // add css to jupyter notebooks
    const cssLink = document.createElement("link");
    cssLink.href = "../css/jupyter.css";
    cssLink.rel = "stylesheet";
    cssLink.type = "text/css";

    let theme = localStorage.getItem("theme");
    if (theme == null || theme == "null") {
        const userPref = window.matchMedia;
        if (userPref && userPref("(prefers-color-scheme: dark)").matches) {
            theme = "dark";
        }
    }

    $('.jupyter-notebook-iframe-container iframe').each(function () {
        $(this).contents().find("head").append(cssLink);

        if (theme == "dark") {
            $(this).bind("load", function () {
                $(this).contents().find("body").attr({
                    "data-jp-theme-light": "false",
                    "data-jp-theme-name": "JupyterLab Dark"
                });
            });
        }
    });
    // trigger popovers
    $('[data-toggle="popover"]').popover({
        trigger: "hover",
    });
});

