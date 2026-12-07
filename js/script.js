const duLieuMonAn = [
    // --- DANH MỤC: BURGER ---
    { ma: 1, ten: "Burger Bò Phô Mai Double", danhMuc: "burger", gia: 65000, danhGia: 4.9, nhan: "Bán Chạy", hinhAnh: "images/Hamburger.jpg" },
    { ma: 2, ten: "Burger Gà Giòn Sốt Cay", danhMuc: "burger", gia: 55000, danhGia: 4.8, nhan: "Giòn Rụm", hinhAnh: "images/Burger Gà Giòn Sốt Cay.jpg" },
    { ma: 3, ten: "Burger Bò Nướng Phô Mai Cheddar", danhMuc: "burger", gia: 75000, danhGia: 4.9, nhan: "Đặc Biệt", hinhAnh: "images/Burger Bò Nướng Phô Mai Cheddar.jpg" },

    // --- DANH MỤC: PIZZA ---
    { ma: 4, ten: "Pizza Hải Sản Sốt Pesto", danhMuc: "pizza", gia: 149000, danhGia: 4.8, nhan: "Giảm 20%", hinhAnh: "images/pizza.jpg" },
    { ma: 5, ten: "Pizza Xúc Xích Pepperoni Phô Mai", danhMuc: "pizza", gia: 139000, danhGia: 4.9, nhan: "Bán Chạy", hinhAnh: "images/Pizza Xúc Xích Pepperoni Phô Mai.jpg" },
    { ma: 6, ten: "Pizza Bò Bằm Nấm Hương", danhMuc: "pizza", gia: 159000, danhGia: 4.7, nhan: "Món Mới", hinhAnh: "images/Pizza Bò Bằm Nấm Hương.jpg" },

    // --- DANH MỤC: MÌ CAY ---
    { ma: 7, ten: "Mì Cay Hải Sản Cấp Độ 3", danhMuc: "noodle", gia: 55000, danhGia: 4.7, nhan: "Hot 🔥", hinhAnh: "images/micayhaisan.jpg" },
    { ma: 8, ten: "Mì Cay Bò Mỹ Kim Chi", danhMuc: "noodle", gia: 59000, danhGia: 4.8, nhan: "Cay Nồng", hinhAnh: "images/Mì Cay Bò Mỹ Kim Chi.jpg" },
    { ma: 9, ten: "Mì Trộn Tương Đen Trứng Lòng Đào", danhMuc: "noodle", gia: 49000, danhGia: 4.6, nhan: "Yêu Thích", hinhAnh: "images/Mì Trộn Tương Đen Trứng Lòng Đào.jpg" },

    // --- DANH MỤC: CƠM GÀ ---
    { ma: 10, ten: "Cơm Gà Xối Mỡ Mắm Tỏi", danhMuc: "rice", gia: 45000, danhGia: 4.9, nhan: "Món Mới", hinhAnh: "images/comgasotmo.jpg" },
    { ma: 11, ten: "Cơm Gà Nướng Mật Ong", danhMuc: "rice", gia: 52000, danhGia: 4.8, nhan: "Bán Chạy", hinhAnh: "images/Cơm Gà Nướng Mật Ong.jpg" },
    { ma: 12, ten: "Cơm Gà Sốt Teriyaki Kiểu Nhật", danhMuc: "rice", gia: 55000, danhGia: 4.7, nhan: "Đậm Đà", hinhAnh: "images/Cơm Gà Sốt Teriyaki Kiểu Nhật.jpg" },

    // --- DANH MỤC: ĐỒ UỐNG ---
    { ma: 13, ten: "Trà Sữa Trân Châu Đường Đen", danhMuc: "drink", gia: 35000, danhGia: 5.0, nhan: "Best Seller", hinhAnh: "images/trasuatranchau.jpg" },
    { ma: 14, ten: "Trà Đào Cam Sả Giải Nhiệt", danhMuc: "drink", gia: 32000, danhGia: 4.9, nhan: "Thanh Mát", hinhAnh: "images/Trà Đào Cam Sả Giải Nhiệt.jpg" },
    { ma: 15, ten: "Matcha Đá Xay Kem Phô Mai", danhMuc: "drink", gia: 42000, danhGia: 4.8, nhan: "Món Mới", hinhAnh: "images/Matcha Đá Xay Kem Phô Mai.jpg" },

    // --- DANH MỤC: TRÁNG MIỆNG ---
    { ma: 16, ten: "Bánh Tiramisu Truyền Thống", danhMuc: "dessert", gia: 40000, danhGia: 4.8, nhan: "Ngọt Ngào", hinhAnh: "images/Tiramisu.jpg" },
    { ma: 17, ten: "Bánh Cheesecake Dâu Tây", danhMuc: "dessert", gia: 45000, danhGia: 4.9, nhan: "Yêu Thích", hinhAnh: "images/Bánh Cheesecake Dâu Tây.jpg" },
    { ma: 18, ten: "Bánh Brownie Sô-cô-la Nóng", danhMuc: "dessert", gia: 38000, danhGia: 4.7, nhan: "Đậm Vị", hinhAnh: "images/Bánh Brownie Sô-cô-la Nóng.jpg" }
];

// CẤU HÌNH KHẨU VỊ (MIỄN PHÍ) & TOPPING (TÍNH TIỀN) PHÂN LOẠI THEO NHÓM MÓN
const CAU_HINH_BEP_THEO_LOAI = {
    mon_man: {
        tieuDeKhauVi: "1. Điều chỉnh khẩu vị món ăn (Mặn / Cay)",
        khauVi: [
            "Bình thường (Chuẩn vị bếp)",
            "Ít mặn / Nhạt hơn",
            "Đậm đà (Thêm mặn)",
            "Ít cay / Không cay"
        ],
        topping: [
            { maTop: "top_phomai", ten: "Thêm Phô mai Cheddar", gia: 10000 },
            { maTop: "top_trung", ten: "Thêm Trứng ốp la / Trứng lòng đào", gia: 8000 },
            { maTop: "top_xucxich", ten: "Thêm Xúc xích / Kim chi", gia: 9000 },
            { maTop: "top_thit", ten: "Thêm Phần Thịt / Hải sản", gia: 15000 }
        ]
    },
    do_uong: {
        tieuDeKhauVi: "1. Điều chỉnh độ ngọt & Đá",
        khauVi: [
            "Ngọt bình thường (100% đường)",
            "Ít ngọt (70% đường)",
            "Ít đường (50% đường)",
            "Ngọt nhiều (120% đường)",
            "Ít đá / Không đá"
        ],
        topping: [
            { maTop: "top_tranchau", ten: "Thêm Trân châu đường đen", gia: 7000 },
            { maTop: "top_kemcheese", ten: "Thêm Kem phô mai (Macchiato)", gia: 10000 },
            { maTop: "top_thach", ten: "Thêm Thạch trái cây / Nha đam", gia: 6000 },
            { maTop: "top_dao", ten: "Thêm Đào miếng / Hạt chia", gia: 8000 }
        ]
    },
    trang_mieng: {
        tieuDeKhauVi: "1. Điều chỉnh độ ngọt bánh",
        khauVi: [
            "Ngọt chuẩn vị bếp",
            "Ít ngọt",
            "Ngọt đậm đà"
        ],
        topping: [
            { maTop: "top_kemtuoi", ten: "Thêm Kem tươi Whipping", gia: 8000 },
            { maTop: "top_sot", ten: "Thêm Sốt Sô-cô-la / Dâu tây", gia: 7000 },
            { maTop: "top_hat", ten: "Thêm Hạnh nhân lát / Vụn Oreo", gia: 9000 }
        ]
    }
};

function layCauHinhBepChoMon(sanPham) {
    if (sanPham.danhMuc === 'drink') return CAU_HINH_BEP_THEO_LOAI.do_uong;
    if (sanPham.danhMuc === 'dessert') return CAU_HINH_BEP_THEO_LOAI.trang_mieng;
    return CAU_HINH_BEP_THEO_LOAI.mon_man;
}

const THOI_GIAN_CHO_PHEP_HUY = 2 * 60 * 1000;
const THOI_GIAN_GIAO_THANH_CONG = 15 * 60 * 1000;

const DANH_SACH_MA_KHUYEN_MAI = {
    'FOODGO50': { tyLe: 0.5, loai: 'don_dau_tien', moTa: 'Giảm 50% cho đơn hàng đầu tiên' },
    'TEAMNOVA': { tyLe: 0.3, loai: 'khung_gio', gioBatDau: 11, gioKetThuc: 14, moTa: 'Giảm 30% khung giờ trưa (11h - 14h)' },
    'FOODGOSVBDUK28': { tyLe: 0.2, loai: 'ngay_trong_tuan', ngayHopLe: [2, 5], moTa: 'Giảm 20% ưu đãi Thứ 3 & Thứ 6' }
};

let tyLeGiamGiaApDung = 0;
let maKhuyenMaiApDung = "";
let maOtpDaTao = { dienThoai: null, email: null };
let hanhDongChoSauDangNhap = null;
let boDemNguocDonHang = null;
let maMonDangChonTuyChon = null;

// 2. HÀM KIỂM TRA ĐỊNH DẠNG & NGÀY GIỜ
function laSoDienThoaiHopLe(giaTri) {
    return /^\d{9,11}$/.test(giaTri);
}

function laGmailHopLe(giaTri) {
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(giaTri);
}

function layKhoaNgayHomNay() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// 3. CƠ SỞ DỮ LIỆU ĐA TÀI KHOẢN CÔ LẬP
const KHOA_CSDL_TAI_KHOAN = 'foodgo_csdl_tai_khoan';
const KHOA_PHIEN_DANG_NHAP = 'foodgo_phien_hien_tai';

