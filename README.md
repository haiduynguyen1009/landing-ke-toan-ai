# Landing page AMIS Kế toán AI (PKD2)

Trang tĩnh, không cần build. Mở `index.html` qua một web server bất kỳ hoặc đưa lên GitHub Pages.

## Link cho từng nhân viên, từng ngành

    https://haiduynguyen1009.github.io/landing-ke-toan-ai/<mã ngành>/?nv=<mã NV>&utm_source=...

Ngành SME nằm ở địa chỉ gốc (không có mã ngành). Link cũ dạng `?nganh=<mã>` vẫn chạy, trang tự chuyển sang đường dẫn mới.

Mã ngành: xay-dung, vat-lieu-xay-dung, hoa-my-pham, thiet-bi-dien-may, duoc-pham, thuc-pham, giao-duc, phan-phoi, ban-le, co-khi, thoi-trang, logistic, o-to-xe-may, nha-hang, dich-vu-chuyen-mon, nhua-cao-su-giay, du-lich, thong-tin-truyen-thong, bat-dong-san, do-go-noi-that, benh-vien-phong-kham, khach-san, nong-nghiep.

## Sau khi sửa nội dung phải chạy lại build

Các thư mục ngành và ảnh xem trước trong `og/` là file sinh ra, đừng sửa tay.

    node build.js         # sau khi sửa index.html hoặc data.js
    node build.js --og    # khi đổi tiêu đề ngành, chụp lại ảnh xem trước (cần Google Chrome)

Chỉ sửa `config.js`, `styles.css`, `app.js` thì không cần build.

## Việc cần điền trong `config.js`

1. `staff`: mỗi nhân viên một dòng `[mã, họ tên, tên gọi, anh/chị, số điện thoại, email]`.
2. `defaultStaff`: mã NV hiện khi link không có `?nv=`. Để trống thì trang ẩn nút gọi, Zalo và chỉ còn form.
3. `formEndpoint`: URL Apps Script bên dưới. Để trống thì form mở ứng dụng email gửi cho nhân viên tư vấn.

## Nối form về Google Sheet

1. Tạo một Google Sheet, vào Tiện ích mở rộng > Apps Script, dán đoạn sau:

```js
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(['Thời gian','Họ tên','Điện thoại','Công ty','Lĩnh vực','Gói quan tâm','NV','utm_source','utm_medium','utm_campaign','utm_content','Trang']);
  sh.appendRow([new Date(), d.name, "'" + d.phone, d.company, d.nganh, d.goi, d.nv, d.utm_source, d.utm_medium, d.utm_campaign, d.utm_content, d.page]);
  return ContentService.createTextOutput('ok');
}
```

2. Triển khai > Tùy chọn triển khai mới > Ứng dụng web, chạy dưới tên mình, quyền truy cập "Bất kỳ ai".
3. Dán URL kết thúc bằng `/exec` vào `formEndpoint`.

## Sửa nội dung

- `data.js`: tiêu đề, khó khăn, nghiệp vụ của 24 ngành.
- `og.html`: mẫu ảnh xem trước khi dán link vào Zalo, Facebook.
- `index.html`: các phần dùng chung (thư viện AI, hỏi đáp, vai trò).
- Số tiền trong sổ nhật ký, quy trình, chat là số minh họa sinh tự động theo ngành.
