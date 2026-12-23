/* Dữ liệu 24 lĩnh vực. Mỗi ngành:
   k mã trên URL, lb tên, ic biểu tượng, acc màu nhấn, co công ty mẫu (hư cấu),
   h1 tiêu đề, lead đoạn mở, pains khó khăn, ft nghiệp vụ AMIS Kế toán đáp ứng,
   mo hàng mua vào, ncc bên bán, kh bên mua, dt chiều phân tích lãi lỗ */

/* 4 nhóm trong bảng chọn lĩnh vực. items: [mã ngành, dòng mô tả, từ khóa để tìm] */
window.LP_GROUPS = [
{g:"thuong-mai",lb:"Thương mại",vd:"Phân phối, bán lẻ, dược phẩm, điện máy",
 art:'<rect x="14" y="26" width="52" height="38" rx="3" fill="#fff" stroke="#1B49F5" stroke-width="2"/><path d="M10 26l6-14h48l6 14z" fill="#1B49F5"/><path d="M22 12l-3 14h14l1-14zM46 12l1 14h14l-3-14z" fill="#A9C4FF"/><rect x="21" y="36" width="16" height="28" fill="#A9C4FF"/><rect x="43" y="36" width="16" height="14" fill="#DCE7FF"/><rect x="76" y="42" width="24" height="22" rx="2" fill="#F6B26B"/><path d="M85 42h6v9h-6z" fill="#D9660A"/><rect x="82" y="24" width="18" height="18" rx="2" fill="#FFD9AE"/><path d="M89 24h5v7h-5z" fill="#D9660A"/>',
 items:[
  ["phan-phoi","Bán sỉ qua đại lý, nhiều kho, nhiều khu vực","bán buôn bán sỉ đại lý nhà phân phối hàng tiêu dùng npp"],
  ["ban-le","Chuỗi cửa hàng, siêu thị mini, shop","cửa hàng shop siêu thị tạp hóa mini mart bán online"],
  ["duoc-pham","Thuốc theo số lô, hạn dùng, trình dược viên","thuốc nhà thuốc hiệu thuốc thực phẩm chức năng tân dược"],
  ["thuc-pham","Sản xuất, phân phối thực phẩm, đồ uống đóng gói","đồ ăn đồ uống bánh kẹo nước giải khát sữa gia vị"],
  ["hoa-my-pham","Mỹ phẩm, chất tẩy rửa, hóa chất","mỹ phẩm hóa chất chất tẩy rửa sơn làm đẹp dầu gội"],
  ["thiet-bi-dien-may","Điện máy, gia dụng, thiết bị theo model","điện tử điện lạnh gia dụng máy lạnh tivi điện thoại máy tính thiết bị điện"],
  ["vat-lieu-xay-dung","Thép, xi măng, gạch, nhiều đơn vị tính","sắt thép xi măng gạch cát đá tôn vlxd"],
  ["o-to-xe-may","Xe theo số khung, phụ tùng, dịch vụ sửa xe","xe hơi xe máy phụ tùng gara garage sửa xe showroom"]]},
{g:"san-xuat",lb:"Sản xuất",vd:"Cơ khí, may mặc, nhựa, đồ gỗ, nông sản",
 art:'<path d="M14 64V34l18 11V34l18 11V34l18 11v19z" fill="#1B49F5"/><rect x="74" y="14" width="10" height="50" fill="#A9C4FF"/><rect x="89" y="24" width="10" height="40" fill="#5993FF"/><path d="M76 9c4-5 9 1 13-4s9 0 11-3" fill="none" stroke="#A9C4FF" stroke-width="3" stroke-linecap="round"/><rect x="22" y="51" width="8" height="7" fill="#FFD9AE"/><rect x="38" y="51" width="8" height="7" fill="#FFD9AE"/><rect x="54" y="51" width="8" height="7" fill="#F6B26B"/>',
 items:[
  ["co-khi","Gia công theo đơn, thép, kim khí","gia công kim loại inox nhôm khuôn mẫu chế tạo máy"],
  ["thoi-trang","Vải, phụ liệu, may theo mã hàng","quần áo may mặc giày dép túi xách xưởng may vải"],
  ["nhua-cao-su-giay","Bao bì, nhựa, giấy, cao su","bao bì in ấn thùng carton hạt nhựa"],
  ["do-go-noi-that","Đóng theo đơn, gỗ, ván, phụ kiện","bàn ghế tủ giường xưởng gỗ nội thất"],
  ["nong-nghiep","Trồng trọt, chăn nuôi, nuôi trồng thủy sản","chăn nuôi trồng trọt tôm cá thủy sản trang trại lúa gạo hồ tiêu cây trồng nông sản"]]},
{g:"xay-dung",lb:"Xây dựng, bất động sản",vd:"Thi công công trình, kinh doanh nhà đất",
 art:'<rect x="18" y="28" width="32" height="36" fill="#1B49F5"/><path d="M24 35h7v6h-7zM37 35h7v6h-7zM24 47h7v6h-7zM37 47h7v6h-7z" fill="#DCE7FF"/><path d="M76 64V12M70 64h12" stroke="#D9660A" stroke-width="4"/><path d="M50 16h52M76 8L56 16M76 8l22 8" fill="none" stroke="#D9660A" stroke-width="3"/><path d="M60 16v18" stroke="#59657D" stroke-width="2"/><rect x="54" y="34" width="12" height="9" fill="#F6B26B"/><rect x="88" y="44" width="16" height="20" fill="#A9C4FF"/>',
 items:[
  ["xay-dung","Thi công công trình, giá thành từng hạng mục","nhà thầu công trình thi công xây lắp cầu đường điện nước thầu phụ"],
  ["bat-dong-san","Bán căn hộ, nhà đất theo đợt thanh toán","nhà đất căn hộ chung cư địa ốc môi giới dự án"]]},
{g:"dich-vu",lb:"Dịch vụ",vd:"Nhà hàng, khách sạn, vận tải, giáo dục",
 art:'<path d="M18 54a30 30 0 0 1 60 0z" fill="#1B49F5"/><path d="M28 48a21 21 0 0 1 12-15" fill="none" stroke="#A9C4FF" stroke-width="3" stroke-linecap="round"/><rect x="12" y="56" width="72" height="8" rx="4" fill="#5993FF"/><circle cx="48" cy="19" r="5" fill="#D9660A"/><path d="M92 40h14v14a7 7 0 0 1-14 0z" fill="#F6B26B"/><path d="M106 44h3a4 4 0 0 1 0 8h-3" fill="none" stroke="#F6B26B" stroke-width="3"/><path d="M96 34c-3-4 3-5 0-9M103 34c-3-4 3-5 0-9" fill="none" stroke="#A9C4FF" stroke-width="2.5" stroke-linecap="round"/>',
 items:[
  ["nha-hang","Quán ăn, cà phê, chuỗi chi nhánh","quán ăn quán cà phê cafe trà sữa bia tiệc cưới ẩm thực fnb"],
  ["khach-san","Khách sạn, homestay, khu nghỉ dưỡng","homestay resort nhà nghỉ nghỉ dưỡng đặt phòng"],
  ["du-lich","Tour, vé, khách đoàn","tour lữ hành vé máy bay đại lý vé"],
  ["logistic","Vận tải, giao nhận, kho bãi","vận tải vận chuyển giao nhận xe tải container kho bãi xuất nhập khẩu hải quan"],
  ["giao-duc","Trường, trung tâm, học phí theo khóa","trường học trung tâm ngoại ngữ mầm non đào tạo khóa học"],
  ["benh-vien-phong-kham","Phòng khám, nha khoa, vật tư y tế","y tế nha khoa phòng mạch thẩm mỹ viện spa xét nghiệm bác sĩ"],
  ["thong-tin-truyen-thong","Phần mềm, quảng cáo, sự kiện","phần mềm công nghệ it quảng cáo marketing sự kiện agency báo chí"],
  ["dich-vu-chuyen-mon","Tư vấn, luật, thiết kế, kiểm toán","tư vấn luật kiểm toán thiết kế kiến trúc kế toán dịch vụ nhân sự bảo vệ vệ sinh"]]}
];