function layTatCaTaiKhoan() {
    return JSON.parse(localStorage.getItem(KHOA_CSDL_TAI_KHOAN)) || [];
}

function luuTatCaTaiKhoan(danhSachTaiKhoan) {
    localStorage.setItem(KHOA_CSDL_TAI_KHOAN, JSON.stringify(danhSachTaiKhoan));
}

function layMaPhienHienTai() {
    return localStorage.getItem(KHOA_PHIEN_DANG_NHAP) || null;
}

function datMaPhienHienTai(maTaiKhoan) {
    if (maTaiKhoan) {
        localStorage.setItem(KHOA_PHIEN_DANG_NHAP, maTaiKhoan);
    } else {
        localStorage.removeItem(KHOA_PHIEN_DANG_NHAP);
    }
}

function layNguoiDungHienTai() {
    const maPhien = layMaPhienHienTai();
    if (!maPhien) return null;
    const danhSach = layTatCaTaiKhoan();
    return danhSach.find(tk => tk.ma === maPhien) || null;
}

function capNhatNguoiDungHienTai(hamCapNhat) {
    const maPhien = layMaPhienHienTai();
    if (!maPhien) return null;

    const danhSach = layTatCaTaiKhoan();
    const viTri = danhSach.findIndex(tk => tk.ma === maPhien);
    if (viTri === -1) return null;

    hamCapNhat(danhSach[viTri]);
    luuTatCaTaiKhoan(danhSach);
    capNhatSoLuongHuyHieu();
    capNhatGiaoDienTaiKhoanDauTrang();
    return danhSach[viTri];
}

function xoaDuLieuCuDungChung() {
    localStorage.removeItem('foodgo_cart');
    localStorage.removeItem('foodgo_favs');
    localStorage.removeItem('foodgo_user');
}

function layGioHang() {
    const nguoiDung = layNguoiDungHienTai();
    return nguoiDung && Array.isArray(nguoiDung.gioHang) ? nguoiDung.gioHang : [];
}

function luuGioHang(gioHangMoi) {
    capNhatNguoiDungHienTai(tk => {
        tk.gioHang = gioHangMoi;
    });
}

function layDanhSachYeuThich() {
    const nguoiDung = layNguoiDungHienTai();
    return nguoiDung && Array.isArray(nguoiDung.yeuThich) ? nguoiDung.yeuThich : [];
}

function luuDanhSachYeuThich(yeuThichMoi) {
    capNhatNguoiDungHienTai(tk => {
        tk.yeuThich = yeuThichMoi;
    });
}

function yeuCauDangNhap(hamSauDangNhap, thongBaoTuyChinh) {
    const nguoiDung = layNguoiDungHienTai();
    if (nguoiDung) return true;

    hanhDongChoSauDangNhap = typeof hamSauDangNhap === 'function' ? hamSauDangNhap : null;
    hienThongBaoNhanh(thongBaoTuyChinh || "Vui lòng đăng nhập tài khoản để sử dụng tính năng này!");
    moHopThoaiTaiKhoan('dangNhap');
    return false;
}

function dinhDangTien(soTien) {
    return soTien.toLocaleString('vi-VN') + ' đ';
}

function dinhDangNgayGio(dauThoiGian) {
    const d = new Date(dauThoiGian);
    return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) +
        ' - ' + d.toLocaleDateString('vi-VN');
}

function hienThongBaoNhanh(noiDung) {
    let hopThongBao = document.getElementById('thongBaoNhanhFoodGo');
    if (!hopThongBao) {
        hopThongBao = document.createElement('div');
        hopThongBao.id = 'thongBaoNhanhFoodGo';
        hopThongBao.className = 'thong-bao-nhanh';
        document.body.appendChild(hopThongBao);
    }
    hopThongBao.innerText = noiDung;
    hopThongBao.classList.add('hien-thi');
    clearTimeout(hopThongBao.boDemAn);
    hopThongBao.boDemAn = setTimeout(() => {
        hopThongBao.classList.remove('hien-thi');
    }, 2800);
}

function capNhatSoLuongHuyHieu() {
    const elGioHang = document.getElementById('soLuongGioHang');
    const elYeuThich = document.getElementById('soLuongYeuThich');

    const gioHang = layGioHang();
    const yeuThich = layDanhSachYeuThich();

    if (elGioHang) {
        const tongSoMon = gioHang.reduce((tong, mon) => tong + mon.soLuong, 0);
        elGioHang.innerText = tongSoMon;
    }

    if (elYeuThich) {
        elYeuThich.innerText = yeuThich.length;
    }
}

