// 1. Масив з 5-6 турами [cite: 46, 87]
const tours = [
    { id: 1, name: "Вікенд у Парижі", price: 15000 },
    { id: 2, name: "Релакс у Карпатах", price: 4500 },
    { id: 3, name: "Єгипет: All Inclusive", price: 18000 },
    { id: 4, name: "Екскурсійний Рим", price: 16500 },
    { id: 5, name: "Магія Праги", price: 12000 },
    { id: 6, name: "Туреччина: Анталія", price: 19000 }
];

let currentTourPrice = 0; // Змінна для збереження ціни обраного туру

// 2. Функція виведення турів на сторінку [cite: 46, 72]
function renderTours() {
    const container = document.getElementById("tours-container");
    container.innerHTML = ""; // Очищаємо контейнер перед рендером
    
    tours.forEach(tour => {
        const card = document.createElement("div");
        card.className = "tour-card";
        card.innerHTML = `
            <h3>${tour.name}</h3>
            <p>Ціна: <b>${tour.price} грн</b> / особа</p>
            <button onclick="openBooking('${tour.name}', ${tour.price})">Забронювати</button>
        `;
        container.appendChild(card);
    });
}

// 3. Функція відображення форми бронювання 
function openBooking(tourName, tourPrice) {
    currentTourPrice = tourPrice;
    document.getElementById("selected-tour-name").innerText = `Тур: ${tourName} (${tourPrice} грн/особа)`;
    document.getElementById("booking-modal").style.display = "block";
    document.getElementById("total-price").innerText = "0"; // Скидаємо попередню суму
    document.getElementById("people-count").value = 1; // Значення за замовчуванням
}

// 4. Функція розрахунку вартості [cite: 47, 72]
function calculateTotal() {
    const peopleCount = document.getElementById("people-count").value;
    const dateInput = document.getElementById("tour-date").value;
    
    if(!dateInput) {
        alert("Будь ласка, оберіть дату туру!");
        return;
    }
    
    if(peopleCount < 1) {
        alert("Кількість осіб має бути не менше 1!");
        return;
    }

    const totalCost = currentTourPrice * peopleCount;
    document.getElementById("total-price").innerText = totalCost;
}

// Запускаємо рендер турів після завантаження сторінки
window.onload = renderTours;