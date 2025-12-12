// Зберігаємо завантажені пости
let allPosts = []; 

// Посилання на елементи DOM
const loadBtn = document.getElementById('loadBtn');
const resultDiv = document.getElementById('result');
const searchInput = document.getElementById('searchInput');

// Скорочуємо текст до 50 символів
function truncateText(text) {
    return text.length > 50 ? text.substring(0, 50) + '...' : text;
}

// Рендеримо таблицю
function renderTable(posts) {
    if (posts.length === 0) {
        resultDiv.innerHTML = '<p class="loading">Не знайдено постів.</p>';
        return;
    }

    const tableHTML = `
        <table>
            <thead>
                <tr>
                    <th style="width:50px;">ID</th>
                    <th style="width:35%;">Заголовок</th>
                    <th>Текст</th>
                </tr>
            </thead>
            <tbody>
                ${posts.map(post => `
                    <tr>
                        <td>${post.id}</td>
                        <td>${post.title}</td>
                        <td>${truncateText(post.body)}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    resultDiv.innerHTML = tableHTML;
}

// Фільтрація по заголовку
function filterPosts() {
    const term = searchInput.value.toLowerCase();
    const filtered = allPosts.filter(post => post.title.toLowerCase().includes(term));
    renderTable(filtered);
}

// Завантаження даних
async function loadData() {
    resultDiv.innerHTML = '<p class="loading">Завантаження постів...</p>';
    loadBtn.disabled = true;

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
        if (!response.ok) throw new Error(`Статус: ${response.status}`);
        allPosts = await response.json();
        renderTable(allPosts);
    } catch (error) {
        resultDiv.innerHTML = `<p class="error">Помилка: ${error.message}</p>`;
    } finally {
        loadBtn.disabled = false;
    }
}

// Події
loadBtn.addEventListener('click', loadData);
searchInput.addEventListener('input', filterPosts);

// Автозавантаження при відкритті сторінки
loadData();
