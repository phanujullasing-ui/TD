console.log("สวัสดี ร้านผ้า TD");

// ไอดี LINE ของร้าน (ถ้าเปลี่ยนไอดี แก้แค่บรรทัดนี้)
const lineId = "@TD3435";

// สร้างลิงก์ LINE ที่พิมพ์ข้อความไว้ให้ลูกค้าแล้ว ลูกค้าแค่กดส่ง
function makeLineLink(message) {
  return "https://line.me/R/oaMessage/" + lineId + "/?" + encodeURIComponent(message);
}

// =========================================================
// 1) ปุ่ม LINE ทั่วหน้าเว็บ
//    ลิงก์ไหนมี data-line-message จะถูกเปลี่ยนเป็นลิงก์ที่มีข้อความเตรียมไว้
// =========================================================
const lineButtons = document.querySelectorAll("[data-line-message]");
lineButtons.forEach(function (link) {
  link.href = makeLineLink(link.dataset.lineMessage);
});

// =========================================================
// 2) การ์ดผ้า (สร้างจากข้อมูลใน fabrics.js)
// =========================================================
const grid = document.querySelector(".fabric-grid");
const countText = document.querySelector(".fabric-count");
const filterButtons = document.querySelectorAll(".filter-btn");

// กลุ่มที่กำลังเลือกอยู่ ("all" = แสดงทั้งหมด)
let currentFilter = "all";

// ข้อความที่จะส่งทาง LINE เมื่อกด "สนใจผ้านี้"
function fabricMessage(fabric) {
  // ถ้าชื่อขึ้นต้นด้วย "ผ้า" อยู่แล้ว ไม่ต้องเติมคำว่า "ผ้า" ซ้ำ
  let fabricName = fabric.name;
  if (fabric.name.startsWith("ผ้า") === false) {
    fabricName = "ผ้า" + fabric.name;
  }
  return "สวัสดีครับ สนใจ" + fabricName + " รหัส " + fabric.code;
}

// สร้างการ์ด 1 ใบ จากผ้า 1 ชนิด
function createCard(fabric) {
  const card = document.createElement("article");
  card.className = "fabric-card";

  // ถ้าลืมใส่ look ในข้อมูล จะใช้สีเรียบ ๆ แทน
  const look = fabric.look || "plain";

  // เปลี่ยน <br> ในสเปกเป็น " · " ให้อ่านง่ายในบรรทัดเดียว
  const spec = fabric.thumb.replace(/<br>/g, " · ");

  card.innerHTML = `
    <div class="fabric-swatch swatch-${look}">
      <span class="fabric-code">${fabric.code}</span>
    </div>
    <div class="fabric-info">
      <h3>${fabric.name}</h3>
      <p class="fabric-spec">${spec}</p>
      <p class="fabric-note">${fabric.note}</p>
      <a class="btn btn-line btn-block" href="${makeLineLink(fabricMessage(fabric))}" target="_blank" rel="noopener">
        สนใจผ้านี้ ทักไลน์
      </a>
    </div>
  `;
  return card;
}

// แสดงการ์ดตามกลุ่มที่เลือก
function showFabrics() {
  if (grid === null) {
    return; // หน้านี้ไม่มีกล่องการ์ด ก็ไม่ต้องทำอะไร
  }

  // เลือกเฉพาะผ้าที่อยู่ในกลุ่มที่กำลังเลือก
  const list = fabrics.filter(function (fabric) {
    return currentFilter === "all" || fabric.group === currentFilter;
  });

  grid.innerHTML = "";
  list.forEach(function (fabric) {
    grid.appendChild(createCard(fabric));
  });

  if (countText !== null) {
    countText.textContent = "แสดง " + list.length + " จาก " + fabrics.length + " ชนิด";
  }
}

// เปลี่ยนกลุ่มที่เลือก แล้วแสดงการ์ดใหม่
function setFilter(name) {
  currentFilter = name;

  // ปุ่มที่ถูกเลือกจะมี aria-pressed="true" (style.css ใช้ค่านี้ทำปุ่มเป็นสีน้ำเงิน)
  filterButtons.forEach(function (button) {
    if (button.dataset.filter === name) {
      button.setAttribute("aria-pressed", "true");
    } else {
      button.setAttribute("aria-pressed", "false");
    }
  });

  showFabrics();
}

// กดปุ่มกรอง
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    setFilter(button.dataset.filter);
  });
});

// กดลิงก์ "ดูผ้าในคอลเลกชันนี้" -> กรองผ้าให้ตรงคอลเลกชัน แล้วเลื่อนลงไปที่ผ้า
const collectionLinks = document.querySelectorAll("[data-collection]");
collectionLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    setFilter(link.dataset.collection);
  });
});

// =========================================================
// 3) ตัวเลขและปีบนหน้าเว็บ
// =========================================================
// จำนวนผ้าทั้งหมด (อัปเดตเองเมื่อเพิ่มผ้าใน fabrics.js)
document.querySelectorAll("[data-fabric-count]").forEach(function (element) {
  element.textContent = fabrics.length;
});

// ปีปัจจุบันใน footer
const yearText = document.getElementById("year");
if (yearText !== null) {
  yearText.textContent = new Date().getFullYear();
}

// เริ่มต้น: แสดงผ้าทั้งหมด
showFabrics();
console.log("มีผ้า", fabrics.length, "ชนิด");
