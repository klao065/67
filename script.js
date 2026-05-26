document.addEventListener('DOMContentLoaded', () => {

    console.log("%cระบบเชื่อมต่อสำเร็จ! ฝนเลข 67 พร้อมทำงานแล้วจ้า", "color: green; font-size: 16px; font-weight: bold;");

    // --- 1. ฟังก์ชันคลิก เปิด-ปิด กล่องนโยบาย (หน้าหลัก) ---
    const developButton = document.getElementById('develop_button');
    const box6 = document.getElementById('box6');
    const careButton = document.getElementById('care_button');
    const box7 = document.getElementById('box7');

    if (developButton && box6) {
        developButton.addEventListener('click', () => {
            box6.classList.toggle('hidden');
        });
    }

    if (careButton && box7) {
        careButton.addEventListener('click', () => {
            box7.classList.toggle('hidden');
        });
    }

    // --- 2. ระบบสลับหน้าเว็บ (Navbar) ---
    const navMain = document.getElementById('nav-main');
    const navList = document.getElementById('nav-list');
    const navSlogan = document.getElementById('nav-slogan');
    const navPolicy = document.getElementById('nav-policy');

    const mainPage = document.getElementById('main-page');
    const listPage = document.getElementById('list-page');

    // ฟังก์ชันเคลียร์คลาส active บนเมนูทั้งหมด
    function clearActiveNav() {
        [navMain, navList, navSlogan, navPolicy].forEach(nav => {
            if(nav) nav.classList.remove('active');
        });
    }

    // คลิกเมนู "หน้าหลัก"
    if (navMain) {
        navMain.addEventListener('click', (e) => {
            e.preventDefault(); 
            clearActiveNav();
            navMain.classList.add('active');
            mainPage.classList.remove('hidden');
            listPage.classList.add('hidden');
        });
    }

    // คลิกเมนู "รายชื่อสมาชิก"
    if (navList) {
        navList.addEventListener('click', (e) => {
            e.preventDefault(); 
            clearActiveNav();
            navList.classList.add('active');
            listPage.classList.remove('hidden');
            mainPage.classList.add('hidden');
        });
    }

    // คลิกเมนู "สโลแกน" และ "นโยบาย" (วิ่งไปหน้าหลักและเปิดกล่องอัตโนมัติ)
    if (navSlogan) {
        navSlogan.addEventListener('click', (e) => {
            e.preventDefault();
            clearActiveNav();
            navSlogan.classList.add('active');
            mainPage.classList.remove('hidden');
            listPage.classList.add('hidden');
            // ทำการเปิดกล่องนโยบายเบอร์ 6 (พัฒนา) โชว์ให้เห็นสโลแกน/รายการพัฒนา
            if(box6) box6.classList.remove('hidden');
        });
    }

    if (navPolicy) {
        navPolicy.addEventListener('click', (e) => {
            e.preventDefault();
            clearActiveNav();
            navPolicy.classList.add('active');
            mainPage.classList.remove('hidden');
            listPage.classList.add('hidden');
            // ทำการเปิดกล่องนโยบายเบอร์ 7 (ใส่ใจ) โชว์นโยบายทันที
            if(box7) box7.classList.remove('hidden');
        });
    }


    // --- 3. ฟังก์ชันสร้างเอฟเฟกต์ฝนเลข 67 ---
    function createRainEffect() {
        const rainContainer = document.createElement('div');
        rainContainer.id = 'rain-container';
        document.body.appendChild(rainContainer);

        setInterval(() => {
            const drop = document.createElement('div');
            drop.classList.add('rain-drop');
            drop.innerText = '67';

            drop.style.left = Math.random() * 100 + 'vw';
            
            const fontSize = Math.random() * 18 + 14; // ขนาดกำลังน่ารัก 14px - 32px
            drop.style.fontSize = fontSize + 'px';

            drop.style.opacity = Math.random() * 0.25 + 0.08; // ความโปร่งใสจางๆ ไม่รบกวนสายตา

            const fallDuration = Math.random() * 3 + 3; // เวลาตกสุ่ม 3 - 6 วินาที
            drop.style.animationDuration = fallDuration + 's';

            rainContainer.appendChild(drop);

            setTimeout(() => {
                drop.remove();
            }, fallDuration * 1000);

        }, 180); // สุ่มเกิดใหม่ทุกๆ 180 มิลลิวินาที
    }

    // เรียกใช้งานเอฟเฟกต์ฝนตกทันทีเมื่อโหลดหน้าเว็บ
    createRainEffect();
});