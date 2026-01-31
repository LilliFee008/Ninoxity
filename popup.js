document.addEventListener('DOMContentLoaded', () => {

    // CONFIGURATION: Set your deployed domain here
    const DEMO_BASE_URL = 'https://github.com/LilliFee008/Ninoxity.git';

    function openArticle(id) {
        const url = `${DEMO_BASE_URL}?id=${id}`;
        chrome.tabs.create({ url: url });
    }

    document.getElementById('open-article-1').addEventListener('click', () => openArticle('1'));
    document.getElementById('open-article-2').addEventListener('click', () => openArticle('2'));
    document.getElementById('open-article-3').addEventListener('click', () => openArticle('3'));
    document.getElementById('open-article-4').addEventListener('click', () => openArticle('4'));
    document.getElementById('open-article-5').addEventListener('click', () => openArticle('5'));
});
