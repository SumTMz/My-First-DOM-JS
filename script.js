// ใช้ document.getElementById() เพื่อเข้าถึง element ที่มี id="money"
const moneyElement = document.getElementById('money');

// เปลี่ยนข้อความใน element ด้วย .textContent
moneyElement.textContent = 'Money 0';
// เข้าถึงปุ่มที่มี id="button"
const buttonElement = document.getElementById('button');

// สร้างฟังก์ชันที่จะทำงานเมื่อปุ่มถูกกด
function onClick() {
  alert('hello'); // แสดงกล่องข้อความแจ้งเตือน
}

// เชื่อม event "click" ของปุ่มกับฟังก์ชัน onClick
buttonElement.addEventListener('click', onClick);
// ตัวแปรเก็บค่าตัวเลขเริ่มต้น
let number = 0;

// เข้าถึงปุ่มที่มี id="add"
const addElement = document.getElementById('add');

// ฟังก์ชันเมื่อปุ่มถูกกด
function onAdd() {
  // เข้าถึง <p id="number"> เพื่อเปลี่ยนค่าในหน้านั้น
  const numberElement = document.getElementById('number');

  // เพิ่มค่าในตัวแปร number ทีละ 1
  number = number + 1;

  // แสดงค่าล่าสุดกลับไปที่หน้าเว็บ
  numberElement.textContent = number;
}

// ผูกปุ่มให้ทำงานเมื่อถูกคลิก
addElement.addEventListener('click', onAdd);