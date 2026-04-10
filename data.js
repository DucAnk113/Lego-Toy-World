// --- DANH SÁCH 50 SẢN PHẨM KHÁC NHAU ---
const img1 = "image/Đồ Chơi Lắp Ráp Trạm Cứu Hỏa Trung Tâm.jpg";
const img2 = "image/Siêu Xe Thể Thao McLaren Senna GTR.jpg";
const img3 = "image/Thùng Gạch Trung Lắp Ráp Sáng Tạo.jpg";
const img4 = "image/Rồng Thần Lửa Của Kai - Đồ Chơi Chiến Đấu.png";
const img5 = "image/Đồ Chơi Lắp Ráp Quán Cà Phê Thú Cưng Đáng Yêu.png";
const img6 = "image/Mô Hình Tàu Chiến Millennium Falcon Huyền Thoại.png";
const img7 = "image/Mô Hình Kiến Trúc Tháp Eiffel Paris Tuyệt Đẹp.png";
const img8 = "image/Đồ Chơi Lắp Ráp 3 Trong 1 Khủng Long Bạo Chúa T-Rex.png";
const img9 = "image/Police Station Set.jpg";
const img10 = "image/Hospital Rescue.jpg";
const img11 = "image/Bugatti Chiron.jpg";
const img12 = "image/Lamborghini Sián FKP 37.png";
const img13 = "image/Ferrari Daytona SP3.png";
const img14 = "image/X-Wing Starfighter.jpg";
const img15 = "image/TIE Fighter.png";
const img16 = "image/Death Star.png";
const img17 = "image/Hogwarts Express.jpg";
const img18 = "image/Diagon Alley.jpg";
const img19 = "image/Taj Mahal.jpg";
const img20 = "image/Statue of Liberty.jpg";
const img21 = "image/Central Perk Cafe.jpg";
const img22 = "image/The Globe.png";
const img23 = "image/Tree House.jpg";
const img24 = "image/Grand Piano.jpg";
const img25 = "image/Nintendo Entertainment System.jpg";
const img26 = "image/Bowser's Airship.jpg";
const img27 = "image/Daily Bugle.jpg";
const img28 = "image/Sanctum Sanctorum.jpg";
const img29 = "image/1989 Batmobile.jpg";
const img30 = "image/1989 Batwing.jpg";
const img31 = "image/Aston Martin DB5.jpg";
const img32 = "image/Ford Mustang.jpg";
const img33 = "image/Volkswagen Beetle.png";
const img34 = "image/Porsche 911.jpg";
const img35 = "image/Ghostbusters ECTO-1.jpg";
const img36 = "image/Back to the Future Time Machine.jpg";
const img37 = "image/Apollo 11 Lunar Lander.jpg";
const img38 = "image/NASA Apollo Saturn V.jpg";
const img39 = "image/International Space Station.jpg";
const img40 = "image/Space Shuttle Discovery.png";
const img41 = "image/Ninjago City Gardens.png";
const img42 = "image/Destiny's Bounty.png";
const img43 = "image/Friendship House.jpg";
const img44 = "image/Heartlake City Resort.jpg";
const img45 = "image/Pirate Ship.jpg";
const img46 = "image/Roller Coaster.jpeg";
const img47 = "image/Ferris Wheel.png";
const img48 = "image/Haunted House.jpg";
const img49 = "image/Boutique Hotel.png";
const img50 = "image/Bookshop.jpg";

