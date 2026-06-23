function calculateValuation() {
    // Получаем значения из полей ввода
    const sharePercent = parseFloat(document.getElementById('sharePercent').value);
    const purchasePrice = parseFloat(document.getElementById('purchasePrice').value);

    // Валидация входных данных
    if (!sharePercent || !purchasePrice || sharePercent <= 0 || purchasePrice <= 0) {
        alert('Пожалуйста, введите корректные значения');
        return;
    }

    if (sharePercent > 100) {
        alert('Доля не может быть больше 100%');
        return;
    }

    // Расчеты
    // Формула: Если X% стоит Y млн, то 100% стоит (Y * 100) / X
    const companyValuation = (purchasePrice * 100) / sharePercent;
    const onePercentValue = companyValuation / 100;
    const yourShareValue = purchasePrice;
    const pricePerPercent = purchasePrice / sharePercent;

    // Форматирование чисел с 2 знаками после запятой
    const format = (num) => num.toFixed(2);

    // Вывод результатов
    document.getElementById('companyValuation').textContent = format(companyValuation);
    document.getElementById('onePercentValue').textContent = format(onePercentValue);
    document.getElementById('yourShareValue').textContent = format(yourShareValue);
    document.getElementById('pricePerPercent').textContent = format(pricePerPercent);

    // Показываем блок с результатами
    document.getElementById('results').style.display = 'block';
}

// Позволяем нажимать Enter для расчета
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                calculateValuation();
            }
        });
    });
});