/* Bảng giá niêm yết trên amis.misa.vn/amis-ke-toan (xem 23/12/2026). need: nhu cầu khiến phải lên gói này */
window.LP_PLANS = [
{lb:"Standard",p:4550000,need:"",add:"Tiền, bán hàng, mua hàng, kho, công cụ dụng cụ và Trợ lý AI AVA"},
{lb:"Professional",p:5750000,need:"hd",add:"Thêm hợp đồng, tài sản cố định, tiền lương, thu nợ, khế ước vay"},
{lb:"Enterprise",p:6950000,need:"gt",add:"Thêm tập hợp, phân bổ chi phí và tính giá thành"},
{lb:"Enterprise Plus",p:8150000,need:"ns",add:"Thêm quản lý ngân sách và phân tích tài chính chuyên sâu"}
];
/* nhu cầu chọn sẵn theo ngành, dựa trên nghiệp vụ đặc thù (ft) của ngành đó */
window.LP_NEEDS = {
 gt:["xay-dung","hoa-my-pham","thuc-pham","giao-duc","co-khi","thoi-trang","logistic","nhua-cao-su-giay","du-lich","do-go-noi-that","nong-nghiep"],
 hd:["dich-vu-chuyen-mon","thong-tin-truyen-thong","bat-dong-san"]
};

