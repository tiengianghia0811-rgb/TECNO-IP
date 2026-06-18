// ==========================================
// 1. TÍNH NĂNG GIỎ HÀNG (CART)
// ==========================================
let cart = [];
let totalPrice = 0;

function add(name, price) {
    // Thêm vào mảng giỏ hàng
    cart.push({ name, price });
    totalPrice += price;
    
    // Cập nhật giao diện
    updateCartUI();
    alert(`Đã thêm thành công [${name}] vào giỏ hàng!`);
}

function updateCartUI() {
    const itemsList = document.getElementById('items');
    const totalEl = document.getElementById('total');
    
    // Tìm tất cả các thẻ có class="count" để cập nhật số lượng
    const countSpans = document.querySelectorAll('.count');

    // Làm sạch danh sách hiển thị
    itemsList.innerHTML = '';
    
    // Đổ dữ liệu từ mảng vào HTML
    cart.forEach(item => {
        let li = document.createElement('li');
        li.innerHTML = `<span>${item.name}</span> <b>${item.price.toLocaleString('vi-VN')} đ</b>`;
        itemsList.appendChild(li);
    });

    // Cập nhật tổng tiền và số lượng
    countSpans.forEach(span => span.innerText = cart.length);
    totalEl.innerText = totalPrice.toLocaleString('vi-VN') + ' đ';
}

function cancelCart() {
    if (cart.length === 0) {
        alert("Giỏ hàng của bạn đang trống!");
        return;
    }
    if(confirm('Bạn có chắc chắn muốn hủy toàn bộ giỏ hàng không?')) {
        cart = [];
        totalPrice = 0;
        updateCartUI();
    }
}

function pay() {
    if (cart.length === 0) {
        alert('Giỏ hàng trống! Vui lòng chọn sản phẩm trước khi thanh toán.');
        return;
    }
    alert(`Thanh toán thành công! Tổng số tiền là: ${totalPrice.toLocaleString('vi-VN')} đ.\nCảm ơn bạn đã mua sắm tại TECNO-IP!`);
    cart = [];
    totalPrice = 0;
    updateCartUI();
}

function toggleCart() {
    // Tự động cuộn trang xuống khu vực Giỏ Hàng khi bấm vào icon giỏ hàng trên Header
    document.getElementById('cartSection').scrollIntoView({ behavior: 'smooth' });
}

// ==========================================
// 2. TÍNH NĂNG TÌM KIẾM SẢN PHẨM (SEARCH)
// ==========================================
function searchProduct() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let cards = document.querySelectorAll('.product-card');

    cards.forEach(card => {
        // Lấy tên điện thoại từ thẻ <h3>
        let title = card.querySelector('h3').innerText.toLowerCase();
        
        // Nếu tên chứa từ khóa tìm kiếm thì hiện, ngược lại thì ẩn
        if (title.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// ==========================================
// 3. TÍNH NĂNG BANNER TRƯỢT (SLIDER)
// ==========================================
let slideIndex = 0;
const wrapper = document.getElementById('bannerWrapper');
let slides = [];
let dots = [];

// Chờ HTML load xong mới chạy lệnh tìm ảnh
document.addEventListener("DOMContentLoaded", function() {
    slides = document.querySelectorAll('.banner-wrapper img');
    dots = document.querySelectorAll('.dot');
    
    // Tự động chuyển slide mỗi 5 giây
    setInterval(() => { moveSlide(1); }, 5000);
});

function showSlide(index) {
    if (!wrapper || slides.length === 0) return;
    
    // Xử lý vòng lặp nếu vượt quá số lượng ảnh
    if (index >= slides.length) slideIndex = 0;
    if (index < 0) slideIndex = slides.length - 1;

    // Trượt banner (mỗi ảnh chiếm 100% chiều rộng)
    wrapper.style.transform = `translateX(-${slideIndex * 100}%)`;

    // Cập nhật các dấu chấm (dots)
    dots.forEach(dot => dot.classList.remove('active'));
    if(dots[slideIndex]) dots[slideIndex].classList.add('active');
}

function moveSlide(step) {
    slideIndex += step;
    showSlide(slideIndex);
}

function currentSlide(index) {
    slideIndex = index;
    showSlide(slideIndex);
}