// 4. HIỂN THỊ DANH SÁCH SẢN PHẨM (ƯU TIÊN MÓN YÊU THÍCH LÊN ĐẦU DANH SÁCH)
function hienThiLuoiMonAn(boLocDanhMuc = 'all', tuKhoaTimKiem = '') {
    const luoiMon = document.getElementById('luoiMonAn');
    if (!luoiMon) return;

    const danhSachYeuThich = layDanhSachYeuThich();
    const tuKhoa = tuKhoaTimKiem.trim().toLowerCase();

    const ketQuaLoc = duLieuMonAn.filter(mon => {
        const khopDanhMuc = boLocDanhMuc === 'all' || mon.danhMuc === boLocDanhMuc;
        const khopTimKiem = mon.ten.toLowerCase().includes(tuKhoa);
        return khopDanhMuc && khopTimKiem;
    });

    // Sắp xếp đưa các món đã yêu thích lên đầu danh sách (theo đúng thứ tự vừa thả tim gần nhất)
    ketQuaLoc.sort((a, b) => {
        const viTriA = danhSachYeuThich.indexOf(a.ma);
        const viTriB = danhSachYeuThich.indexOf(b.ma);
        const aYeuThich = viTriA !== -1;
        const bYeuThich = viTriB !== -1;

        if (aYeuThich && !bYeuThich) return -1;
        if (!aYeuThich && bYeuThich) return 1;
        if (aYeuThich && bYeuThich) return viTriA - viTriB;
        return a.ma - b.ma;
    });

    if (ketQuaLoc.length === 0) {
        luoiMon.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #71717a;">
                <h3>Không tìm thấy món ăn phù hợp 😢</h3>
                <p>Vui lòng thử từ khóa khác hoặc chọn danh mục "Tất cả".</p>
            </div>
        `;
        return;
    }

    luoiMon.innerHTML = ketQuaLoc.map(mon => {
        const daYeuThich = danhSachYeuThich.includes(mon.ma);
        return `
            <div class="the-mon-an">
                <div class="khung-anh-mon">
                    <img src="${mon.hinhAnh}" alt="${mon.ten}" class="anh-mon-an">
                    <span class="nhan-mon-an">${daYeuThich ? '❤️ Yêu thích' : mon.nhan}</span>
                    <button class="nut-yeu-thich ${daYeuThich ? 'dang-chon' : ''}" onclick="chuyenDoiYeuThich(${mon.ma})" title="Yêu thích">
                        ${daYeuThich ? '❤️' : '🤍'}
                    </button>
                </div>
                <h3 class="ten-mon-an">${mon.ten}</h3>
                <div class="danh-gia-mon">⭐ ${mon.danhGia} (120+ đánh giá)</div>
                <div class="chan-the-mon">
                    <div class="gia-mon-an">${dinhDangTien(mon.gia)}</div>
                    <button class="nut-them-gio" onclick="themVaoGioHang(${mon.ma})" title="Chọn topping & Thêm vào giỏ">🛒</button>
                </div>
            </div>
        `;
    }).join('');
}

// 5. HỘP THOẠI YÊU CẦU CHO BẾP (TOPPING TÍNH TIỀN & KHẨU VỊ MIỄN PHÍ THEO LOẠI MÓN)
function damBaoCoHopThoaiTuyChonBep() {
    if (document.getElementById('hopThoaiTuyChonBep')) return;

    const html = `
        <div class="lop-phu-hop-thoai" id="hopThoaiTuyChonBep" onclick="if(event.target.id==='hopThoaiTuyChonBep') dongHopThoaiTuyChonBep()">
            <div class="the-hop-thoai hop-chon-tuy-chon-bep">
                <button class="nut-dong-hop-thoai" onclick="dongHopThoaiTuyChonBep()">&times;</button>
                <div class="tieu-de-hop-thoai">👨‍🍳 Yêu Cầu Cho Bếp</div>
                <div class="noi-dung-cuon-hop-thoai" id="noiDungTuyChonBep"></div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
}

function themVaoGioHang(maSanPham) {
    if (!yeuCauDangNhap(() => themVaoGioHang(maSanPham), "Đăng nhập để chọn yêu cầu cho bếp và thêm vào giỏ hàng!")) {
        return;
    }

    const sanPham = duLieuMonAn.find(sp => sp.ma === maSanPham);
    if (!sanPham) return;

    const cauHinhBep = layCauHinhBepChoMon(sanPham);
    maMonDangChonTuyChon = maSanPham;
    damBaoCoHopThoaiTuyChonBep();

    const noiDung = document.getElementById('noiDungTuyChonBep');
    noiDung.innerHTML = `
        <div class="dong-mon-gio-hang" style="padding-top: 0;">
            <img src="${sanPham.hinhAnh}" alt="${sanPham.ten}" class="anh-mon-gio-hang">
            <div class="thong-tin-mon-gio-hang">
                <div class="ten-mon-gio-hang" style="font-size: 16px;">${sanPham.ten}</div>
                <div class="gia-mon-gio-hang">Giá gốc: ${dinhDangTien(sanPham.gia)}</div>
            </div>
        </div>

        <div class="nhom-tuy-chon-bep" style="margin-top: 14px;">
            <div class="tieu-de-nhom-bep">
                <span>${cauHinhBep.tieuDeKhauVi}</span>
                <span class="nhan-mien-phi">Miễn phí 0đ</span>
            </div>
            <div class="danh-sach-khau-vi" id="danhSachKhauViChon">
                ${cauHinhBep.khauVi.map((kv, idx) => `
                    <button type="button" class="nut-khau-vi ${idx === 0 ? 'dang-chon' : ''}" data-khau-vi="${kv}" onclick="chonKhauViBep(this)">
                        ${kv}
                    </button>
                `).join('')}
            </div>
        </div>

        <div class="nhom-tuy-chon-bep">
            <div class="tieu-de-nhom-bep">
                <span>2. Thêm Topping phù hợp (Tính theo phần thêm)</span>
                <span class="nhan-tinh-phi">+ Tính thêm tiền</span>
            </div>
            <div class="danh-sach-topping">
                ${cauHinhBep.topping.map(top => `
                    <label class="dong-topping">
                        <span style="display:flex; align-items:center;">
                            <input type="checkbox" class="o-chon-topping" value="${top.maTop}" data-ten="${top.ten}" data-gia="${top.gia}" onchange="capNhatTongTienTuyChonBep()">
                            ${top.ten}
                        </span>
                        <span class="gia-topping">+${dinhDangTien(top.gia)}</span>
                    </label>
                `).join('')}
            </div>
        </div>

        <div class="nhom-tuy-chon-bep">
            <div class="tieu-de-nhom-bep">
                <span>3. Ghi chú thêm cho bếp (Không bắt buộc)</span>
                <span class="nhan-mien-phi">Miễn phí</span>
            </div>
            <textarea id="ghiChuRiengChoBep" class="o-ghi-chu-bep" rows="2" placeholder="${sanPham.danhMuc === 'drink' ? 'VD: Bỏ ống hút giấy, để riêng đá...' : 'VD: Không hành, nhiều rau, để riêng nước sốt...'}"></textarea>
        </div>

        <button type="button" class="nut-xac-nhan-bieu-mau" id="nutXacNhanThemVaoGio" onclick="xacNhanThemMonCoTuyChon()">
            Thêm vào giỏ hàng — ${dinhDangTien(sanPham.gia)}
        </button>
    `;

    document.getElementById('hopThoaiTuyChonBep').classList.add('hien-thi');
}

function dongHopThoaiTuyChonBep() {
    document.getElementById('hopThoaiTuyChonBep')?.classList.remove('hien-thi');
    maMonDangChonTuyChon = null;
}

function chonKhauViBep(nutDuocBam) {
    document.querySelectorAll('#danhSachKhauViChon .nut-khau-vi').forEach(btn => btn.classList.remove('dang-chon'));
    nutDuocBam.classList.add('dang-chon');
}

function capNhatTongTienTuyChonBep() {
    const sanPham = duLieuMonAn.find(sp => sp.ma === maMonDangChonTuyChon);
    if (!sanPham) return;

    let tienTopping = 0;
    document.querySelectorAll('.o-chon-topping:checked').forEach(cb => {
        tienTopping += Number(cb.dataset.gia || 0);
    });

    const tongDonGia = sanPham.gia + tienTopping;
    const nutXacNhan = document.getElementById('nutXacNhanThemVaoGio');
    if (nutXacNhan) {
        nutXacNhan.innerText = `Thêm vào giỏ hàng — ${dinhDangTien(tongDonGia)}`;
    }
}

function xacNhanThemMonCoTuyChon() {
    const sanPham = duLieuMonAn.find(sp => sp.ma === maMonDangChonTuyChon);
    if (!sanPham) return;

    const cauHinhBep = layCauHinhBepChoMon(sanPham);
    const nutKhauViChon = document.querySelector('#danhSachKhauViChon .nut-khau-vi.dang-chon');
    const khauVi = nutKhauViChon ? nutKhauViChon.dataset.khauVi : cauHinhBep.khauVi[0];

    const toppingDaChon = [];
    let tongTienTopping = 0;
    document.querySelectorAll('.o-chon-topping:checked').forEach(cb => {
        const giaTop = Number(cb.dataset.gia || 0);
        toppingDaChon.push({ maTop: cb.value, ten: cb.dataset.ten, gia: giaTop });
        tongTienTopping += giaTop;
    });

    const ghiChuBep = document.getElementById('ghiChuRiengChoBep')?.value.trim() || "";
    const donGiaCuoi = sanPham.gia + tongTienTopping;

    // Tạo khóa phân biệt cấu hình món (khác topping hoặc khác yêu cầu bếp sẽ tách dòng riêng)
    const khoaCauHinh = `${sanPham.ma}|${khauVi}|${toppingDaChon.map(t => t.maTop).sort().join(',')}|${ghiChuBep}`;

    const gioHang = [...layGioHang()];
    const dongTrungCauHinh = gioHang.find(item => (item.khoaCauHinh || String(item.ma)) === khoaCauHinh);

    if (dongTrungCauHinh) {
        dongTrungCauHinh.soLuong += 1;
    } else {
        gioHang.push({
            idDong: "ITEM-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
            khoaCauHinh: khoaCauHinh,
            ma: sanPham.ma,
            ten: sanPham.ten,
            giaGoc: sanPham.gia,
            tienTopping: tongTienTopping,
            gia: donGiaCuoi,
            khauVi: khauVi,
            khauViMacDinh: cauHinhBep.khauVi[0],
            topping: toppingDaChon,
            ghiChuBep: ghiChuBep,
            soLuong: 1
        });
    }

    luuGioHang(gioHang);
    dongHopThoaiTuyChonBep();
    hienThongBaoNhanh(`Đã thêm "${sanPham.ten}" kèm yêu cầu bếp vào giỏ! 🛒`);
}

// 6. CẬP NHẬT GIỎ HÀNG & YÊU THÍCH (ĐƯA MÓN YÊU THÍCH LÊN ĐẦU)
function capNhatSoLuongGio(idDong, thayDoi) {
    if (!layNguoiDungHienTai()) return;

    const gioHang = [...layGioHang()];
    const viTri = gioHang.findIndex(mon => (mon.idDong || String(mon.ma)) === String(idDong));
    if (viTri === -1) return;

    gioHang[viTri].soLuong += thayDoi;
    if (gioHang[viTri].soLuong <= 0) {
        gioHang.splice(viTri, 1);
    }

    luuGioHang(gioHang);
    hienThiNoiDungGioHang();
}

function xoaKhoiGioHang(idDong) {
    if (!layNguoiDungHienTai()) return;

    const gioHang = layGioHang().filter(mon => (mon.idDong || String(mon.ma)) !== String(idDong));
    luuGioHang(gioHang);
    hienThiNoiDungGioHang();
}

function chuyenDoiYeuThich(maSanPham) {
    if (!yeuCauDangNhap(() => chuyenDoiYeuThich(maSanPham), "Đăng nhập để lưu món yêu thích vào tài khoản của bạn!")) {
        return;
    }

    const yeuThich = [...layDanhSachYeuThich()];
    const viTri = yeuThich.indexOf(maSanPham);
    const sanPham = duLieuMonAn.find(sp => sp.ma === maSanPham);

    if (viTri > -1) {
        yeuThich.splice(viTri, 1);
        if (sanPham) hienThongBaoNhanh(`Đã bỏ "${sanPham.ten}" khỏi yêu thích`);
    } else {
        // Đưa món mới yêu thích lên đầu danh sách (vị trí index 0)
        yeuThich.unshift(maSanPham);
        if (sanPham) hienThongBaoNhanh(`Đã đưa "${sanPham.ten}" lên đầu danh sách yêu thích ❤️`);
    }

    luuDanhSachYeuThich(yeuThich);

    const danhMucDangChonEl = document.querySelector('.danh-muc.dang-chon');
    const danhMucDangChon = danhMucDangChonEl ? danhMucDangChonEl.dataset.danhMuc : 'all';
    const tuKhoa = document.getElementById('oTimKiem') ? document.getElementById('oTimKiem').value : '';
    hienThiLuoiMonAn(danhMucDangChon, tuKhoa);

    if (document.getElementById('hopThoaiYeuThich')?.classList.contains('hien-thi')) {
        hienThiNoiDungYeuThich();
    }
}

// 7. HỘP THOẠI GIỎ HÀNG & THANH TOÁN
function damBaoCoHopThoaiGioHang() {
    if (document.getElementById('hopThoaiGioHang')) return;

    const html = `
        <div class="lop-phu-hop-thoai" id="hopThoaiGioHang" onclick="if(event.target.id==='hopThoaiGioHang') dongHopThoaiGioHang()">
            <div class="the-hop-thoai hop-thoai-ngan-keo">
                <button class="nut-dong-hop-thoai" onclick="dongHopThoaiGioHang()">&times;</button>
                <div class="tieu-de-hop-thoai">🛒 Giỏ Hàng & Thanh Toán</div>
                <div class="noi-dung-cuon-hop-thoai" id="noiDungGioHang"></div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
}

function moHopThoaiGioHang() {
    if (!yeuCauDangNhap(() => moHopThoaiGioHang(), "Vui lòng đăng nhập để xem giỏ hàng của bạn!")) {
        return;
    }
    damBaoCoHopThoaiGioHang();
    hienThiNoiDungGioHang();
    document.getElementById('hopThoaiGioHang').classList.add('hien-thi');
}

function dongHopThoaiGioHang() {
    document.getElementById('hopThoaiGioHang')?.classList.remove('hien-thi');
}

function apDungMaKhuyenMai() {
    const oNhap = document.getElementById('oNhapMaKhuyenMai');
    const nguoiDung = layNguoiDungHienTai();
    if (!oNhap || !nguoiDung) return;

    const ma = oNhap.value.trim().toUpperCase();
    if (!ma) {
        hienThongBaoNhanh("Vui lòng nhập mã giảm giá!");
        return;
    }

    const khuyenMai = DANH_SACH_MA_KHUYEN_MAI[ma];
    if (!khuyenMai) {
        tyLeGiamGiaApDung = 0;
        maKhuyenMaiApDung = "";
        hienThongBaoNhanh("Mã giảm giá không hợp lệ!");
        hienThiNoiDungGioHang();
        return;
    }

    const danhSachDon = Array.isArray(nguoiDung.donHang) ? nguoiDung.donHang : [];
    const maDaDung = nguoiDung.maDaDung || {};
    const bayGio = new Date();
    const khoaHomNay = layKhoaNgayHomNay();

    if (khuyenMai.loai === 'don_dau_tien') {
        const daCoDonHopLe = danhSachDon.some(d => !d.daHuy);
        if (daCoDonHopLe || maDaDung[ma]) {
            tyLeGiamGiaApDung = 0;
            maKhuyenMaiApDung = "";
            hienThongBaoNhanh(`Mã ${ma} chỉ áp dụng duy nhất cho lần thanh toán đầu tiên!`);
            hienThiNoiDungGioHang();
            return;
        }
    }

    if (khuyenMai.loai === 'khung_gio') {
        const gioHienTai = bayGio.getHours();
        if (gioHienTai < khuyenMai.gioBatDau || gioHienTai >= khuyenMai.gioKetThuc) {
            tyLeGiamGiaApDung = 0;
            maKhuyenMaiApDung = "";
            hienThongBaoNhanh(`Mã ${ma} chỉ áp dụng từ ${khuyenMai.gioBatDau}:00 đến ${khuyenMai.gioKetThuc}:00!`);
            hienThiNoiDungGioHang();
            return;
        }
        if (maDaDung[ma] === khoaHomNay) {
            tyLeGiamGiaApDung = 0;
            maKhuyenMaiApDung = "";
            hienThongBaoNhanh(`Bạn đã sử dụng mã ${ma} trong khung giờ hôm nay rồi!`);
            hienThiNoiDungGioHang();
            return;
        }
    }

    if (khuyenMai.loai === 'ngay_trong_tuan') {
        const thuHienTai = bayGio.getDay();
        if (!khuyenMai.ngayHopLe.includes(thuHienTai)) {
            tyLeGiamGiaApDung = 0;
            maKhuyenMaiApDung = "";
            hienThongBaoNhanh(`Mã ${ma} không áp dụng vào ngày hôm nay!`);
            hienThiNoiDungGioHang();
            return;
        }
        if (maDaDung[ma] === khoaHomNay) {
            tyLeGiamGiaApDung = 0;
            maKhuyenMaiApDung = "";
            hienThongBaoNhanh(`Bạn đã dùng lượt ưu đãi ${ma} hôm nay rồi!`);
            hienThiNoiDungGioHang();
            return;
        }
    }

    tyLeGiamGiaApDung = khuyenMai.tyLe;
    maKhuyenMaiApDung = ma;
    hienThongBaoNhanh(`Áp dụng thành công mã ${ma} (-${khuyenMai.tyLe * 100}%)! 🎉`);
    hienThiNoiDungGioHang();
}

function dinhDangMoTaYeuCauBep(mon) {
    const phanMoTa = [];
    const macDinh = mon.khauViMacDinh || "Bình thường (Chuẩn vị bếp)";
    if (mon.khauVi && mon.khauVi !== macDinh) {
        phanMoTa.push(`Khẩu vị: ${mon.khauVi} (0đ)`);
    }
    if (Array.isArray(mon.topping) && mon.topping.length > 0) {
        const dsTop = mon.topping.map(t => `${t.ten} (+${dinhDangTien(t.gia)})`).join(', ');
        phanMoTa.push(`Topping: ${dsTop}`);
    }
    if (mon.ghiChuBep) {
        phanMoTa.push(`Ghi chú: "${mon.ghiChuBep}"`);
    }
    return phanMoTa.length > 0
        ? `<div class="chi-tiet-yeu-cau-gio"><span>👨‍🍳 ${phanMoTa.join(' • ')}</span></div>`
        : '';
}

function hienThiNoiDungGioHang() {
    const noiDung = document.getElementById('noiDungGioHang');
    const nguoiDung = layNguoiDungHienTai();
    if (!noiDung || !nguoiDung) return;

    const gioHang = layGioHang();
    if (gioHang.length === 0) {
        tyLeGiamGiaApDung = 0;
        maKhuyenMaiApDung = "";
        noiDung.innerHTML = `
            <div class="trang-thai-trong">
                <div style="font-size: 48px; margin-bottom: 10px;">🛒</div>
                <h4>Giỏ hàng của ${nguoiDung.hoTen} đang trống</h4>
                <p style="font-size: 13px; margin: 8px 0 20px;">Hãy chọn thêm những món ăn ngon từ thực đơn nhé!</p>
                <button class="nut-dang-nhap" onclick="window.location.href='menu.html'">Khám phá thực đơn</button>
            </div>
        `;
        return;
    }

    const tamTinh = gioHang.reduce((tong, mon) => tong + mon.gia * mon.soLuong, 0);
    const tienGiam = Math.round(tamTinh * tyLeGiamGiaApDung);
    const tongThanhToan = tamTinh - tienGiam;

    const danhSachMonHTML = gioHang.map(mon => {
        const sanPham = duLieuMonAn.find(sp => sp.ma === mon.ma);
        const nguonAnh = sanPham ? sanPham.hinhAnh : '';
        const idDong = mon.idDong || String(mon.ma);

        return `
            <div class="dong-mon-gio-hang">
                <img src="${nguonAnh}" alt="${mon.ten}" class="anh-mon-gio-hang">
                <div class="thong-tin-mon-gio-hang">
                    <div class="ten-mon-gio-hang">${mon.ten}</div>
                    ${dinhDangMoTaYeuCauBep(mon)}
                    <div class="gia-mon-gio-hang">${dinhDangTien(mon.gia)} / phần</div>
                </div>
                <div class="bo-dieu-khien-so-luong">
                    <button class="nut-so-luong" onclick="capNhatSoLuongGio('${idDong}', -1)">-</button>
                    <span style="font-weight:700; min-width:20px; text-align:center;">${mon.soLuong}</span>
                    <button class="nut-so-luong" onclick="capNhatSoLuongGio('${idDong}', 1)">+</button>
                </div>
                <button class="nut-xoa-mon" onclick="xoaKhoiGioHang('${idDong}')" title="Xóa món">🗑️</button>
            </div>
        `;
    }).join('');

    noiDung.innerHTML = `
        <div>${danhSachMonHTML}</div>

        <div class="nhom-nhap-ma-giam-gia">
            <input type="text" id="oNhapMaKhuyenMai" placeholder="Nhập mã ưu đãi (VD: FOODGO50)" value="${maKhuyenMaiApDung}">
            <button type="button" onclick="apDungMaKhuyenMai()">Áp dụng</button>
        </div>

        <div class="tom-tat-gio-hang">
            <div class="dong-tom-tat">
                <span>Tạm tính (đã gồm topping thêm):</span>
                <span>${dinhDangTien(tamTinh)}</span>
            </div>
            ${tienGiam > 0 ? `
                <div class="dong-tom-tat dong-giam-gia">
                    <span>Giảm giá (${maKhuyenMaiApDung} - ${tyLeGiamGiaApDung * 100}%):</span>
                    <span>-${dinhDangTien(tienGiam)}</span>
                </div>
            ` : ''}
            <div class="dong-tom-tat">
                <span>Phí giao hàng:</span>
                <span style="color:#16a34a; font-weight:600;">Miễn phí</span>
            </div>
            <div class="dong-tom-tat dong-tong-cong">
                <span>Tổng thanh toán:</span>
                <span>${dinhDangTien(tongThanhToan)}</span>
            </div>
        </div>

        <form class="khu-vuc-thanh-toan" onsubmit="xuLyDatHang(event)">
            <h4>Thông tin nhận hàng (${nguoiDung.ma})</h4>
            <div class="nhom-nhap-lieu">
                <input type="text" id="tenNguoiNhan" required placeholder="Họ và tên người nhận..." value="${nguoiDung.hoTen || ''}">
            </div>
            <div class="nhom-nhap-lieu">
                <input type="tel" id="sdtNguoiNhan" required placeholder="Số điện thoại liên hệ (chỉ nhập số)..." value="${nguoiDung.dienThoai || ''}">
            </div>
            <div class="nhom-nhap-lieu">
                <input type="text" id="diaChiGiaoHang" required placeholder="Vị trí giao hàng chi tiết..." value="${nguoiDung.diaChi || ''}">
            </div>
            <button type="submit" class="nut-xac-nhan-bieu-mau">Đặt Hàng Ngay (${dinhDangTien(tongThanhToan)})</button>
        </form>
    `;
}

function xuLyDatHang(suKien) {
    suKien.preventDefault();
    const nguoiDung = layNguoiDungHienTai();
    if (!nguoiDung) return;

    const gioHang = layGioHang();
    if (gioHang.length === 0) return;

    const tenNhan = document.getElementById('tenNguoiNhan').value.trim();
    const sdtNhan = document.getElementById('sdtNguoiNhan').value.trim();
    const diaChi = document.getElementById('diaChiGiaoHang').value.trim();

    if (!laSoDienThoaiHopLe(sdtNhan)) {
        hienThongBaoNhanh("Số điện thoại nhận hàng phải là chữ số (9–11 số)!");
        return;
    }

    const tamTinh = gioHang.reduce((tong, mon) => tong + mon.gia * mon.soLuong, 0);
    const tienGiam = Math.round(tamTinh * tyLeGiamGiaApDung);
    const tongThanhToan = tamTinh - tienGiam;

    const donHangMoi = {
        maDon: "ORD-" + Math.floor(100000 + Math.random() * 900000),
        thoiGianTao: Date.now(),
        danhSachMon: gioHang.map(mon => ({ ...mon })),
        tamTinh,
        tienGiam,
        maKhuyenMai: maKhuyenMaiApDung,
        tongTien: tongThanhToan,
        tenNguoiNhan: tenNhan,
        sdtNguoiNhan: sdtNhan,
        diaChi: diaChi,
        daHuy: false,
        thoiGianHuy: null
    };

    const maDaApDung = maKhuyenMaiApDung;
    const khoaHomNay = layKhoaNgayHomNay();

    capNhatNguoiDungHienTai(tk => {
        if (!Array.isArray(tk.donHang)) tk.donHang = [];
        tk.donHang.unshift(donHangMoi);
        tk.diaChi = diaChi;
        tk.gioHang = [];

        if (maDaApDung) {
            if (!tk.maDaDung) tk.maDaDung = {};
            tk.maDaDung[maDaApDung] = khoaHomNay;
        }
    });

    tyLeGiamGiaApDung = 0;
    maKhuyenMaiApDung = "";
    dongHopThoaiGioHang();

    if (window.location.pathname.endsWith('account.html')) {
        hienThiTrangTaiKhoan();
    }

    if (confirm(`🎉 Đặt hàng thành công! Mã đơn: ${donHangMoi.maDon}\nBạn có thể theo dõi trạng thái hoặc hủy đơn trong 2 phút tại trang Tài khoản cá nhân.\n\nBấm OK để mở Lịch sử đặt hàng ngay!`)) {
        window.location.href = 'account.html';
    }
}

// 8. DANH SÁCH YÊU THÍCH (HIỂN THỊ THEO THỨ TỰ MỚI THÍCH LÊN ĐẦU)
function damBaoCoHopThoaiYeuThich() {
    if (document.getElementById('hopThoaiYeuThich')) return;

    const html = `
        <div class="lop-phu-hop-thoai" id="hopThoaiYeuThich" onclick="if(event.target.id==='hopThoaiYeuThich') dongHopThoaiYeuThich()">
            <div class="the-hop-thoai hop-thoai-ngan-keo">
                <button class="nut-dong-hop-thoai" onclick="dongHopThoaiYeuThich()">&times;</button>
                <div class="tieu-de-hop-thoai">❤️ Món Ăn Yêu Thích</div>
                <div class="noi-dung-cuon-hop-thoai" id="noiDungYeuThich"></div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
}

function moHopThoaiYeuThich() {
    if (!yeuCauDangNhap(() => moHopThoaiYeuThich(), "Vui lòng đăng nhập để xem danh sách yêu thích!")) {
        return;
    }
    damBaoCoHopThoaiYeuThich();
    hienThiNoiDungYeuThich();
    document.getElementById('hopThoaiYeuThich').classList.add('hien-thi');
}

function dongHopThoaiYeuThich() {
    document.getElementById('hopThoaiYeuThich')?.classList.remove('hien-thi');
}

function hienThiNoiDungYeuThich() {
    const noiDung = document.getElementById('noiDungYeuThich');
    const nguoiDung = layNguoiDungHienTai();
    if (!noiDung || !nguoiDung) return;

    // Duyệt trực tiếp theo mảng danhSachMa để giữ nguyên thứ tự món vừa yêu thích nằm trên cùng
    const danhSachMa = layDanhSachYeuThich();
    const monYeuThich = danhSachMa
        .map(ma => duLieuMonAn.find(mon => mon.ma === ma))
        .filter(Boolean);

    if (monYeuThich.length === 0) {
        noiDung.innerHTML = `
            <div class="trang-thai-trong">
                <div style="font-size: 48px; margin-bottom: 10px;">🤍</div>
                <h4>${nguoiDung.hoTen} chưa có món ăn yêu thích</h4>
                <p style="font-size: 13px; margin: 8px 0 20px;">Nhấn biểu tượng trái tim trên món ăn để lưu riêng vào tài khoản của bạn!</p>
                <button class="nut-dang-nhap" onclick="window.location.href='menu.html'">Xem thực đơn</button>
            </div>
        `;
        return;
    }

    noiDung.innerHTML = monYeuThich.map((mon, index) => `
        <div class="dong-mon-gio-hang">
            <img src="${mon.hinhAnh}" alt="${mon.ten}" class="anh-mon-gio-hang">
            <div class="thong-tin-mon-gio-hang">
                <div class="ten-mon-gio-hang">
                    ${mon.ten}
                    ${index === 0 ? '<span style="font-size:11px; color:#ea580c; background:#fff7ed; padding:1px 6px; border-radius:6px; margin-left:4px;">Mới thích</span>' : ''}
                </div>
                <div class="gia-mon-gio-hang">${dinhDangTien(mon.gia)}</div>
            </div>
            <button class="nut-them-gio" onclick="dongHopThoaiYeuThich(); themVaoGioHang(${mon.ma})" title="Chọn topping & Thêm vào giỏ">🛒</button>
            <button class="nut-xoa-mon" onclick="chuyenDoiYeuThich(${mon.ma})" title="Bỏ yêu thích">❌</button>
        </div>
    `).join('');
}

// 9. QUẢN LÝ TÀI KHOẢN CÁ NHÂN & HỘP THOẠI ĐĂNG NHẬP
function capNhatGiaoDienTaiKhoanDauTrang() {
    const nguoiDung = layNguoiDungHienTai();
    const khuVucPhai = document.querySelector('.khu-vuc-phai');
    if (!khuVucPhai) return;

    const nutHienTai = khuVucPhai.querySelector('.nut-dang-nhap, .nut-tai-khoan-dau-trang');
    if (!nutHienTai) return;

    if (nguoiDung) {
        const lienKetTaiKhoan = document.createElement('a');
        lienKetTaiKhoan.href = 'account.html';
        lienKetTaiKhoan.className = 'nut-tai-khoan-dau-trang';
        lienKetTaiKhoan.title = `Hồ sơ cá nhân (${nguoiDung.ma})`;
        lienKetTaiKhoan.innerHTML = `<span>👤</span><span>${nguoiDung.hoTen}</span>`;
        nutHienTai.replaceWith(lienKetTaiKhoan);
    } else {
        const nutDangNhap = document.createElement('button');
        nutDangNhap.className = 'nut-dang-nhap';
        nutDangNhap.innerText = 'Đăng nhập';
        nutDangNhap.onclick = () => moHopThoaiTaiKhoan('dangNhap');
        nutHienTai.replaceWith(nutDangNhap);
    }
}

function damBaoCoHopThoaiTaiKhoan() {
    if (document.getElementById('hopThoaiTaiKhoan')) return;

    const htmlHopThoai = `
        <div class="lop-phu-hop-thoai" id="hopThoaiTaiKhoan" onclick="if(event.target.id==='hopThoaiTaiKhoan') dongHopThoaiTaiKhoan()">
            <div class="the-hop-thoai">
                <button class="nut-dong-hop-thoai" onclick="dongHopThoaiTaiKhoan()">&times;</button>
                <div class="thanh-tab-tai-khoan">
                    <button class="tab-tai-khoan dang-chon" id="tabDangNhap" onclick="chuyenTabTaiKhoan('dangNhap')">Đăng nhập</button>
                    <button class="tab-tai-khoan" id="tabDangKy" onclick="chuyenTabTaiKhoan('dangKy')">Đăng ký</button>
                </div>
                <form id="bieuMauTaiKhoan" onsubmit="xuLyXacThucTaiKhoan(event)">
                    <div class="nhom-nhap-lieu" id="nhomHoTen" style="display: none;">
                        <label>Họ và tên</label>
                        <input type="text" id="nhapHoTen" placeholder="Nhập họ và tên của bạn...">
                    </div>
                    <div class="nhom-nhap-lieu">
                        <label>Email hoặc Số điện thoại</label>
                        <input type="text" id="nhapLienHe" required placeholder="Nhập email hoặc số điện thoại...">
                    </div>
                    <div class="nhom-nhap-lieu">
                        <label>Mật khẩu</label>
                        <input type="password" id="nhapMatKhau" required placeholder="Nhập mật khẩu...">
                    </div>
                    <div class="nhom-nhap-lieu" id="nhomXacNhanMatKhau" style="display: none;">
                        <label>Xác nhận mật khẩu</label>
                        <input type="password" id="nhapXacNhanMatKhau" placeholder="Nhập lại mật khẩu...">
                    </div>
                    <button type="submit" class="nut-xac-nhan-bieu-mau" id="nutGuiTaiKhoan">Đăng nhập</button>
                </form>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', htmlHopThoai);
}

function moHopThoaiTaiKhoan(tabMacDinh = 'dangNhap') {
    damBaoCoHopThoaiTaiKhoan();
    chuyenTabTaiKhoan(tabMacDinh);
    document.getElementById('hopThoaiTaiKhoan').classList.add('hien-thi');
}

function dongHopThoaiTaiKhoan() {
    document.getElementById('hopThoaiTaiKhoan')?.classList.remove('hien-thi');
}

function chuyenTabTaiKhoan(tab) {
    const tabDangNhap = document.getElementById('tabDangNhap');
    const tabDangKy = document.getElementById('tabDangKy');
    const nhomHoTen = document.getElementById('nhomHoTen');
    const nhomXacNhan = document.getElementById('nhomXacNhanMatKhau');
    const nutGui = document.getElementById('nutGuiTaiKhoan');

    if (tab === 'dangNhap') {
        tabDangNhap.classList.add('dang-chon');
        tabDangKy.classList.remove('dang-chon');
        nhomHoTen.style.display = 'none';
        nhomXacNhan.style.display = 'none';
        nutGui.innerText = 'Đăng nhập';
    } else {
        tabDangKy.classList.add('dang-chon');
        tabDangNhap.classList.remove('dang-chon');
        nhomHoTen.style.display = 'block';
        nhomXacNhan.style.display = 'block';
        nutGui.innerText = 'Tạo tài khoản mới';
    }
}

function xuLyXacThucTaiKhoan(suKien) {
    suKien.preventDefault();
    const laDangKy = document.getElementById('tabDangKy').classList.contains('dang-chon');
    const lienHe = document.getElementById('nhapLienHe').value.trim();
    const matKhau = document.getElementById('nhapMatKhau').value;
    const hoTenNhap = document.getElementById('nhapHoTen')?.value.trim();

    const laEmail = lienHe.includes('@');
    if (laEmail) {
        if (!laGmailHopLe(lienHe)) {
            hienThongBaoNhanh("Email không hợp lệ! Bắt buộc phải có đuôi @gmail.com");
            return;
        }
    } else {
        if (!laSoDienThoaiHopLe(lienHe)) {
            hienThongBaoNhanh("Số điện thoại không hợp lệ! Vui lòng chỉ nhập chữ số (9–11 số).");
            return;
        }
    }

    const lienHeChuanHoa = laEmail ? lienHe.toLowerCase() : lienHe;
    const danhSachTaiKhoan = layTatCaTaiKhoan();

    const taiKhoanTrung = danhSachTaiKhoan.find(tk =>
        (laEmail && tk.email && tk.email.toLowerCase() === lienHeChuanHoa) ||
        (!laEmail && tk.dienThoai && tk.dienThoai === lienHeChuanHoa)
    );

    if (laDangKy) {
        const xacNhanMatKhau = document.getElementById('nhapXacNhanMatKhau').value;
        if (matKhau.length < 4) {
            hienThongBaoNhanh("Mật khẩu cần tối thiểu 4 ký tự!");
            return;
        }
        if (matKhau !== xacNhanMatKhau) {
            hienThongBaoNhanh("Mật khẩu xác nhận không khớp!");
            return;
        }
        if (taiKhoanTrung) {
            hienThongBaoNhanh(laEmail ? "Email này đã được đăng ký cho tài khoản khác!" : "Số điện thoại này đã được đăng ký cho tài khoản khác!");
            return;
        }

        let hoTenTuDong = hoTenNhap;
        if (!hoTenTuDong) {
            if (laEmail) {
                const tienTo = lienHeChuanHoa.split('@')[0];
                hoTenTuDong = tienTo.charAt(0).toUpperCase() + tienTo.slice(1);
            } else {
                hoTenTuDong = "Thành viên " + lienHeChuanHoa.slice(-4);
            }
        }

        let maMoi = "";
        do {
            maMoi = "FG-" + Math.floor(100000 + Math.random() * 900000);
        } while (danhSachTaiKhoan.some(tk => tk.ma === maMoi));

        const taiKhoanMoi = {
            ma: maMoi,
            hoTen: hoTenTuDong,
            dienThoai: !laEmail ? lienHeChuanHoa : "",
            daXacThucDienThoai: false,
            email: laEmail ? lienHeChuanHoa : "",
            daXacThucEmail: false,
            matKhau: matKhau,
            quocTich: "Việt Nam",
            diaChi: "",
            gioHang: [],
            yeuThich: [],
            donHang: []
        };

        danhSachTaiKhoan.push(taiKhoanMoi);
        luuTatCaTaiKhoan(danhSachTaiKhoan);
        datMaPhienHienTai(taiKhoanMoi.ma);

        khiXacThucThanhCong(taiKhoanMoi, `Đăng ký thành công! Chào mừng ${taiKhoanMoi.hoTen} (${taiKhoanMoi.ma})`);
    } else {
        if (!taiKhoanTrung) {
            hienThongBaoNhanh("Tài khoản không tồn tại! Vui lòng kiểm tra lại hoặc chuyển sang tab Đăng ký.");
            return;
        }
        if (taiKhoanTrung.matKhau !== matKhau) {
            hienThongBaoNhanh("Mật khẩu không chính xác!");
            return;
        }

        datMaPhienHienTai(taiKhoanTrung.ma);
        khiXacThucThanhCong(taiKhoanTrung, `Đăng nhập thành công! Xin chào ${taiKhoanTrung.hoTen}`);
    }
}

function khiXacThucThanhCong(taiKhoan, thongBao) {
    tyLeGiamGiaApDung = 0;
    maKhuyenMaiApDung = "";
    maOtpDaTao = { dienThoai: null, email: null };

    document.getElementById('bieuMauTaiKhoan')?.reset();
    dongHopThoaiTaiKhoan();
    capNhatGiaoDienTaiKhoanDauTrang();
    capNhatSoLuongHuyHieu();
    hienThongBaoNhanh(thongBao);

    const danhMucDangChonEl = document.querySelector('.danh-muc.dang-chon');
    const danhMucDangChon = danhMucDangChonEl ? danhMucDangChonEl.dataset.danhMuc : 'all';
    const tuKhoa = document.getElementById('oTimKiem') ? document.getElementById('oTimKiem').value : '';
    hienThiLuoiMonAn(danhMucDangChon, tuKhoa);

    if (window.location.pathname.endsWith('account.html')) {
        hienThiTrangTaiKhoan();
    }

    if (typeof hanhDongChoSauDangNhap === 'function') {
        const hanhDong = hanhDongChoSauDangNhap;
        hanhDongChoSauDangNhap = null;
        hanhDong();
    }
}

function xuLyDangXuat() {
    datMaPhienHienTai(null);
    tyLeGiamGiaApDung = 0;
    maKhuyenMaiApDung = "";
    maOtpDaTao = { dienThoai: null, email: null };
    hanhDongChoSauDangNhap = null;
    clearInterval(boDemNguocDonHang);

    capNhatGiaoDienTaiKhoanDauTrang();
    capNhatSoLuongHuyHieu();
    hienThongBaoNhanh("Đã đăng xuất. Dữ liệu cá nhân của bạn đã được bảo toàn.");
    window.location.href = 'index.html';
}

// 10. TRANG TÀI KHOẢN CÁ NHÂN, OTP & LỊCH SỬ ĐƠN HÀNG (HIỂN THỊ KÈM YÊU CẦU CHO BẾP)
function hienThiTrangTaiKhoan() {
    const tenHienThiEl = document.getElementById('tenHienThiTaiKhoan');
    if (!tenHienThiEl) return;

    const nguoiDung = layNguoiDungHienTai();
    if (!nguoiDung) {
        alert("Bạn chưa đăng nhập! Vui lòng đăng nhập để truy cập hồ sơ cá nhân.");
        window.location.href = 'index.html';
        return;
    }

    tenHienThiEl.innerText = nguoiDung.hoTen;
    document.getElementById('anhDaiDienTaiKhoan').innerText = nguoiDung.hoTen.charAt(0).toUpperCase();
    document.getElementById('maHoSoTaiKhoan').innerText = nguoiDung.ma;

    document.getElementById('xemHoTen').innerText = nguoiDung.hoTen;
    document.getElementById('xemMaHoSo').innerText = nguoiDung.ma;

    if (nguoiDung.dienThoai) {
        const huyHieu = nguoiDung.daXacThucDienThoai
            ? `<span style="color:#16a34a; font-size:12px;">✔ Đã xác thực</span>`
            : `<span style="color:#d97706; font-size:12px;">⚠ Chưa xác thực</span>`;
        document.getElementById('xemDienThoai').innerHTML = `${nguoiDung.dienThoai} ${huyHieu}`;
    } else {
        document.getElementById('xemDienThoai').innerHTML = `<span style="color:#71717a; font-weight:400;">Chưa liên kết</span>`;
    }

    if (nguoiDung.email) {
        const huyHieu = nguoiDung.daXacThucEmail
            ? `<span style="color:#16a34a; font-size:12px;">✔ Đã xác thực</span>`
            : `<span style="color:#d97706; font-size:12px;">⚠ Chưa xác thực</span>`;
        document.getElementById('xemEmail').innerHTML = `${nguoiDung.email} ${huyHieu}`;
    } else {
        document.getElementById('xemEmail').innerHTML = `<span style="color:#71717a; font-weight:400;">Chưa liên kết</span>`;
    }

    document.getElementById('xemQuocTich').innerText = nguoiDung.quocTich || "Việt Nam";

    const xemDiaChiEl = document.getElementById('xemDiaChi');
    if (xemDiaChiEl) {
        xemDiaChiEl.innerText = nguoiDung.diaChi ? nguoiDung.diaChi : "Chưa cập nhật";
    }

    document.getElementById('suaHoTen').value = nguoiDung.hoTen;
    document.getElementById('suaQuocTich').value = nguoiDung.quocTich || "Việt Nam";
    if (document.getElementById('suaDiaChi')) {
        document.getElementById('suaDiaChi').value = nguoiDung.diaChi || "";
    }
    document.getElementById('suaDienThoai').value = nguoiDung.dienThoai || "";
    document.getElementById('suaEmail').value = nguoiDung.email || "";

    hienThiLichSuDonHang();
    batDauDemNguocDonHang();
}

function layThongTinTrangThaiDon(donHang) {
    if (donHang.daHuy) {
        return { nhan: "Đã hủy ❌", lopHuyHieu: "trang-thai-da-huy", coTheHuy: false, soGiayConLai: 0 };
    }

    const daTroQua = Date.now() - donHang.thoiGianTao;
    if (daTroQua < THOI_GIAN_CHO_PHEP_HUY) {
        const soGiayConLai = Math.ceil((THOI_GIAN_CHO_PHEP_HUY - daTroQua) / 1000);
        return { nhan: "Đang chuẩn bị món 🍳", lopHuyHieu: "trang-thai-dang-chuan-bi", coTheHuy: true, soGiayConLai };
    }

    if (daTroQua < THOI_GIAN_GIAO_THANH_CONG) {
        return { nhan: "Đang giao hàng 🛵", lopHuyHieu: "trang-thai-dang-giao", coTheHuy: false, soGiayConLai: 0 };
    }

    return { nhan: "Đã giao thành công ✅", lopHuyHieu: "trang-thai-da-giao", coTheHuy: false, soGiayConLai: 0 };
}

function dinhDangPhutGiay(tongGiay) {
    const phut = Math.floor(tongGiay / 60).toString().padStart(2, '0');
    const giay = (tongGiay % 60).toString().padStart(2, '0');
    return `${phut}:${giay}`;
}

function hienThiLichSuDonHang() {
    const khungChua = document.getElementById('danhSachLichSuDonHang');
    const nguoiDung = layNguoiDungHienTai();
    if (!khungChua || !nguoiDung) return;

    const danhSachDon = Array.isArray(nguoiDung.donHang) ? nguoiDung.donHang : [];
    if (danhSachDon.length === 0) {
        khungChua.innerHTML = `
            <div class="trang-thai-trong" style="padding: 25px 10px;">
                <p style="font-size: 14px; margin-bottom: 12px;">Tài khoản <strong>${nguoiDung.hoTen}</strong> chưa có đơn hàng nào.</p>
                <button type="button" class="nut-dang-nhap" onclick="window.location.href='menu.html'">Đặt món ngay</button>
            </div>
        `;
        return;
    }

    khungChua.innerHTML = danhSachDon.map(don => {
        const trangThai = layThongTinTrangThaiDon(don);
        const chuoiMon = don.danhSachMon.map(m => {
            const chiTiet = [];
            const macDinh = m.khauViMacDinh || "Bình thường (Chuẩn vị bếp)";
            if (m.khauVi && m.khauVi !== macDinh) chiTiet.push(m.khauVi);
            if (Array.isArray(m.topping) && m.topping.length > 0) {
                chiTiet.push("+" + m.topping.map(t => t.ten).join(', '));
            }
            if (m.ghiChuBep) chiTiet.push(`Ghi chú: ${m.ghiChuBep}`);
            const chuoiYeuCau = chiTiet.length > 0 ? ` <em>[${chiTiet.join(' | ')}]</em>` : '';
            return `${m.ten} (x${m.soLuong})${chuoiYeuCau}`;
        }).join('; ');

        return `
            <div class="the-don-hang">
                <div class="dau-the-don-hang">
                    <div>
                        <span class="ma-don-hang">#${don.maDon}</span>
                        <span class="thoi-gian-don-hang">Đặt lúc: ${dinhDangNgayGio(don.thoiGianTao)}</span>
                    </div>
                    <span class="huy-hieu-trang-thai ${trangThai.lopHuyHieu}">${trangThai.nhan}</span>
                </div>

                <div class="tom-tat-mon-don-hang">
                    <strong>Món đã đặt:</strong> ${chuoiMon}
                </div>

                <div class="thong-tin-giao-don-hang">
                    📍 <strong>Giao tới:</strong> ${don.diaChi} — Người nhận: ${don.tenNguoiNhan} (${don.sdtNguoiNhan})
                    ${don.daHuy && don.thoiGianHuy ? `<br><span style="color:#dc2626;">🕒 Đã hủy lúc: ${dinhDangNgayGio(don.thoiGianHuy)}</span>` : ''}
                </div>

                <div class="chan-the-don-hang">
                    <div class="tong-tien-don-hang">
                        Tổng tiền: ${dinhDangTien(don.tongTien)}
                        ${don.maKhuyenMai ? `<span style="font-size:12px; color:#16a34a; font-weight:600;"> (Đã áp dụng ${don.maKhuyenMai})</span>` : ''}
                    </div>

                    ${trangThai.coTheHuy ? `
                        <div class="khung-huy-don-hang">
                            <span class="dem-nguoc-huy-don">⏳ Còn ${dinhDangPhutGiay(trangThai.soGiayConLai)} để hủy</span>
                            <button type="button" class="nut-huy-don-hang" onclick="huyDonHangNguoiDung('${don.maDon}')">Hủy đơn hàng</button>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function batDauDemNguocDonHang() {
    clearInterval(boDemNguocDonHang);
    boDemNguocDonHang = setInterval(() => {
        const nguoiDung = layNguoiDungHienTai();
        if (!nguoiDung || !document.getElementById('danhSachLichSuDonHang')) {
            clearInterval(boDemNguocDonHang);
            return;
        }
        const coDonDangXuLy = (nguoiDung.donHang || []).some(d => !d.daHuy && (Date.now() - d.thoiGianTao) < THOI_GIAN_GIAO_THANH_CONG);
        if (coDonDangXuLy) {
            hienThiLichSuDonHang();
        }
    }, 1000);
}

function huyDonHangNguoiDung(maDon) {
    const nguoiDung = layNguoiDungHienTai();
    if (!nguoiDung) return;

    const donCanHuy = (nguoiDung.donHang || []).find(d => d.maDon === maDon);
    if (!donCanHuy) return;

    if (donCanHuy.daHuy || (Date.now() - donCanHuy.thoiGianTao) >= THOI_GIAN_CHO_PHEP_HUY) {
        hienThongBaoNhanh("Đã hết thời gian quy định (2 phút), không thể hủy đơn hàng này!");
        hienThiLichSuDonHang();
        return;
    }

    if (!confirm(`Bạn có chắc chắn muốn hủy đơn hàng #${maDon} không?`)) {
        return;
    }

    capNhatNguoiDungHienTai(tk => {
        const don = (tk.donHang || []).find(d => d.maDon === maDon);
        if (don) {
            don.daHuy = true;
            don.thoiGianHuy = Date.now();
            if (don.maKhuyenMai && tk.maDaDung) {
                delete tk.maDaDung[don.maKhuyenMai];
            }
        }
    });

    hienThiLichSuDonHang();
    hienThongBaoNhanh(`Đã hủy đơn hàng #${maDon} thành công!`);
}

function batTatChinhSuaHoSo() {
    const bieuMau = document.getElementById('bieuMauThietLapHoSo');
    const nut = document.getElementById('nutBatTatChinhSua');
    const dangAn = bieuMau.style.display === 'none';
    bieuMau.style.display = dangAn ? 'block' : 'none';
    nut.innerText = dangAn ? 'Đóng thiết lập' : 'Chỉnh sửa hồ sơ';
}

function luuThongTinCoBan(suKien) {
    suKien.preventDefault();
    if (!layNguoiDungHienTai()) return;

    const tenMoi = document.getElementById('suaHoTen').value.trim();
    const quocTichMoi = document.getElementById('suaQuocTich').value;
    const diaChiMoi = document.getElementById('suaDiaChi') ? document.getElementById('suaDiaChi').value.trim() : "";

    capNhatNguoiDungHienTai(tk => {
        if (tenMoi) tk.hoTen = tenMoi;
        tk.quocTich = quocTichMoi;
        tk.diaChi = diaChiMoi;
    });

    hienThiTrangTaiKhoan();
    hienThongBaoNhanh("Đã cập nhật thông tin hồ sơ cá nhân!");
}

function guiMaOtpNho(loai) {
    const nguoiDung = layNguoiDungHienTai();
    if (!nguoiDung) return;

    const oNhap = document.getElementById(loai === 'dienThoai' ? 'suaDienThoai' : 'suaEmail');
    const giaTriTho = oNhap.value.trim();
    const giaTriMoi = loai === 'email' ? giaTriTho.toLowerCase() : giaTriTho;

    if (!giaTriMoi) {
        hienThongBaoNhanh(loai === 'dienThoai' ? "Vui lòng nhập số điện thoại!" : "Vui lòng nhập địa chỉ Gmail!");
        return;
    }

    if (loai === 'dienThoai' && !laSoDienThoaiHopLe(giaTriMoi)) {
        hienThongBaoNhanh("Số điện thoại chỉ được chứa chữ số (9–11 số)!");
        return;
    }

    if (loai === 'email' && !laGmailHopLe(giaTriMoi)) {
        hienThongBaoNhanh("Email bắt buộc phải có đuôi @gmail.com!");
        return;
    }

    const daXacThucTrungKhop =
        (loai === 'dienThoai' && giaTriMoi === nguoiDung.dienThoai && nguoiDung.daXacThucDienThoai) ||
        (loai === 'email' && giaTriMoi === nguoiDung.email && nguoiDung.daXacThucEmail);

    if (daXacThucTrungKhop) {
        hienThongBaoNhanh("Thông tin này đã được xác thực trên hồ sơ của bạn!");
        return;
    }

    const tatCaTaiKhoan = layTatCaTaiKhoan();
    const biTrungNguoiKhac = tatCaTaiKhoan.some(tk =>
        tk.ma !== nguoiDung.ma &&
        ((loai === 'dienThoai' && tk.dienThoai === giaTriMoi) || (loai === 'email' && tk.email && tk.email.toLowerCase() === giaTriMoi))
    );
    if (biTrungNguoiKhac) {
        hienThongBaoNhanh(loai === 'dienThoai' ? "Số điện thoại này đã thuộc về tài khoản khác!" : "Gmail này đã thuộc về tài khoản khác!");
        return;
    }

    const maOtp = Math.floor(100000 + Math.random() * 900000).toString();
    maOtpDaTao[loai] = { ma: maOtp, giaTri: giaTriMoi };

    const hopOtp = document.getElementById(loai === 'dienThoai' ? 'hopOtpDienThoai' : 'hopOtpEmail');
    const goiYOtp = document.getElementById(loai === 'dienThoai' ? 'goiYOtpDienThoai' : 'goiYOtpEmail');

    hopOtp.style.display = 'flex';
    goiYOtp.innerText = `Mã xác thực mô phỏng của bạn: ${maOtp}`;
    hienThongBaoNhanh(`Đã gửi mã xác thực tới ${giaTriMoi}`);
}

function xacNhanMaOtpNho(loai) {
    const nguoiDung = layNguoiDungHienTai();
    const banGhi = maOtpDaTao[loai];
    if (!nguoiDung || !banGhi) return;

    const maDaNhap = document.getElementById(loai === 'dienThoai' ? 'nhapOtpDienThoai' : 'nhapOtpEmail').value.trim();
    if (maDaNhap !== banGhi.ma) {
        hienThongBaoNhanh("Mã xác thực không chính xác, vui lòng thử lại!");
        return;
    }

    capNhatNguoiDungHienTai(tk => {
        if (loai === 'dienThoai') {
            tk.dienThoai = banGhi.giaTri;
            tk.daXacThucDienThoai = true;
        } else {
            tk.email = banGhi.giaTri;
            tk.daXacThucEmail = true;
        }
    });

    if (loai === 'dienThoai') {
        document.getElementById('hopOtpDienThoai').style.display = 'none';
        document.getElementById('nhapOtpDienThoai').value = '';
    } else {
        document.getElementById('hopOtpEmail').style.display = 'none';
        document.getElementById('nhapOtpEmail').value = '';
    }

    maOtpDaTao[loai] = null;
    hienThiTrangTaiKhoan();
    hienThongBaoNhanh(`Xác thực và cập nhật ${loai === 'dienThoai' ? 'Số điện thoại' : 'Gmail'} thành công! ✔`);
}

// 11. KHỞI TẠO SỰ KIỆN KHI TẢI TRANG
document.addEventListener('DOMContentLoaded', () => {
    xoaDuLieuCuDungChung();
    capNhatSoLuongHuyHieu();
    capNhatGiaoDienTaiKhoanDauTrang();
    damBaoCoHopThoaiTaiKhoan();
    hienThiTrangTaiKhoan();

    const elYeuThich = document.getElementById('soLuongYeuThich');
    if (elYeuThich && elYeuThich.parentElement) {
        elYeuThich.parentElement.addEventListener('click', moHopThoaiYeuThich);
    }

    const elGioHang = document.getElementById('soLuongGioHang');
    if (elGioHang && elGioHang.parentElement) {
        elGioHang.parentElement.addEventListener('click', moHopThoaiGioHang);
    }

    const hopTimKiemTrangChu = document.querySelector('.khu-vuc-chinh .hop-tim-kiem');
    const oTimKiemTrangChu = document.getElementById('oTimKiem');
    if (hopTimKiemTrangChu && oTimKiemTrangChu) {
        const nutTimKiem = hopTimKiemTrangChu.querySelector('button');
        const chuyenSangThucDon = () => {
            const tuKhoa = oTimKiemTrangChu.value.trim();
            window.location.href = tuKhoa ? `menu.html?search=${encodeURIComponent(tuKhoa)}` : 'menu.html';
        };

        if (nutTimKiem) {
            nutTimKiem.removeAttribute('onclick');
            nutTimKiem.addEventListener('click', chuyenSangThucDon);
        }

        oTimKiemTrangChu.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                chuyenSangThucDon();
            }
        });
    }

    const luoiMonAn = document.getElementById('luoiMonAn');
    if (luoiMonAn) {
        const thamSoUrl = new URLSearchParams(window.location.search);
        const tuKhoaBanDau = thamSoUrl.get('search') || '';
        hienThiLuoiMonAn('all', tuKhoaBanDau);

        const oTimKiemThucDon = document.getElementById('oTimKiem');
        if (oTimKiemThucDon) {
            oTimKiemThucDon.value = tuKhoaBanDau;
            oTimKiemThucDon.addEventListener('input', (e) => {
                const danhMucDangChonEl = document.querySelector('.danh-muc.dang-chon');
                const danhMucDangChon = danhMucDangChonEl ? danhMucDangChonEl.dataset.danhMuc : 'all';
                hienThiLuoiMonAn(danhMucDangChon, e.target.value);
            });
        }

        const cacDanhMucEl = document.querySelectorAll('.danh-muc');
        cacDanhMucEl.forEach(el => {
            el.addEventListener('click', () => {
                cacDanhMucEl.forEach(c => c.classList.remove('dang-chon'));
                el.classList.add('dang-chon');

                const danhMuc = el.dataset.danhMuc;
                const tuKhoaHienTai = oTimKiemThucDon ? oTimKiemThucDon.value : tuKhoaBanDau;
                hienThiLuoiMonAn(danhMuc, tuKhoaHienTai);
            });
        });
    }

    // Gắn liên kết TeamNova cho dòng chữ bản quyền ở cuối mọi trang
    const dongBanQuyen = document.querySelector('.noi-dung-ban-quyen p');
    if (dongBanQuyen) {
        dongBanQuyen.innerHTML = `<a href="https://25050067-tech.github.io/team-nova/" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: none;">${dongBanQuyen.textContent}</a>`;
    }

    // Khởi tạo nút điều hướng (☰) trên thiết bị mobile
    khoiTaoMenuMobile();

});

