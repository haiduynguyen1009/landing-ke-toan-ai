/* ===== CẤU HÌNH – anh Hải sửa file này, không cần đụng file khác ===== */
window.LP_CONFIG = {
  /* Danh sách nhân viên. Link của mỗi người: ...?nv=<mã>&nganh=<mã ngành>
     Mỗi dòng: [mã NV, họ tên, tên gọi, xưng hô (anh/chị), số điện thoại, email] */
  staff: [
    // ["ndhai", "Nguyễn Duy Hải", "Hải", "anh", "09xxxxxxxx", "ndhai@misa.com.vn"],
  ],

  /* Mã NV dùng khi link không có ?nv= hoặc mã không tồn tại. Để "" thì trang chỉ hiện form đăng ký. */
  defaultStaff: "",

  /* URL Apps Script nhận form (xem README.md). Để "" thì form mở email gửi cho nhân viên tư vấn. */
  formEndpoint: "",

  /* Ngành mặc định khi link không có ?nganh= */
  defaultIndustry: "sme"
};