const products = [
    { id: "p1", name: "Downtown Fire Brigade", brand: "LEGO CITY", price: 1599000, oldPrice: 1999000, discount: "-20%", image: img1, thumbnails: [img1], desc: "Protect the city!", specs: { age: "6+", gender: "Boy", origin: "Denmark", pieces: 943 }, rating: 4.8, reviews: 15 },
    { id: "p2", name: "McLaren Senna GTR", brand: "LEGO TECHNIC", price: 1269000, oldPrice: 1499000, discount: "-15%", image: img2, thumbnails: [img2], desc: "Build your own McLaren.", specs: { age: "12+", gender: "Unisex", origin: "Denmark", pieces: 830 }, rating: 4.9, reviews: 42 },
    { id: "p3", name: "Creative Medium Brick Box", brand: "LEGO CLASSIC", price: 899000, oldPrice: null, discount: null, image: img3, thumbnails: [img3], desc: "Unleash your imagination.", specs: { age: "4+", gender: "Unisex", origin: "Hungary", pieces: 484 }, rating: 5.0, reviews: 112 },
    { id: "p4", name: "Kai's Fire Dragon", brand: "LEGO NINJAGO", price: 699000, oldPrice: 999000, discount: "-30%", image: img4, thumbnails: [img4], desc: "Help Kai battle!", specs: { age: "8+", gender: "Boy", origin: "Denmark", pieces: 563 }, rating: 4.7, reviews: 89 },
    { id: "p5", name: "Adorable Pet Café", brand: "LEGO FRIENDS", price: 799000, oldPrice: null, discount: null, image: img5, thumbnails: [img5], desc: "Hang out with friends.", specs: { age: "6+", gender: "Girl", origin: "Denmark", pieces: 346 }, rating: 4.9, reviews: 104 },
    { id: "p6", name: "Millennium Falcon", brand: "LEGO STAR WARS", price: 4499000, oldPrice: 4999000, discount: "-10%", image: img6, thumbnails: [img6], desc: "Travel the galaxy!", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 7541 }, rating: 5.0, reviews: 320 },
    { id: "p7", name: "Eiffel Tower Architecture", brand: "LEGO ARCHITECTURE", price: 3299000, oldPrice: null, discount: null, image: img7, thumbnails: [img7], desc: "Capture Paris.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 10001 }, rating: 4.9, reviews: 156 },
    { id: "p8", name: "3-in-1 T-Rex Dinosaur", brand: "LEGO CREATOR", price: 449000, oldPrice: 599000, discount: "-25%", image: img8, thumbnails: [img8], desc: "Roar! Build a terrifying T-Rex.", specs: { age: "7+", gender: "Boy", origin: "Denmark", pieces: 174 }, rating: 4.6, reviews: 67 },
    { id: "p9", name: "Police Station Set", brand: "LEGO CITY", price: 1750000, oldPrice: 2000000, discount: "-12%", image: img9, thumbnails: [img9], desc: "Catch the bad guys.", specs: { age: "6+", gender: "Boy", origin: "Denmark", pieces: 668 }, rating: 4.5, reviews: 88 },
    { id: "p10", name: "Hospital Rescue", brand: "LEGO CITY", price: 2100000, oldPrice: null, discount: null, image: img10, thumbnails: [img10], desc: "Save lives every day.", specs: { age: "7+", gender: "Unisex", origin: "Denmark", pieces: 816 }, rating: 4.8, reviews: 45 },
    { id: "p11", name: "Bugatti Chiron", brand: "LEGO TECHNIC", price: 8500000, oldPrice: 9500000, discount: "-10%", image: img11, thumbnails: [img11], desc: "Ultimate engineering.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 3599 }, rating: 5.0, reviews: 520 },
    { id: "p12", name: "Lamborghini Sián FKP 37", brand: "LEGO TECHNIC", price: 9200000, oldPrice: 9900000, discount: "-7%", image: img12, thumbnails: [img12], desc: "Experience the unmistakable power.", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 3696 }, rating: 4.9, reviews: 310 },
    { id: "p13", name: "Ferrari Daytona SP3", brand: "LEGO TECHNIC", price: 9999000, oldPrice: null, discount: null, image: img13, thumbnails: [img13], desc: "Welcome to the drive of your life.", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 3778 }, rating: 4.9, reviews: 205 },
    { id: "p14", name: "X-Wing Starfighter", brand: "LEGO STAR WARS", price: 1350000, oldPrice: 1550000, discount: "-12%", image: img14, thumbnails: [img14], desc: "Join the rebellion.", specs: { age: "9+", gender: "Boy", origin: "Denmark", pieces: 474 }, rating: 4.7, reviews: 150 },
    { id: "p15", name: "TIE Fighter", brand: "LEGO STAR WARS", price: 1100000, oldPrice: null, discount: null, image: img15, thumbnails: [img15], desc: "Rule the galaxy.", specs: { age: "8+", gender: "Boy", origin: "Denmark", pieces: 432 }, rating: 4.6, reviews: 90 },
    { id: "p16", name: "Death Star", brand: "LEGO STAR WARS", price: 12500000, oldPrice: 14000000, discount: "-10%", image: img16, thumbnails: [img16], desc: "That's no moon.", specs: { age: "14+", gender: "Unisex", origin: "Denmark", pieces: 4016 }, rating: 4.9, reviews: 850 },
    { id: "p17", name: "Hogwarts Express", brand: "LEGO HARRY POTTER", price: 2300000, oldPrice: null, discount: null, image: img17, thumbnails: [img17], desc: "All aboard to Hogwarts.", specs: { age: "8+", gender: "Unisex", origin: "Denmark", pieces: 801 }, rating: 4.8, reviews: 340 },
    { id: "p18", name: "Diagon Alley", brand: "LEGO HARRY POTTER", price: 10500000, oldPrice: 11500000, discount: "-8%", image: img18, thumbnails: [img18], desc: "Discover the magic.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 5544 }, rating: 5.0, reviews: 620 },
    { id: "p19", name: "Taj Mahal", brand: "LEGO ARCHITECTURE", price: 3450000, oldPrice: 3800000, discount: "-9%", image: img19, thumbnails: [img19], desc: "A wonder of the world.", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 2022 }, rating: 4.8, reviews: 112 },
    { id: "p20", name: "Statue of Liberty", brand: "LEGO ARCHITECTURE", price: 2890000, oldPrice: null, discount: null, image: img20, thumbnails: [img20], desc: "Symbol of freedom.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 1685 }, rating: 4.7, reviews: 89 },
    { id: "p21", name: "Central Perk Cafe", brand: "LEGO IDEAS", price: 1850000, oldPrice: 2100000, discount: "-11%", image: img21, thumbnails: [img21], desc: "Could this BE any more fun?", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 1070 }, rating: 4.9, reviews: 450 },
    { id: "p22", name: "The Globe", brand: "LEGO IDEAS", price: 5490000, oldPrice: null, discount: null, image: img22, thumbnails: [img22], desc: "Spin the world.", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 2585 }, rating: 4.8, reviews: 130 },
    { id: "p23", name: "Tree House", brand: "LEGO IDEAS", price: 5800000, oldPrice: 6500000, discount: "-10%", image: img23, thumbnails: [img23], desc: "Return to nature.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 3036 }, rating: 4.9, reviews: 315 },
    { id: "p24", name: "Grand Piano", brand: "LEGO IDEAS", price: 9500000, oldPrice: null, discount: null, image: img24, thumbnails: [img24], desc: "Play a masterpiece.", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 3662 }, rating: 5.0, reviews: 220 },
    { id: "p25", name: "Nintendo Entertainment System", brand: "LEGO SUPER MARIO", price: 6200000, oldPrice: 6800000, discount: "-8%", image: img25, thumbnails: [img25], desc: "Level up your nostalgia.", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 2646 }, rating: 4.9, reviews: 380 },
    { id: "p26", name: "Bowser's Airship", brand: "LEGO SUPER MARIO", price: 2900000, oldPrice: null, discount: null, image: img26, thumbnails: [img26], desc: "Take to the skies.", specs: { age: "8+", gender: "Boy", origin: "Denmark", pieces: 1152 }, rating: 4.6, reviews: 95 },
    { id: "p27", name: "Daily Bugle", brand: "LEGO MARVEL", price: 8200000, oldPrice: 8900000, discount: "-7%", image: img27, thumbnails: [img27], desc: "Get me pictures of Spider-Man!", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 3772 }, rating: 4.9, reviews: 410 },
    { id: "p28", name: "Sanctum Sanctorum", brand: "LEGO MARVEL", price: 6100000, oldPrice: null, discount: null, image: img28, thumbnails: [img28], desc: "Master the mystic arts.", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 2708 }, rating: 4.8, reviews: 250 },
    { id: "p29", name: "1989 Batmobile", brand: "LEGO DC", price: 6500000, oldPrice: 7200000, discount: "-9%", image: img29, thumbnails: [img29], desc: "I am Batman.", specs: { age: "16+", gender: "Boy", origin: "Denmark", pieces: 3306 }, rating: 4.9, reviews: 340 },
    { id: "p30", name: "1989 Batwing", brand: "LEGO DC", price: 5500000, oldPrice: null, discount: null, image: img30, thumbnails: [img30], desc: "Fly over Gotham.", specs: { age: "18+", gender: "Boy", origin: "Denmark", pieces: 2363 }, rating: 4.8, reviews: 210 },
    { id: "p31", name: "Aston Martin DB5", brand: "LEGO CREATOR EXPERT", price: 4200000, oldPrice: 4800000, discount: "-12%", image: img31, thumbnails: [img31], desc: "The name is Bond.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 1295 }, rating: 4.7, reviews: 180 },
    { id: "p32", name: "Ford Mustang", brand: "LEGO CREATOR EXPERT", price: 3990000, oldPrice: null, discount: null, image: img32, thumbnails: [img32], desc: "American Muscle.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 1471 }, rating: 4.9, reviews: 290 },
    { id: "p33", name: "Volkswagen Beetle", brand: "LEGO CREATOR EXPERT", price: 2500000, oldPrice: 2800000, discount: "-10%", image: img33, thumbnails: [img33], desc: "Surf's up!", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 1167 }, rating: 4.6, reviews: 140 },
    { id: "p34", name: "Porsche 911", brand: "LEGO CREATOR EXPERT", price: 4100000, oldPrice: null, discount: null, image: img34, thumbnails: [img34], desc: "Classic design.", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 1458 }, rating: 4.8, reviews: 210 },
    { id: "p35", name: "Ghostbusters ECTO-1", brand: "LEGO CREATOR EXPERT", price: 5200000, oldPrice: 5800000, discount: "-10%", image: img35, thumbnails: [img35], desc: "Who you gonna call?", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 2352 }, rating: 4.9, reviews: 360 },
    { id: "p36", name: "Back to the Future Time Machine", brand: "LEGO ICONS", price: 4800000, oldPrice: null, discount: null, image: img36, thumbnails: [img36], desc: "Great Scott!", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 1872 }, rating: 5.0, reviews: 500 },
    { id: "p37", name: "Apollo 11 Lunar Lander", brand: "LEGO CREATOR EXPERT", price: 2900000, oldPrice: 3200000, discount: "-9%", image: img37, thumbnails: [img37], desc: "One giant leap.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 1087 }, rating: 4.8, reviews: 240 },
    { id: "p38", name: "NASA Apollo Saturn V", brand: "LEGO IDEAS", price: 3400000, oldPrice: null, discount: null, image: img38, thumbnails: [img38], desc: "Blast off!", specs: { age: "14+", gender: "Unisex", origin: "Denmark", pieces: 1969 }, rating: 4.9, reviews: 410 },
    { id: "p39", name: "International Space Station", brand: "LEGO IDEAS", price: 2100000, oldPrice: 2500000, discount: "-16%", image: img39, thumbnails: [img39], desc: "Orbit the Earth.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 864 }, rating: 4.7, reviews: 180 },
    { id: "p40", name: "Space Shuttle Discovery", brand: "LEGO ICONS", price: 5400000, oldPrice: null, discount: null, image: img40, thumbnails: [img40], desc: "Explore the cosmos.", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 2354 }, rating: 4.9, reviews: 320 },
    { id: "p41", name: "Ninjago City Gardens", brand: "LEGO NINJAGO", price: 8500000, oldPrice: 9200000, discount: "-7%", image: img41, thumbnails: [img41], desc: "A vibrant city.", specs: { age: "14+", gender: "Unisex", origin: "Denmark", pieces: 5685 }, rating: 5.0, reviews: 280 },
    { id: "p42", name: "Destiny's Bounty", brand: "LEGO NINJAGO", price: 3800000, oldPrice: null, discount: null, image: img42, thumbnails: [img42], desc: "Sail the seas.", specs: { age: "9+", gender: "Boy", origin: "Denmark", pieces: 1781 }, rating: 4.8, reviews: 190 },
    { id: "p43", name: "Friendship House", brand: "LEGO FRIENDS", price: 1990000, oldPrice: 2400000, discount: "-17%", image: img43, thumbnails: [img43], desc: "The ultimate hangout.", specs: { age: "6+", gender: "Girl", origin: "Denmark", pieces: 722 }, rating: 4.7, reviews: 150 },
    { id: "p44", name: "Heartlake City Resort", brand: "LEGO FRIENDS", price: 2900000, oldPrice: null, discount: null, image: img44, thumbnails: [img44], desc: "Vacation time!", specs: { age: "7+", gender: "Girl", origin: "Denmark", pieces: 1017 }, rating: 4.8, reviews: 210 },
    { id: "p45", name: "Pirate Ship", brand: "LEGO CREATOR", price: 2800000, oldPrice: 3200000, discount: "-12%", image: img45, thumbnails: [img45], desc: "Ahoy matey!", specs: { age: "9+", gender: "Unisex", origin: "Denmark", pieces: 1264 }, rating: 4.8, reviews: 175 },
    { id: "p46", name: "Roller Coaster", brand: "LEGO CREATOR EXPERT", price: 9500000, oldPrice: null, discount: null, image: img46, thumbnails: [img46], desc: "Thrills and spills.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 4124 }, rating: 4.9, reviews: 310 },
    { id: "p47", name: "Ferris Wheel", brand: "LEGO CREATOR EXPERT", price: 5400000, oldPrice: 6000000, discount: "-10%", image: img47, thumbnails: [img47], desc: "Round and round.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 2464 }, rating: 4.8, reviews: 220 },
    { id: "p48", name: "Haunted House", brand: "LEGO ICONS", price: 6500000, oldPrice: null, discount: null, image: img48, thumbnails: [img48], desc: "Enter if you dare.", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 3231 }, rating: 4.7, reviews: 195 },
    { id: "p49", name: "Boutique Hotel", brand: "LEGO ICONS", price: 5600000, oldPrice: 6200000, discount: "-9%", image: img49, thumbnails: [img49], desc: "Check in to luxury.", specs: { age: "18+", gender: "Unisex", origin: "Denmark", pieces: 3066 }, rating: 4.9, reviews: 260 },
    { id: "p50", name: "Bookshop", brand: "LEGO CREATOR EXPERT", price: 4900000, oldPrice: null, discount: null, image: img50, thumbnails: [img50], desc: "A cozy read.", specs: { age: "16+", gender: "Unisex", origin: "Denmark", pieces: 2504 }, rating: 4.8, reviews: 180 }
];

// --- HỆ THỐNG GIỎ HÀNG CHUNG ---
function addToCart(productId, qty) {
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    let existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.qty += qty;
    } else {
        cart.push({ id: productId, qty: qty });
    }
    
    localStorage.setItem('myCart', JSON.stringify(cart));
    updateCartCount();
    alert("✅ Product added to cart successfully!");
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    let totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    
    document.querySelectorAll('.cart-count').forEach(badge => {
        badge.innerText = totalItems;
    });
}

window.addEventListener('DOMContentLoaded', updateCartCount);

// --- HỆ THỐNG WISHLIST (YÊU THÍCH) ---
function toggleWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('myWishlist')) || [];
    let index = wishlist.indexOf(productId);

    if (index > -1) {
        // Đã có trong wishlist, thì xóa đi
        wishlist.splice(index, 1);
        alert("💔 Đã bỏ sản phẩm khỏi danh sách Yêu thích!");
    } else {
        // Chưa có, thì thêm vào
        wishlist.push(productId);
        alert("💖 Đã thêm sản phẩm vào danh sách Yêu thích!");
    }
    
    localStorage.setItem('myWishlist', JSON.stringify(wishlist));
}

function isInWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('myWishlist')) || [];
    return wishlist.includes(productId);
}

// --- HỆ THỐNG TÌM KIẾM TOÀN CỤC --- //
function executeSearch() {
    let searchInput = document.querySelector('.search-bar input');
    if (searchInput && searchInput.value.trim() !== "") {
        // Chuyển hướng về trang chủ và mang theo từ khóa tìm kiếm
        window.location.href = 'index.html?search=' + encodeURIComponent(searchInput.value.trim());
    }
}