function saoChepMaChanTrang(ma) {
    navigator.clipboard.writeText(ma).then(() => {
        hienThongBaoNhanh(`Đã sao chép mã "${ma}"! Hãy dán vào giỏ hàng để áp dụng 🎉`);
    }).catch(() => {
        hienThongBaoNhanh(`Mã ưu đãi của bạn là: ${ma}`);
    });
}

function khoiTaoMenuMobile() {
    const thanhDieuHuong = document.querySelector('.dau-trang .thanh-dieu-huong');
    const bieuTrung = thanhDieuHuong?.querySelector('.bieu-trung');
    const danhMucTrang = thanhDieuHuong?.querySelector('.danh-muc-trang');

    if (!thanhDieuHuong || !bieuTrung || !danhMucTrang) return;
    if (document.getElementById('nutMoMenuMobile')) return;

    // 1. Gom nút 3 gạch và logo vào chung nhóm bên trái
    const nhomTrai = document.createElement('div');
    nhomTrai.className = 'nhom-trai-dau-trang';

    const nutBaGach = document.createElement('button');
    nutBaGach.type = 'button';
    nutBaGach.id = 'nutMoMenuMobile';
    nutBaGach.className = 'nut-menu-mobile';
    nutBaGach.setAttribute('aria-label', 'Mở danh mục trang');
    nutBaGach.innerHTML = '☰';

    bieuTrung.parentNode.insertBefore(nhomTrai, bieuTrung);
    nhomTrai.appendChild(nutBaGach);
    nhomTrai.appendChild(bieuTrung);

    // 2. Tạo ngăn kéo điều hướng 
    const bieuTuongTrang = {
        'index.html': '🏠',
        'menu.html': '🍔',
        'promotions.html': '🎁',
        'about.html': 'ℹ️',
        'contact.html': '📞',
        'account.html': '👤'
    };

    const cacLienKetHTML = Array.from(danhMucTrang.querySelectorAll('a')).map(a => {
        const href = a.getAttribute('href') || '';
        const icon = bieuTuongTrang[href] || '📌';
        const lopDangChon = a.classList.contains('dang-chon') ? 'dang-chon' : '';
        return `<a href="${href}" class="${lopDangChon}">${icon} <span>${a.textContent.trim()}</span></a>`;
    }).join('');

    const htmlNganKeo = `
        <div class="lop-phu-menu-mobile" id="lopPhuMenuMobile">
            <aside class="ngan-keo-menu-mobile" aria-label="Điều hướng di động">
                <div class="dau-ngan-keo-mobile">
                    <img src="images/FoodGoLogo.png" alt="FoodGo Logo" style="height: 32px;">
                    <button type="button" class="nut-dong-menu-mobile" id="nutDongMenuMobile" aria-label="Đóng menu">&times;</button>
                </div>
                <nav class="danh-sach-lien-ket-mobile">
                    ${cacLienKetHTML}
                    <a href="contact.html">📞 <span>Liên hệ</span></a>
                </nav>
            </aside>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', htmlNganKeo);

    const lopPhu = document.getElementById('lopPhuMenuMobile');
    const nutDong = document.getElementById('nutDongMenuMobile');

    nutBaGach.addEventListener('click', () => lopPhu.classList.add('hien-thi'));
    nutDong.addEventListener('click', () => lopPhu.classList.remove('hien-thi'));
    lopPhu.addEventListener('click', (e) => {
        if (e.target === lopPhu) lopPhu.classList.remove('hien-thi');
    });
}