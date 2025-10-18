window.addEventListener('DOMContentLoaded', function() {
    console.log("Калькулятор стоимости услуги загружен");
    
    const quantityInput = document.getElementById('quantity');
    const serviceTypeRadios = document.querySelectorAll('input[name="serviceType"]');
    const optionsGroup = document.getElementById('options-group');
    const serviceOptionSelect = document.getElementById('serviceOption');
    const propertyGroup = document.getElementById('property-group');
    const servicePropertyCheckbox = document.getElementById('serviceProperty');
    const resultDiv = document.getElementById('result');
    
    // Базовая стоимость для каждого типа услуги
    const basePrices = {
        1: 1000,
        2: 2000,
        3: 3500
    };
    
    // Дополнительные стоимости для опций
    const optionPrices = {
        option1: 0,
        option2: 500,
        option3: 1000
    };
    
    // Дополнительная стоимость для свойства
    const propertyPrice = 800;
    
    updateFormVisibility();
    calculateTotal();
    
    // Обработчики событий
    quantityInput.addEventListener('input', calculateTotal);
    
    serviceTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            updateFormVisibility();
            calculateTotal();
        });
    });
    
    serviceOptionSelect.addEventListener('change', calculateTotal);
    servicePropertyCheckbox.addEventListener('change', calculateTotal);
    
    // Функция для обновления видимости элементов формы
    function updateFormVisibility() {
        const selectedServiceType = document.querySelector('input[name="serviceType"]:checked').value;
        
        serviceOptionSelect.value = 'option1';
        servicePropertyCheckbox.checked = false;
        
        // Управление видимостью элементов в зависимости от типа услуги
        switch(selectedServiceType) {
            case '1':
                optionsGroup.style.display = 'none';
                propertyGroup.style.display = 'none';
                break;
            case '2':
                optionsGroup.style.display = 'block';
                propertyGroup.style.display = 'none';
                break;
            case '3':
                optionsGroup.style.display = 'none';
                propertyGroup.style.display = 'block';
                break;
        }
    }
    
    // Функция для расчета общей стоимости
    function calculateTotal() {
        const quantity = parseInt(quantityInput.value) || 1;
        const selectedServiceType = document.querySelector('input[name="serviceType"]:checked').value;
        
        let total = basePrices[selectedServiceType] * quantity;
        
        if (selectedServiceType === '2') {
            const selectedOption = serviceOptionSelect.value;
            total += optionPrices[selectedOption] * quantity;
        }
        
        if (selectedServiceType === '3' && servicePropertyCheckbox.checked) {
            total += propertyPrice * quantity;
        }
        
        const formattedTotal = total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        
        resultDiv.textContent = `Стоимость: ${formattedTotal} рублей`;
        
        console.log(`Расчет стоимости: ${quantity} × ${basePrices[selectedServiceType]} + дополнительные опции = ${total} руб.`);
    }
});