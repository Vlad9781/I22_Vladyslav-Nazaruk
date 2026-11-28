// Допоміжна перевірка числового введення
function readNumber(message) {
  const input = prompt(message);
  if (input === null) {
    console.log('Введення скасовано');
    return null;
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
    return null;
  }
  return Number(input);
}

// Введіть номер завдання для окремого запуску.
const task = prompt('Номер завдання (1–13):');

// ===== Завдання 1 =====
if (task === '1') {
  const n = readNumber('Введіть ціле число:');
  if (n !== null) {
    if (!Number.isInteger(n)) {
      console.log('Потрібно ввести ціле число');
    } else if (n % 2 === 0) {
      console.log(`Число ${n} парне`);
    } else {
      console.log(`Число ${n} непарне`);
    }
  }
}
// ===== Завдання 2 =====
if (task === '2') {
  const n = readNumber('Введіть число:');
  if (n !== null) {
    if (!Number.isFinite(n)) {
      console.log('Потрібно ввести число');
    } else if (n > 0) {
      console.log(`Число ${n} додатне`);
    } else if (n < 0) {
      console.log(`Число ${n} від’ємне`);
    } else {
      console.log('Це нуль');
    }
  }
}
// ===== Завдання 3 =====
if (task === '3') {
  const a = readNumber('Перше число:');
  const b = readNumber('Друге число:');
  if (a !== null && b !== null) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      console.log('Потрібно ввести числа');
    } else if (a > b) {
      console.log(`Більше число: ${a}`);
    } else if (b > a) {
      console.log(`Більше число: ${b}`);
    } else {
      console.log('Числа рівні');
    }
  }
}
// ===== Завдання 4 =====
if (task === '4') {
  const grade = readNumber('Введіть оцінку:');
  if (grade !== null) {
    if (!Number.isInteger(grade) || grade < 1 || grade > 12) {
      console.log('Оцінка має бути цілим числом від 1 до 12');
    } else if (grade <= 3) {
      console.log('Початковий рівень');
    } else if (grade <= 6) {
      console.log('Середній рівень');
    } else if (grade <= 9) {
      console.log('Достатній рівень');
    } else {
      console.log('Високий рівень');
    }
  }
}
// ===== Завдання 5 =====
if (task === '5') {
  const m = readNumber('Номер місяця:');
  if (m !== null) {
    if (!Number.isInteger(m) || m < 1 || m > 12) {
      console.log('Такого місяця немає');
    } else if (m === 12 || m === 1 || m === 2) {
      console.log('Зима');
    } else if (m >= 3 && m <= 5) {
      console.log('Весна');
    } else if (m >= 6 && m <= 8) {
      console.log('Літо');
    } else if (m >= 9 && m <= 11) {
      console.log('Осінь');
    }
  }
}
// ===== Завдання 6 =====
if (task === '6') {
  const t = readNumber('Температура:');
  if (t !== null) {
    if (!Number.isFinite(t)) {
      console.log('Потрібно ввести число');
    } else if (t < -10) {
      console.log('Дуже холодно, краще залишитися вдома');
    } else if (t <= 0) {
      console.log('Зимова куртка, шапка й рукавиці');
    } else if (t <= 10) {
      console.log('Демісезонна куртка');
    } else if (t <= 20) {
      console.log('Светр або вітровка');
    } else {
      console.log('Футболка');
    }
  }
}
// ===== Завдання 7 =====
if (task === '7') {
  const year = readNumber('Введіть рік:');
  if (year !== null) {
    if (!Number.isInteger(year) || year <= 0) {
      console.log('Рік має бути додатним цілим числом');
    } else {
      const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
      console.log(`${year} — ${isLeap ? 'високосний' : 'звичайний'} рік`);
    }
  }
}
// ===== Завдання 8 =====
if (task === '8') {
  const age = readNumber('Введіть вік:');
  if (age !== null) {
    if (!Number.isInteger(age) || age < 0) {
      console.log('Некоректний вік');
    } else {
      const isWeekend = confirm('Сьогодні вихідний?');
      const isStudent = confirm('Ви студент?');
      let price = isWeekend ? 200 : 150;
      if (age < 6) {
        price = 0;
      } else if ((age >= 6 && age <= 17) || age >= 60) {
        price *= 0.7;
      } else if (isStudent) {
        price *= 0.8;
      }
      console.log(`Ціна: ${price.toFixed(2)} грн`);
    }
  }
}
// ===== Завдання 9 =====
if (task === '9') {
  const login = 'student';
  const password = 'js2026';
  const input = prompt('Логін:');
  if (input === null) {
    console.log('Вхід скасовано');
  } else if (input.trim() === '') {
    console.log('Логін не може бути порожнім');
  } else if (input.trim().toLowerCase() !== login) {
    console.log('Користувача не знайдено');
  } else {
    const pass = prompt('Пароль:');
    if (pass === null) {
      console.log('Вхід скасовано');
    } else if (pass === password) {
      console.log('Вітаємо, student!');
    } else {
      console.log('Неправильний пароль');
    }
  }
}
// ===== Завдання 10 =====
if (task === '10') {
  const a = readNumber('Сторона a:');
  const b = readNumber('Сторона b:');
  const c = readNumber('Сторона c:');
  if (a !== null && b !== null && c !== null) {
    if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) || a <= 0 || b <= 0 || c <= 0) {
      console.log('Сторони мають бути додатними числами');
    } else if (a >= b + c || b >= a + c || c >= a + b) {
      console.log('Трикутник з такими сторонами не існує');
    } else {
      let type;
      if (a === b && b === c) {
        type = 'Рівносторонній';
      } else if (a === b || a === c || b === c) {
        type = 'Рівнобедрений';
      } else {
        type = 'Різносторонній';
      }
      const isRight = a ** 2 === b ** 2 + c ** 2 || b ** 2 === a ** 2 + c ** 2 || c ** 2 === a ** 2 + b ** 2;
      console.log(`${type} трикутник${isRight ? ', прямокутний' : ''}`);
    }
  }
}
// ===== Завдання 11 =====
if (task === '11') {
  const n = readNumber('Кількість товарів:');
  const sum = readNumber('Сума замовлення:');
  if (n !== null && sum !== null) {
    if (!Number.isInteger(n) || n < 0 || !Number.isFinite(sum) || sum < 0) {
      console.log('Некоректна кількість або сума');
    } else {
      let word;
      if (n % 10 === 1 && n % 100 !== 11) {
        word = 'товар';
      } else if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) {
        word = 'товари';
      } else {
        word = 'товарів';
      }
      console.log(`У кошику ${n} ${word}`);
      console.log(`Доставка: ${sum >= 1000 ? 'безкоштовна' : '80 грн'}`);
    }
  }
}
// ===== Завдання 12 =====
if (task === '12') {
  // а) Діапазон потребує двох порівнянь через &&.
  const age = 75;
  if (age >= 18 && age <= 60) {
    console.log('Робочий вік');
  }
  // б) = присвоює значення, === порівнює.
  let role = 'user';
  if (role === 'admin') {
    console.log('Панель адміністратора');
  }
  // в) Нуль є falsy, але є коректною кількістю.
  const count = 0;
  if (Number.isInteger(count) && count >= 0) {
    console.log(`На складі: ${count}`);
  } else {
    console.log('Кількість не вказано');
  }
  // г) Без дужок лише перша інструкція залежить від if.
  const isAdmin = false;
  if (isAdmin) {
    console.log('Доступ дозволено');
    console.log('Усі записи видалено');
  }
  // ґ) Спочатку перевіряємо найбільший поріг.
  const score = 95;
  if (score >= 90) {
    console.log('Відмінно');
  } else if (score >= 75) {
    console.log('Добре');
  } else if (score >= 60) {
    console.log('Задовільно');
  }
  // д) Number повертає число, тому порівнюємо з числом 5.
  const answer = readNumber('Скільки буде 2 + 3?');
  if (answer === 5) {
    console.log('Правильно!');
  } else if (answer !== null && !Number.isFinite(answer)) {
    console.log('Потрібно ввести число');
  }
}
// ===== Завдання 13 =====
if (task === '13') {
  let age = 17;
  let hasTicket = true;
  console.log('а:', !(age >= 18 && hasTicket), age < 18 || !hasTicket);
  age = 20;
  console.log('а:', !(age >= 18 && hasTicket), age < 18 || !hasTicket);
  let isWeekend = false;
  let isHoliday = false;
  console.log('б:', !(isWeekend || isHoliday), !isWeekend && !isHoliday);
  isHoliday = true;
  console.log('б:', !(isWeekend || isHoliday), !isWeekend && !isHoliday);
  let x = 5;
  console.log('в:', !(x > 0 && x < 10), x <= 0 || x >= 10);
  x = 10;
  console.log('в:', !(x > 0 && x < 10), x <= 0 || x >= 10);
  const user = { age: 20, balance: 500, isBlocked: false };
  const price = 300;
  const isAdult = user.age >= 18;
  const canAfford = user.balance >= price;
  const isActive = !user.isBlocked;
  if (isAdult && canAfford && isActive) {
    console.log('Можна купити');
  }
}