window.LP_INDUSTRIES = [
{k:"sme",lb:"Doanh nghiệp SME",ic:"🏢",acc:"#2F7BFF",co:"Công ty TNHH Thương mại Dịch vụ Minh Phát",
 h1:"Hóa đơn, sao kê, công nợ để AVA làm. Kế toán chỉ việc duyệt.",
 lead:"Cuối tháng kế toán còn gõ lại từng hóa đơn và dò từng dòng sao kê, còn Giám đốc hỏi lãi lỗ thì phải chờ bảng Excel. Trợ lý AI MISA AVA hạch toán phần việc lặp lại, kế toán kiểm soát trước khi ghi sổ.",
 pains:["Tải hóa đơn điện tử về rồi gõ lại vào phần mềm, dễ nhầm mã hàng và thuế suất.","Dò từng giao dịch trên sao kê để khớp với chứng từ.","Gọi điện, gửi email đối chiếu công nợ với từng khách hàng, nhà cung cấp.","Giám đốc cần số liệu thì phải chờ kế toán tổng hợp."],
 ft:["Tự động hạch toán hóa đơn đầu vào, đầu ra qua meInvoice","Đối chiếu sao kê, công nợ khách hàng, nhà cung cấp","Theo dõi doanh thu, chi phí theo hợp đồng, mã thống kê","200+ báo cáo tài chính, quản trị"],
 mo:"hàng hóa, dịch vụ",ncc:"nhà cung cấp",kh:"khách hàng",dt:"theo từng mảng kinh doanh"},

{k:"xay-dung",lb:"Xây dựng",ic:"🏗️",acc:"#F59E0B",co:"Công ty CP Xây dựng Đông Hải",
 h1:"Biết lãi lỗ từng công trình khi công trình còn đang thi công",
 lead:"Vật tư xuất thẳng ra công trường, tạm ứng đội thi công, công nợ thầu phụ theo từng hạng mục: số liệu nằm rải rác nên đến lúc quyết toán mới biết lời hay lỗ. AVA hạch toán theo công trình, kế toán duyệt trước khi ghi sổ.",
 pains:["Chi phí phát sinh ở nhiều công trình cùng lúc, tập hợp chậm và hay sót.","Công trình kéo dài qua nhiều năm, khó theo dõi doanh thu và giá vốn dở dang.","Tạm ứng của đội thi công hoàn ứng chậm, không biết ai còn giữ bao nhiêu.","Công nợ thầu phụ, nhà cung cấp theo hạng mục phải dò bằng Excel."],
 ft:["Tính giá thành theo công trình, hợp đồng xây lắp","Quản lý công trình kéo dài nhiều năm","Mua nguyên vật liệu xuất thẳng cho công trình, dự án","Theo dõi tạm ứng nhân viên theo công trình","Công nợ phải trả nhà cung cấp theo hạng mục công trình","Dự toán bảo hành công trình"],
 mo:"vật tư công trình",ncc:"nhà cung cấp, thầu phụ",kh:"chủ đầu tư",dt:"theo từng công trình"},

{k:"vat-lieu-xay-dung",lb:"Vật liệu xây dựng",ic:"🧱",acc:"#F97316",co:"Công ty TNHH Vật liệu xây dựng Tân Thành",
 h1:"Thép tính theo cây, bán theo ký. Sổ kho vẫn phải khớp.",
 lead:"Một mặt hàng nhiều đơn vị tính, mỗi nhóm khách một bảng giá, hàng giao thẳng ra công trình. AVA hạch toán hóa đơn mua bán và đối chiếu công nợ đại lý, kế toán duyệt trước khi ghi sổ.",
 pains:["Quy đổi đơn vị tính (cây, ký, tấn, bao) bằng tay nên tồn kho hay lệch.","Giá bán khác nhau theo đại lý, nhà thầu, khó kiểm soát chiết khấu.","Chi phí vận chuyển, bốc xếp chưa phân bổ vào giá nhập.","Công nợ đại lý và công trình kéo dài, nhắc nợ chậm."],
 ft:["Quản lý hàng hóa theo nhiều đơn vị tính","Chính sách giá theo từng nhóm khách hàng","Bán hàng theo đơn đặt hàng","Bán hàng cho công trình, dự án","Phân bổ chi phí mua hàng vào giá nhập"],
 mo:"thép, xi măng, gạch",ncc:"nhà máy, nhà cung cấp",kh:"đại lý, nhà thầu",dt:"theo từng mặt hàng, công trình"},

{k:"hoa-my-pham",lb:"Hóa mỹ phẩm, Hóa chất",ic:"🧴",acc:"#F472B6",co:"Công ty CP Hóa mỹ phẩm Lan Chi",
 h1:"Hàng cận hạn được báo trước khi phải hủy",
 lead:"Nguyên liệu và thành phẩm đều có số lô, hạn dùng. Theo dõi bằng tay thì hàng hết hạn nằm trong kho mà không ai biết. AVA hạch toán theo lô và cảnh báo hàng cận hạn, kế toán duyệt trước khi ghi sổ.",
 pains:["Tồn kho theo lô, hạn dùng theo dõi ngoài Excel, hàng quá hạn phải hủy.","Giá thành từng lệnh sản xuất tính chậm, khó định giá bán.","Doanh thu theo nhân viên kinh doanh tổng hợp thủ công để tính thưởng.","Công nợ nhà phân phối, đại lý đối chiếu mất nhiều ngày."],
 ft:["Quản lý kho hóa mỹ phẩm theo số lô, hạn dùng","Theo dõi doanh thu theo nhân viên kinh doanh","Tính giá thành theo lệnh sản xuất","Cảnh báo hàng cận hạn"],
 mo:"nguyên liệu, bao bì",ncc:"nhà cung cấp hóa chất, bao bì",kh:"nhà phân phối, đại lý",dt:"theo từng sản phẩm, lô"},

{k:"thiet-bi-dien-may",lb:"Thiết bị điện máy",ic:"🔌",acc:"#38BDF8",co:"Công ty TNHH Điện máy Hoàng Long",
 h1:"Hàng nghìn model, mỗi model một giá vốn, vẫn ra số đúng ngày",
 lead:"Hàng nhập khẩu bằng ngoại tệ, hàng khuyến mại đi kèm, giá bán khác nhau theo đại lý và cửa hàng. AVA hạch toán hóa đơn theo mã hàng, kế toán duyệt trước khi ghi sổ.",
 pains:["Mã hàng nhiều, theo hãng và model, nhập liệu dễ nhầm.","Hàng khuyến mại, hàng lắp ráp làm lệch giá vốn.","Tỷ giá khi nhập khẩu và khi thanh toán khác nhau, chênh lệch tính tay.","Doanh số theo cửa hàng, nhân viên tổng hợp chậm."],
 ft:["Quản lý hàng hóa theo loại thiết bị, hãng sản xuất, model","Nhập xuất kho theo mã vạch","Quản lý lắp ráp hàng hóa, hàng khuyến mại","Chính sách giá bán theo nhóm khách hàng","Bán hàng theo nhân viên, cửa hàng, đại lý","Mua hàng nhập khẩu bằng ngoại tệ"],
 mo:"hàng điện máy, gia dụng",ncc:"hãng, nhà phân phối",kh:"đại lý, cửa hàng",dt:"theo từng mã hàng"},

{k:"duoc-pham",lb:"Dược phẩm",ic:"💊",acc:"#10B981",co:"Công ty CP Dược phẩm An Khang",
 h1:"Số lô, hạn dùng và công nợ nhà thuốc nằm chung một sổ",
 lead:"Hàng trăm nhà thuốc, đại lý, mỗi lô thuốc một hạn dùng, doanh số chia theo trình dược viên. AVA hạch toán theo lô và đối chiếu công nợ, kế toán duyệt trước khi ghi sổ.",
 pains:["Tồn kho theo số lô, hạn dùng chưa kiểm soát được, thuốc quá hạn phải tiêu hủy.","Nhập xuất theo hộp, vỉ, viên nên số lượng dễ sai lệch.","Doanh số theo trình dược viên, nhà thuốc tổng hợp chậm, khó tính thưởng.","Chưa nắm doanh thu theo hãng, mặt hàng để lên kế hoạch nhập."],
 ft:["Quản lý kho theo số lô, hạn sử dụng","Quản lý nhiều đơn vị tính: hộp, vỉ, viên","Tính giá xuất kho theo phương pháp đích danh","Quản lý hàng theo loại thuốc, hãng sản xuất, nước nhập khẩu","Doanh số, công nợ theo trình dược viên, cửa hàng, đại lý","Mua hàng nhập khẩu bằng ngoại tệ"],
 mo:"nguyên liệu, thuốc thành phẩm",ncc:"nhà sản xuất, nhà nhập khẩu",kh:"nhà thuốc, đại lý",dt:"theo từng lô, sản phẩm"},

{k:"thuc-pham",lb:"Thực phẩm",ic:"🥫",acc:"#F59E0B",co:"Công ty TNHH Thực phẩm Hương Việt",
 h1:"Hàng đi siêu thị, đại lý, tiếp thị. Tồn kho và công nợ vẫn khớp.",
 lead:"Hạn dùng ngắn, nhiều kênh bán, mỗi kênh một chính sách giá, hàng giao cho nhân viên tiếp thị chưa bán hết. AVA hạch toán hóa đơn và đối chiếu công nợ từng kênh, kế toán duyệt trước khi ghi sổ.",
 pains:["Hàng theo lô, hạn dùng ngắn, không kịp xử lý hàng cận hạn.","Hàng giao nhân viên tiếp thị không theo dõi được như một kho riêng.","Chi phí sản xuất chung phân bổ theo định mức làm bằng tay.","Siêu thị, nhà phân phối thanh toán chậm, đối chiếu công nợ kéo dài."],
 ft:["Quản lý kho theo số lô, hạn sử dụng, nhiều đơn vị tính","Chính sách giá bán theo từng nhóm khách hàng","Theo dõi hàng giao nhân viên tiếp thị như một kho","Tính giá thành, phân bổ chi phí sản xuất chung theo định mức","Báo cáo doanh thu theo hãng, mặt hàng, thị trường","Theo dõi đơn hàng, tình trạng giao hàng"],
 mo:"nguyên liệu, bao bì",ncc:"nhà cung cấp nguyên liệu, bao bì",kh:"siêu thị, nhà phân phối, đại lý",dt:"theo từng sản phẩm, lô sản xuất"},

{k:"giao-duc",lb:"Giáo dục và đào tạo",ic:"🎓",acc:"#FBBF24",co:"Công ty CP Giáo dục Sao Mai",
 h1:"Học phí thu một lần, doanh thu ghi đúng từng tháng học",
 lead:"Học phí nhận trước cả khóa, chi phí giảng viên và mặt bằng dùng chung cho nhiều lớp. AVA phân bổ doanh thu, chi phí theo khóa học, kế toán duyệt trước khi ghi sổ.",
 pains:["Học phí thu trước phải phân bổ doanh thu theo tiến độ khóa học.","Chi phí mặt bằng, khấu hao dùng chung khó chia cho từng lớp.","Không biết khóa học, lớp học nào đang lãi, lớp nào đang lỗ.","Doanh thu theo nhân viên tư vấn tổng hợp tay để tính hoa hồng."],
 ft:["Ghi nhận chi phí giảng dạy và vận hành chung","Phân bổ chi phí mặt bằng, khấu hao cơ sở vật chất","Ghi nhận và phân bổ doanh thu nhận trước","Chính sách giá, doanh thu theo nhân viên tư vấn","Tính giá thành, lãi lỗ từng khóa học, lớp học"],
 mo:"chi phí giảng viên, giáo trình, mặt bằng",ncc:"giảng viên, đối tác",kh:"học viên, phụ huynh",dt:"theo từng khóa học, lớp học"},

{k:"phan-phoi",lb:"Phân phối",ic:"🚚",acc:"#F43F5E",co:"Công ty TNHH Phân phối Bình Minh",
 h1:"Mỗi ngày vài trăm hóa đơn, không ai phải ngồi gõ lại",
 lead:"Hàng về nhiều kho, bán qua nhiều kênh và khu vực, hóa đơn phát sinh hàng loạt. AVA hạch toán hàng loạt hóa đơn điện tử và đối chiếu công nợ đại lý, kế toán duyệt trước khi ghi sổ.",
 pains:["Hóa đơn đầu vào, đầu ra quá nhiều, nhập tay không kịp kỳ kê khai.","Tồn kho ở nhiều chi nhánh, kho bãi, số liệu không tức thời.","Chiết khấu, giá bán theo từng nhóm đại lý dễ áp sai.","Doanh số theo nhân viên, khu vực, kênh phải ghép từ nhiều file."],
 ft:["Theo dõi tồn kho theo chi nhánh, kho bãi","Bán hàng theo nhân viên, khu vực, kênh","Chính sách giá theo nhóm khách hàng","Hạch toán hàng loạt hóa đơn điện tử"],
 mo:"hàng tiêu dùng",ncc:"nhà sản xuất",kh:"đại lý, nhà phân phối cấp 2",dt:"theo từng kênh, khu vực"},

{k:"ban-le",lb:"Bán lẻ",ic:"🛍️",acc:"#FB923C",co:"Công ty TNHH Bán lẻ Phúc An",
 h1:"Tiền về tài khoản khớp với doanh thu từng cửa hàng",
 lead:"Khách trả bằng chuyển khoản, quẹt thẻ, ví điện tử, tiền về lẻ tẻ cả ngày. AVA đối chiếu tiền về với doanh thu từng cửa hàng, kế toán duyệt trước khi ghi sổ.",
 pains:["Tiền về ngân hàng nhiều giao dịch nhỏ, khớp với doanh thu rất mất công.","Tồn kho từng cửa hàng không khớp sau mỗi lần điều chuyển.","Doanh thu theo cửa hàng, nhân viên bán hàng chốt chậm.","Hàng ký gửi của đối tác theo dõi riêng ngoài sổ."],
 ft:["Theo dõi kho theo từng cửa hàng","Điều chuyển hàng giữa kho, cửa hàng","Doanh thu theo cửa hàng, nhân viên bán hàng","Đối chiếu tiền về qua ngân hàng"],
 mo:"hàng bán lẻ",ncc:"nhà cung cấp",kh:"khách lẻ, đối tác ký gửi",dt:"theo từng cửa hàng, mặt hàng"},

{k:"co-khi",lb:"Cơ khí, kim khí",ic:"⚙️",acc:"#EA580C",co:"Công ty TNHH Cơ khí Trường Thịnh",
 h1:"Giá thành từng đơn gia công có ngay khi hàng nhập kho",
 lead:"Thép xuất theo lệnh sản xuất, nhân công và khấu hao máy dùng chung cho nhiều đơn. AVA tập hợp chi phí theo đơn hàng và gợi ý cách tính giá thành, kế toán duyệt trước khi ghi sổ.",
 pains:["Vật tư xuất cho từng lệnh sản xuất ghi chép rời rạc.","Chi phí nhân công, công cụ dụng cụ khó gắn vào từng đơn hàng.","Chi phí sản xuất chung phân bổ theo cảm tính.","Báo giá cho khách khi chưa biết giá thành thật của đơn trước."],
 ft:["Nghiệp vụ nguyên vật liệu trực tiếp theo lệnh sản xuất","Chi phí nhân công trực tiếp và công cụ dụng cụ","Phân bổ chi phí sản xuất chung","Nhập kho và tính giá thành thành phẩm","Gợi ý phương pháp tính giá thành phù hợp"],
 mo:"thép, vật tư gia công",ncc:"nhà cung cấp thép, vật tư",kh:"khách hàng đặt gia công",dt:"theo từng đơn hàng, sản phẩm"},

{k:"thoi-trang",lb:"Thời trang & may mặc",ic:"👗",acc:"#E879F9",co:"Công ty TNHH May mặc Thiên Hương",
 h1:"Từ cuộn vải đến chiếc áo, chi phí đi theo từng mã hàng",
 lead:"Vải và phụ liệu mua trong nước lẫn nhập khẩu, xuất theo lệnh sản xuất, phế liệu thu hồi sau mỗi đợt cắt. AVA hạch toán theo mã hàng, kế toán duyệt trước khi ghi sổ.",
 pains:["Vải, chỉ, phụ liệu xuất cho từng lệnh sản xuất khó theo dõi định mức.","Lương công nhân và chi phí chung chưa tính được vào từng mã hàng.","Phế liệu thu hồi không được trừ vào giá thành.","Hàng nhập khẩu bằng ngoại tệ, chênh lệch tỷ giá tính thủ công."],
 ft:["Mua hàng trong nước và nhập khẩu","Lập lệnh sản xuất và xuất kho vật liệu","Chi phí lương, công cụ dụng cụ, chi phí chung","Nhập kho thành phẩm, xuất bán ghi nhận doanh thu","Xử lý phế liệu thu hồi, tính giá thành thành phẩm"],
 mo:"vải, chỉ, phụ liệu",ncc:"nhà cung cấp vải, phụ liệu",kh:"khách hàng, nhà nhập khẩu",dt:"theo từng mã hàng, bộ sưu tập"},

{k:"logistic",lb:"Logistic",ic:"📦",acc:"#F59E0B",co:"Công ty CP Vận tải Hải Đăng",
 h1:"Mỗi chuyến xe một bảng lãi lỗ, không đợi cuối tháng",
 lead:"Dầu, phí cầu đường, tạm ứng lái xe, cước thuê ngoài phát sinh theo từng chuyến. AVA gắn chi phí vào đúng phương tiện và hợp đồng, kế toán duyệt trước khi ghi sổ.",
 pains:["Chi phí nhiên liệu, cầu đường theo từng xe ghi nhận chậm.","Tạm ứng của lái xe hoàn ứng muộn, chứng từ thiếu.","Chi phí sửa chữa, bảo dưỡng lớn chưa phân bổ hợp lý.","Giá vốn từng hợp đồng vận chuyển chỉ biết khi đã nghiệm thu."],
 ft:["Chi phí nhiên liệu theo phương tiện","Chi phí nhân công và tạm ứng lái xe","Khấu hao, phân bổ chi phí sửa chữa, bảo dưỡng","Ghi nhận doanh thu theo hợp đồng dịch vụ","Tính giá thành, nghiệm thu giá vốn hợp đồng"],
 mo:"nhiên liệu, phí cầu đường, cước thuê ngoài",ncc:"hãng tàu, nhà xe, đại lý hải quan",kh:"chủ hàng",dt:"theo từng lô hàng, hợp đồng"},

{k:"o-to-xe-may",lb:"Ô tô, xe máy",ic:"🚗",acc:"#EF4444",co:"Công ty TNHH Ô tô Thành Công Phát",
 h1:"Mỗi chiếc xe một số khung, một giá vốn, một khoản đặt cọc",
 lead:"Xe quản lý theo số khung, số máy, khách đặt cọc trước, đại lý thu hộ phí trước bạ và bảo hiểm. AVA hạch toán theo từng xe, kế toán duyệt trước khi ghi sổ.",
 pains:["Giá vốn từng xe phải tính đích danh theo số khung, số máy.","Tiền đặt cọc của khách theo dõi riêng, dễ sót khi xuất hóa đơn.","Khoản thu hộ, chi hộ trước bạ, bảo hiểm lẫn vào doanh thu.","Doanh số theo nhân viên bán hàng, hàng khuyến mại tổng hợp tay."],
 ft:["Quản lý hàng hóa theo hãng sản xuất, dòng xe","Quản lý theo số khung, số máy","Tính giá xuất kho theo phương pháp đích danh","Quản lý tiền đặt cọc của khách hàng","Thu hộ, chi hộ phí trước bạ, bảo hiểm","Hàng khuyến mại, bán hàng theo nhân viên"],
 mo:"xe, phụ tùng",ncc:"hãng xe, nhà phân phối phụ tùng",kh:"khách mua xe, khách dịch vụ",dt:"theo từng xe, từng mảng"},

{k:"nha-hang",lb:"Nhà hàng, ăn uống",ic:"🍜",acc:"#FBBF24",co:"Công ty TNHH Ẩm thực Phố Xưa",
 h1:"Hóa đơn rau thịt mỗi sáng tự vào sổ, đúng chi nhánh",
 lead:"Nguyên liệu nhập hằng ngày từ nhiều nhà cung cấp, tiền về qua ngân hàng, ví điện tử và ứng dụng giao đồ ăn. AVA hạch toán hóa đơn đầu vào và đối chiếu tiền về, kế toán duyệt trước khi ghi sổ.",
 pains:["Hóa đơn nguyên liệu phát sinh mỗi ngày, nhập tay không xuể.","Tiền từ ví điện tử, ứng dụng giao đồ ăn về chậm và bị trừ phí, khó khớp.","Kho nguyên liệu từng chi nhánh hao hụt không rõ nguyên nhân.","Chưa có lãi lỗ riêng cho từng chi nhánh."],
 ft:["Theo dõi kho nguyên liệu theo chi nhánh","Doanh thu, chi phí theo chi nhánh","Đối chiếu tiền về qua ngân hàng, ví điện tử","Hạch toán hóa đơn đầu vào tự động"],
 mo:"rau củ, thịt, hải sản, đồ uống",ncc:"nhà cung cấp thực phẩm",kh:"khách lẻ, khách đặt tiệc",dt:"theo từng chi nhánh, món"},

{k:"dich-vu-chuyen-mon",lb:"Dịch vụ chuyên môn",ic:"💼",acc:"#22D3EE",co:"Công ty TNHH Tư vấn Minh Trí",
 h1:"Hợp đồng nào lãi, hợp đồng nào đang ăn vào lợi nhuận",
 lead:"Doanh thu thu theo đợt, chi phí chuyên gia và tạm ứng đi công tác gắn với từng hợp đồng. AVA hạch toán theo hợp đồng và nhắc đợt thanh toán đến hạn, kế toán duyệt trước khi ghi sổ.",
 pains:["Chi phí chuyên gia, đi lại chưa gắn được vào từng hợp đồng.","Đợt thanh toán của khách đến hạn mà không ai nhắc.","Tạm ứng nhân viên theo hợp đồng hoàn ứng chậm.","Lãi lỗ từng hợp đồng chỉ ước lượng."],
 ft:["Theo dõi doanh thu, chi phí theo hợp đồng","Công nợ khách hàng theo hợp đồng, đợt thanh toán","Tạm ứng nhân viên theo hợp đồng","Báo cáo lãi lỗ theo hợp đồng"],
 mo:"chi phí chuyên gia, văn phòng",ncc:"đối tác, chuyên gia thuê ngoài",kh:"khách hàng doanh nghiệp",dt:"theo từng hợp đồng, dự án"},

{k:"nhua-cao-su-giay",lb:"Nhựa, Cao su, Giấy",ic:"♻️",acc:"#FACC15",co:"Công ty CP Nhựa Đại Phong",
 h1:"Phế phẩm, nguyên liệu thừa đều được tính vào giá thành",
 lead:"Hạt nhựa, phụ gia xuất theo lệnh sản xuất, mỗi công đoạn có hao hụt và phế phẩm. AVA tập hợp chi phí theo sản phẩm và gợi ý cách tính giá thành, kế toán duyệt trước khi ghi sổ.",
 pains:["Nguyên liệu xuất theo lệnh sản xuất, hao hụt từng công đoạn khó kiểm soát.","Phế phẩm, nguyên liệu thừa nhập lại kho xử lý chưa nhất quán.","Chi phí điện, khấu hao máy phân bổ chưa sát thực tế.","Giá thành sản phẩm tính chậm, khó chào giá khi nguyên liệu biến động."],
 ft:["Nguyên vật liệu trực tiếp theo lệnh sản xuất","Phân bổ chi phí sản xuất chung","Xử lý phế phẩm, nguyên vật liệu thừa","Tính giá thành thành phẩm","Gợi ý phương pháp tính giá thành phù hợp"],
 mo:"hạt nhựa, cao su, bột giấy, phụ gia",ncc:"nhà cung cấp nguyên liệu",kh:"khách hàng công nghiệp",dt:"theo từng sản phẩm, công đoạn"},

{k:"du-lich",lb:"Du lịch",ic:"🏝️",acc:"#FDE047",co:"Công ty CP Du lịch Biển Xanh",
 h1:"Tour vừa về là biết lãi bao nhiêu",
 lead:"Mỗi tour một hợp đồng với khách sạn, nhà xe, nhà hàng; khách đặt cọc trước, hướng dẫn viên tạm ứng mang đi. AVA tập hợp chi phí theo từng tour, kế toán duyệt trước khi ghi sổ.",
 pains:["Chi phí phòng, xe, vé, ăn uống của từng tour gom chậm.","Tiền đặt cọc của khách đoàn theo dõi riêng, dễ nhầm với doanh thu.","Tạm ứng của hướng dẫn viên hoàn ứng muộn.","Công nợ đại lý lữ hành theo từng hợp đồng khó đối chiếu."],
 ft:["Tính giá thành từng hợp đồng du lịch","Quản lý báo giá theo từng khách hàng","Quản lý tiền đặt cọc của khách hàng","Công nợ phải thu theo từng hợp đồng","Tạm ứng nhân viên theo hợp đồng"],
 mo:"phòng khách sạn, xe, vé, nhà hàng",ncc:"khách sạn, nhà xe, nhà hàng",kh:"khách đoàn, đại lý lữ hành",dt:"theo từng tour, hợp đồng"},

{k:"thong-tin-truyen-thong",lb:"Thông tin và truyền thông",ic:"📡",acc:"#A78BFA",co:"Công ty CP Truyền thông Sóng Mới",
 h1:"Chi phí quảng cáo, máy chủ, bản quyền về đúng dự án",
 lead:"Tiền quảng cáo và máy chủ trả bằng ngoại tệ, bản quyền phần mềm trả trước cả năm, một nhóm làm nhiều dự án. AVA phân bổ và hạch toán theo dự án, kế toán duyệt trước khi ghi sổ.",
 pains:["Chi phí nền tảng quảng cáo, hạ tầng trả bằng ngoại tệ, hạch toán rắc rối.","Bản quyền, thuê máy chủ trả trước chưa phân bổ đều theo kỳ.","Chi phí dùng chung khó chia cho từng dự án.","Lãi lỗ dự án chỉ có khi dự án đã đóng."],
 ft:["Theo dõi doanh thu, chi phí theo dự án, hợp đồng","Phân bổ chi phí trả trước, công cụ dụng cụ","Hạch toán nghiệp vụ ngoại tệ","Báo cáo lãi lỗ theo dự án"],
 mo:"máy chủ, bản quyền phần mềm, quảng cáo",ncc:"đối tác hạ tầng, nền tảng quảng cáo",kh:"khách hàng dự án",dt:"theo từng dự án, khách hàng"},

{k:"bat-dong-san",lb:"Kinh doanh bất động sản",ic:"🏘️",acc:"#FCD34D",co:"Công ty CP Địa ốc Hưng Gia",
 h1:"Từng căn, từng đợt thanh toán, không sót khoản nào",
 lead:"Khách đặt cọc, thanh toán theo tiến độ nhiều đợt; hoa hồng trả cho sàn và đại lý theo từng giao dịch. AVA theo dõi công nợ theo hợp đồng và nhắc đợt đến hạn, kế toán duyệt trước khi ghi sổ.",
 pains:["Lịch thanh toán nhiều đợt của hàng trăm khách theo dõi bằng Excel.","Tiền đặt cọc, doanh thu nhận trước chưa tách bạch.","Hoa hồng môi giới theo đại lý tính tay, dễ tranh cãi.","Doanh thu, chi phí theo từng dự án chưa tách được."],
 ft:["Theo dõi doanh thu, chi phí theo dự án","Công nợ khách hàng theo hợp đồng, đợt thanh toán","Theo dõi tiền đặt cọc, doanh thu nhận trước","Chi phí môi giới, hoa hồng theo đại lý"],
 mo:"chi phí marketing, môi giới, hoa hồng",ncc:"đại lý, sàn môi giới",kh:"khách mua căn hộ",dt:"theo từng dự án, căn hộ"},

{k:"do-go-noi-that",lb:"Đồ gỗ, nội thất",ic:"🪑",acc:"#D97706",co:"Công ty TNHH Nội thất Mộc Gia",
 h1:"Đơn đặt đóng nào cũng có giá thành riêng",
 lead:"Mỗi đơn một thiết kế, một loại gỗ, khách cọc trước rồi thanh toán khi lắp đặt. AVA tập hợp chi phí và công nợ theo đơn hàng, kế toán duyệt trước khi ghi sổ.",
 pains:["Gỗ, ván, phụ kiện xuất cho từng đơn không ghi nhận đầy đủ.","Tồn kho theo màu sắc, kích thước, chất liệu rất khó kiểm.","Tiền cọc và công nợ còn lại của từng đơn theo dõi rời.","Báo giá dựa trên kinh nghiệm vì chưa có giá thành đơn trước."],
 ft:["Tập hợp chi phí, tính giá thành theo đơn hàng","Theo dõi tồn kho theo màu sắc, kích thước, chất liệu","Tiền đặt cọc, công nợ theo đơn hàng","Gợi ý phương pháp tính giá thành phù hợp"],
 mo:"gỗ, ván, phụ kiện",ncc:"nhà cung cấp gỗ, ván",kh:"khách hàng dự án, khách lẻ",dt:"theo từng đơn hàng"},

{k:"benh-vien-phong-kham",lb:"Bệnh viện và phòng khám",ic:"🏥",acc:"#2DD4BF",co:"Công ty CP Phòng khám Đa khoa Tâm An",
 h1:"Doanh thu từng chuyên khoa, thuốc và vật tư từng lô",
 lead:"Nguồn thu từ người bệnh, bảo hiểm và hợp đồng khám sức khỏe; thuốc, vật tư tiêu hao có hạn dùng. AVA hạch toán theo chuyên khoa và đối chiếu tiền về, kế toán duyệt trước khi ghi sổ.",
 pains:["Doanh thu từ nhiều nguồn thu chưa tách được theo chuyên khoa.","Thuốc, vật tư, hóa chất xét nghiệm theo lô, hạn dùng kiểm soát lỏng.","Tiền về qua ngân hàng, quẹt thẻ mỗi ngày đối chiếu mất thời gian.","Thiếu báo cáo quản trị cho từng chuyên khoa."],
 ft:["Theo dõi doanh thu theo nguồn thu, chuyên khoa (mã thống kê)","Quản lý kho thuốc, vật tư theo số lô, hạn dùng","Đối chiếu tiền về qua ngân hàng","Báo cáo quản trị theo chuyên khoa"],
 mo:"thuốc, vật tư tiêu hao, hóa chất xét nghiệm",ncc:"nhà cung cấp thiết bị, vật tư y tế",kh:"người bệnh, bảo hiểm, doanh nghiệp",dt:"theo từng chuyên khoa, nguồn thu"},

{k:"khach-san",lb:"Dịch vụ lưu trú, khách sạn",ic:"🏨",acc:"#EAB308",co:"Công ty TNHH Khách sạn Hoa Sen",
 h1:"Tiền từ kênh đặt phòng về khớp với từng đêm lưu trú",
 lead:"Khách đặt qua nhiều kênh trực tuyến, tiền về sau khi trừ hoa hồng; phòng, nhà hàng, minibar mỗi bộ phận một nguồn thu. AVA đối chiếu tiền về và hạch toán theo bộ phận, kế toán duyệt trước khi ghi sổ.",
 pains:["Tiền từ kênh đặt phòng, cổng thanh toán về chậm và đã trừ phí, khó khớp.","Doanh thu, chi phí từng bộ phận (phòng, nhà hàng, dịch vụ) chưa tách.","Minibar, đồ dùng phòng hao hụt không rõ.","Công cụ dụng cụ, chi phí trả trước phân bổ thủ công."],
 ft:["Doanh thu, chi phí theo bộ phận (mã thống kê)","Theo dõi kho vật tư, minibar","Đối chiếu tiền về qua ngân hàng, cổng thanh toán","Phân bổ công cụ dụng cụ, chi phí trả trước"],
 mo:"đồ dùng phòng, minibar, thực phẩm",ncc:"nhà cung cấp đồ dùng khách sạn",kh:"khách lẻ, khách đoàn, kênh đặt phòng",dt:"theo từng bộ phận, kênh bán"},

{k:"nong-nghiep",lb:"Nông, lâm nghiệp và thủy sản",ic:"🌾",acc:"#A3E635",co:"Công ty CP Thủy sản Sông Hậu",
 h1:"Hết vụ là có giá vốn từng ao, từng chuồng",
 lead:"Giống, thức ăn, thuốc dùng cho nhiều ao, chuồng, mùa vụ cùng lúc; bán cho nhà máy và thương lái theo giá từng ngày. AVA tập hợp chi phí theo đối tượng nuôi trồng, kế toán duyệt trước khi ghi sổ.",
 pains:["Chi phí giống, thức ăn, thuốc chưa tách được theo ao, chuồng, mùa vụ.","Thức ăn, vật tư có hạn dùng, tồn kho theo dõi lỏng.","Lãi lỗ mỗi mùa vụ chỉ ước tính.","Công nợ thu mua với thương lái, nhà máy đối chiếu bằng sổ tay."],
 ft:["Tập hợp chi phí theo đối tượng (ao, chuồng, mùa vụ)","Theo dõi kho vật tư, thức ăn theo hạn dùng","Tính giá thành, lãi lỗ theo mùa vụ","Báo cáo quản trị theo khu vực sản xuất"],
 mo:"giống, thức ăn, thuốc, phân bón",ncc:"nhà cung cấp giống, thức ăn",kh:"nhà máy chế biến, thương lái",dt:"theo từng ao, chuồng, mùa vụ"}
];
