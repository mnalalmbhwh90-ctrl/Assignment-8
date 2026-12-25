 let currentOperand = '0';
        let previousOperand = '';
        let operation = undefined;
        let shouldResetScreen = false;

        const currentDisplay = document.getElementById('current-operand');
        const previousDisplay = document.getElementById('previous-operand');

        // تحديث الشاشة
        function updateDisplay() {
            currentDisplay.innerText = currentOperand;
            if (operation != null) {
                previousDisplay.innerText = `${previousOperand} ${operation}`;
            } else {
                previousDisplay.innerText = '';
            }
        }

        // إضافة رقم أو نقطة عشرية
        function appendNumber(number) {
            if (shouldResetScreen) {
                currentOperand = '';
                shouldResetScreen = false;
            }
            if (number === '.' && currentOperand.includes('.')) return;
            if (currentOperand === '0' && number !== '.') {
                currentOperand = number;
            } else if (currentOperand === '' && number === '.') {
                currentOperand = '0.';
            } else {
                currentOperand += number;
            }
            updateDisplay();
        }

        // اختيار العملية الحسابية
        function chooseOperation(op) {
            if (currentOperand === '') return;
            if (previousOperand !== '') {
                compute();
            }
            operation = op;
            previousOperand = currentOperand;
            currentOperand = '';
            updateDisplay();
        }

        // حساب النسبة المئوية
        function appendPercent() {
            if (currentOperand === '' || currentOperand === '0') return;
            currentOperand = (parseFloat(currentOperand) / 100).toString();
            updateDisplay();
        }

        // تنفيذ الحساب
        function compute() {
            let computation;
            const prev = parseFloat(previousOperand);
            const current = parseFloat(currentOperand);
            if (isNaN(prev) || isNaN(current)) return;

            switch (operation) {
                case '+':
                    computation = prev + current;
                    break;
                case '-':
                    computation = prev - current;
                    break;
                case '×':
                    computation = prev * current;
يُرجى استخدام الرمز البرمجي بحذر.
break;
case '÷':
if (current === 0) {
alert("لا يمكن القسمة على صفر!");
clearAll();
return;
}
computation = prev / current;
break;
default:
return;
}
// تقريب الأرقام العشرية الطويلة
currentOperand = Math.round(computation * 100000000) / 100000000;
currentOperand = currentOperand.toString();
operation = undefined;
previousOperand = '';
shouldResetScreen = true;
updateDisplay();
}
// مسح الكل (C)
function clearAll() {
currentOperand = '0';
previousOperand = '';
operation = undefined;
updateDisplay();
}
// حذف آخر رقم (Backspace)
function deleteLast() {
if (shouldResetScreen) {
clearAll();
return;
}
if (currentOperand.length === 1 || (currentOperand.length === 2 && currentOperand.startsWith('-'))) {
currentOperand = '0';
} else {
currentOperand = currentOperand.slice(0, -1);
}
updateDisplay();
}
// ربط اختصارات لوحة المفاتيح
document.addEventListener('keydown', (e) => {
if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
if (e.key === '.') appendNumber('.');
if (e.key === '+') chooseOperation('+');
if (e.key === '-') chooseOperation('-');
if (e.key === '*') chooseOperation('×');
if (e.key === '/') {
e.preventDefault(); // لمنع فتح البحث السريع في بعض المتصفحات
chooseOperation('÷');
}
if (e.key === '%') appendPercent();
if (e.key === 'Enter' || e.key === '=') {
e.preventDefault();
compute();
}
if (e.key === 'Backspace') deleteLast();
if (e.key === 'Escape') clearAll();
});
