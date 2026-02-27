// Функция для проверки валидности IMEI
function validateIMEI(imei) {
    // Удаляем все нецифровые символы
    imei = imei.replace(/\D/g, '');
    
    // IMEI должен содержать 14 цифр
    if (imei.length !== 15) {
        return false;
    }
    
    // Проверяем, что все символы - цифры
    if (!/^\d{15}$/.test(imei)) {
        return false;
    }
    
    return true;
}

// Функция для расчета контрольной суммы IMEI (алгоритм Луна)
function calculateLuhnChecksum(imei) {
    let sum = 0;
    
    //1. сложить все цыфры в нечетной позиции
    let sum1 = 0;
    for (let i = 0; i < imei.length; i++) {
        if (i % 2 === 0) {
            sum1 += parseInt(imei[i]);
        }
    }
    
    //2. умножить на 2 все цыфры в четной позиции и сложить
    let sum2 = 0;
    for (let i = 0; i < imei.length; i++) {
        if (i % 2 === 1) {
            if (parseInt(imei[i]) * 2 > 9) {
                sum2 += parseInt(imei[i]) * 2 % 10 + Math.floor(parseInt(imei[i]) * 2 / 10);
            } else {
                sum2 += parseInt(imei[i]) * 2;
            }
        }
    }

    //3. сложить числа шага 1 и 2
    sum = sum1 + sum2;
    
    //4. вычесть из 10 последнюю цифру суммы
    sum = 10 - sum % 10;
    
    //5. если сумма равно 10, то IMEI =0, если нет, то IMEI = сумма
    if (sum === 10) {
        return 0;
    } else {
        return sum;
    }

}

// Функция для проверки IMEI
function checkIMEI() {
    const imeiInput = document.getElementById('imei');
    const errorDiv = document.getElementById('error');
    const resultDiv = document.getElementById('result');
    const checkBtn = document.getElementById('checkBtn');
    
    // Очищаем предыдущие сообщения
    errorDiv.textContent = '';
    resultDiv.style.display = 'none';
    
    let imei = imeiInput.value.trim();
    
    //убрать последний символ из imei

    // Проверяем, что поле не пустое
    if (!imei) {
        errorDiv.textContent = 'Пожалуйста, введите IMEI';
        return;
    }
    
    // Валидация IMEI
    if (!validateIMEI(imei)) {
        errorDiv.textContent = 'IMEI должен содержать ровно 15 цифр';
        return;
    }

    //убрать последний символ из imei
    let imei14 = imei.slice(0, -1);

    //последний символ imei - контрольная сумма
    let imeisum = imei.slice(-1, imei.length);

    try {
        // Рассчитываем контрольную сумму
        const checksum = calculateLuhnChecksum(imei14);
        // Показываем результат
        if (imeisum == checksum){
            //правильно
            resultDiv.style.display = 'block';
            resultDiv.className = 'result valid';
            resultDiv.innerHTML = `
            Введенный IMEI: ${imei}<br>
            Контрольная сумма: ${checksum}
            `;
        }
        else{
            resultDiv.style.display = 'block';
            resultDiv.className = 'result invalid';
            resultDiv.innerHTML = `
            Введенный IMEI: ${imei}<br>
            Правильная контрольная сумма: ${checksum}
            `;
        }
    } catch (error) {
        errorDiv.textContent = 'Ошибка при проверке IMEI: ' + error.message;
    } 

}

// Обработчик при вводе
document.addEventListener('DOMContentLoaded', function() {
    const imeiInput = document.getElementById('imei');
    
    imeiInput.addEventListener('input', function() {
        // Ограничиваем ввод только цифрами
        this.value = this.value.replace(/\D/g, '');
        checkIMEI();
    });
    
    // Обработчик для Enter
    imeiInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkIMEI();
        }
    });
});
