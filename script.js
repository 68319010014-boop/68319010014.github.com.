let slideIndex = 1;
showSlides(slideIndex);

// ฟังก์ชันเมื่อผู้ใช้กดปุ่มลูกศร (ถัดไป/ย้อนกลับ)
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// ฟังก์ชันเมื่อผู้ใช้กดเลือกจากจุดกลมๆ (Dots)
function currentSlide(n) {
    showSlides(slideIndex = n);
}

// ฟังก์ชันหลักที่ใช้ในการสลับและแสดงหน้าสไลด์
function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    
    // วนลูปกลับไปสไลด์แรกถ้าเลยสไลด์สุดท้าย
    if (n > slides.length) { 
        slideIndex = 1; 
    }    
    // วนลูปไปสไลด์สุดท้ายถ้ากดถอยหลังจากสไลด์แรก
    if (n < 1) { 
        slideIndex = slides.length; 
    }
    
    // ซ่อนสไลด์ทั้งหมดก่อน
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    
    // เอาสถานะ active ออกจากปุ่ม Dots ทั้งหมด
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    // เปิดการแสดงผลสไลด์ปัจจุบัน และเติมสถานะ active ให้ปุ่ม Dot ที่ตรงกัน
    slides[slideIndex-1].style.display = "block";  
    dots[slideIndex-1].className += " active";
}