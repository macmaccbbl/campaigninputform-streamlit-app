/* AUDITRAX — UAT draft. English lives in the HTML; Vietnamese is below. */
(function () {
  "use strict";

  var VI = {
    "skip": "Bỏ qua đến nội dung",
    "nav.services": "Dịch vụ",
    "nav.process": "Quy trình",
    "nav.engagement": "Hình thức hợp tác",
    "nav.contact": "Liên hệ",
    "cta.call": "Đặt lịch trao đổi",
    "cta.process": "Xem quy trình làm việc",
    "menu": "Menu",

    "hero.title": "Phần mềm có dấu vết rõ ràng.",
    "hero.lead": "AUDITRAX là công ty phần mềm mới tại Việt Nam. Chúng tôi xây dựng nền tảng web, ứng dụng di động và hệ thống doanh nghiệp, đồng thời liên kết mỗi yêu cầu với mã nguồn, bài kiểm thử và bản phát hành đã hiện thực hóa yêu cầu đó.",

    "trace.title": "Hồ sơ truy vết",
    "trace.k1": "Yêu cầu",
    "trace.t1": "Hóa đơn trên 50.000.000 ₫ cần người duyệt thứ hai",
    "trace.k2": "Thiết kế",
    "trace.t2": "Luồng phê duyệt v2 đã rà soát cùng phòng tài chính",
    "trace.k3": "Mã nguồn",
    "trace.t3": "4 tệp thay đổi",
    "trace.k4": "Kiểm thử",
    "trace.t4": "Đạt 26/26 bài kiểm thử",
    "trace.k5": "Phát hành",
    "trace.t5": "đã triển khai lên môi trường chính thức",
    "trace.caption": "Mỗi thay đổi bạn phê duyệt đều đi kèm một hồ sơ như thế này.",
    "seal.ring": "★ AUDITRAX ★ KHÁCH HÀNG XÁC NHẬN",
    "seal.center": "ĐÃ DUYỆT",
    "seal.ring2": "★ AUDITRAX ★ ĐÃ TIẾP NHẬN",
    "seal.center2": "ĐÃ NHẬN",

    "services.title": "Chúng tôi xây dựng gì",
    "services.lead": "Từ phiên bản đầu tiên cho một ý tưởng mới đến khắc phục hệ thống mà đội ngũ của bạn đang phụ thuộc.",
    "services.col1": "Dịch vụ",
    "services.col2": "Phạm vi",
    "services.col3": "Phát hành đầu tiên",
    "s1.name": "Nền tảng web",
    "s1.desc": "Cổng khách hàng, công cụ nội bộ, hệ thống đặt lịch và đặt hàng.",
    "s1.time": "8–12 tuần",
    "s2.name": "Ứng dụng di động",
    "s2.desc": "Ứng dụng iOS và Android từ một mã nguồn, hỗ trợ chế độ ngoại tuyến khi đội ngũ của bạn cần.",
    "s2.time": "10–14 tuần",
    "s3.name": "Hệ thống doanh nghiệp và tích hợp",
    "s3.desc": "Kết nối bán hàng, kho và kế toán. Bao gồm tích hợp hóa đơn điện tử và phần mềm kế toán trong nước.",
    "s3.time": "6–10 tuần",
    "s4.name": "Kiểm định và cứu dự án phần mềm",
    "s4.desc": "Đánh giá độc lập hệ thống bạn đang có: chất lượng mã nguồn, bảo mật và kế hoạch xử lý những vấn đề quan trọng nhất trước.",
    "s4.time": "2–3 tuần",
    "s5.name": "Kiểm thử và tự động hóa",
    "s5.desc": "Bộ kiểm thử tự động và kiểm tra trước phát hành, để mỗi lần cập nhật không làm hỏng những gì đang chạy tốt.",
    "s5.time": "4–6 tuần",
    "s6.name": "Hạ tầng đám mây và vận hành",
    "s6.desc": "Lưu trữ, giám sát, sao lưu và hỗ trợ trực sau khi ra mắt.",
    "s6.time": "Liên tục",

    "process.title": "Sáu bước, một hồ sơ xuyên suốt",
    "process.lead": "Mỗi bước kết thúc bằng một kết quả bạn có thể kiểm tra. Không bước nào tiếp tục cho đến khi bạn xác nhận.",
    "receive": "Bạn nhận được",
    "p1.name": "Khảo sát",
    "p1.desc": "Chúng tôi tìm hiểu cách doanh nghiệp của bạn đang vận hành và nơi phần mềm nên hỗ trợ.",
    "p1.doc": "Bản tóm tắt vấn đề và ước tính sơ bộ",
    "p2.name": "Đặc tả",
    "p2.desc": "Yêu cầu được viết bằng ngôn ngữ dễ hiểu, mỗi yêu cầu có một mã để theo dõi.",
    "p2.doc": "Phạm vi công việc đã ký, kèm mã yêu cầu",
    "p3.name": "Phát triển",
    "p3.desc": "Chu kỳ hai tuần. Cuối mỗi chu kỳ bạn thấy phần mềm chạy được.",
    "p3.doc": "Bản demo và nhật ký thay đổi mỗi hai tuần",
    "p4.name": "Kiểm chứng",
    "p4.desc": "Kiểm thử tự động và thủ công, mỗi bài kiểm thử gắn với một yêu cầu.",
    "p4.doc": "Báo cáo kiểm thử theo từng yêu cầu",
    "p5.name": "Nghiệm thu",
    "p5.desc": "Đội ngũ của bạn kiểm thử nghiệm thu (UAT) trên môi trường thử trước khi phát hành chính thức.",
    "p5.doc": "Biên bản nghiệm thu",
    "p6.name": "Phát hành và hỗ trợ",
    "p6.desc": "Chúng tôi triển khai, giám sát và xử lý sự cố trong thời gian phản hồi đã thỏa thuận.",
    "p6.doc": "Ghi chú phát hành và kế hoạch hỗ trợ",

    "eng.title": "Chọn cách chúng ta hợp tác",
    "eng.lead": "Chưa chắc hình thức nào phù hợp? Hãy bắt đầu bằng một buổi trao đổi, chúng tôi sẽ đề xuất.",
    "row.best": "Phù hợp với",
    "row.pay": "Cách thanh toán",
    "row.team": "Ai thực hiện",
    "row.start": "Bước đầu tiên",
    "e1.name": "Dự án trọn gói",
    "e1.best": "Mục tiêu rõ ràng với phạm vi xác định",
    "e1.pay": "Giá đã thống nhất, thanh toán theo mốc",
    "e1.team": "Trưởng dự án, 2–5 kỹ sư và kiểm thử viên",
    "e1.start": "Khảo sát và ký phạm vi",
    "e2.name": "Đội ngũ chuyên trách",
    "e2.best": "Sản phẩm tiếp tục phát triển",
    "e2.pay": "Hằng tháng, theo từng thành viên",
    "e2.team": "Tổ hợp kỹ năng do bạn chọn, chúng tôi quản lý",
    "e2.start": "Chu kỳ dùng thử hai tuần",
    "e3.name": "Kiểm định trước",
    "e3.best": "Phần mềm bạn đang có nhưng hoạt động chưa tốt",
    "e3.pay": "Phí cố định, trước mọi cam kết dài hạn",
    "e3.team": "Kỹ sư cấp cao và chuyên viên đánh giá bảo mật",
    "e3.start": "Quyền chỉ đọc vào mã nguồn và máy chủ",

    "promise.title": "Những gì bạn nhận được từ ngày đầu tiên",
    "pr1.name": "Bạn sở hữu mã nguồn",
    "pr1.desc": "Kho mã nằm trong tài khoản của bạn từ lần commit đầu tiên, không phải của chúng tôi.",
    "pr2.name": "Giờ làm việc trùng khớp",
    "pr2.desc": "Việt Nam (GMT+7) có giờ làm việc trùng với Singapore, Bangkok, Tokyo và Sydney.",
    "pr3.name": "Tiếng Anh và tiếng Việt",
    "pr3.desc": "Đặc tả, demo và báo cáo bằng ngôn ngữ đội ngũ của bạn sử dụng.",
    "pr4.name": "Báo giá dễ so sánh",
    "pr4.desc": "Báo giá chi tiết bằng VND hoặc USD, không có phí bản quyền ẩn.",

    "contact.title": "Cho chúng tôi biết bạn cần xây dựng gì",
    "contact.lead": "Chúng tôi phản hồi trong vòng một ngày làm việc với câu hỏi hoặc lịch hẹn trao đổi.",
    "contact.where": "Địa điểm",
    "contact.whereVal": "Việt Nam. Địa chỉ văn phòng sẽ được xác nhận sau.",
    "contact.channels": "Email và Zalo",
    "contact.channelsVal": "Sẽ hiển thị tại đây sau khi công ty và tên miền được đăng ký.",
    "f.name": "Họ và tên",
    "f.company": "Công ty",
    "f.email": "Email công việc",
    "f.phone": "Số điện thoại hoặc Zalo (không bắt buộc)",
    "f.need": "Bạn cần gì?",
    "need.1": "Một nền tảng web mới",
    "need.2": "Một ứng dụng di động",
    "need.3": "Kết nối các hệ thống hiện có",
    "need.4": "Kiểm định phần mềm chúng tôi đang có",
    "need.5": "Chưa chắc chắn",
    "f.budget": "Ngân sách dự kiến",
    "budget.1": "Dưới 250 triệu ₫",
    "budget.2": "Từ 250 triệu đến 1 tỷ ₫",
    "budget.3": "Trên 1 tỷ ₫",
    "budget.4": "Chưa chắc chắn",
    "f.msg": "Mô tả dự án của bạn",
    "err.name": "Vui lòng nhập họ và tên.",
    "err.email": "Nhập địa chỉ email, ví dụ ten@congty.vn.",
    "err.msg": "Thêm một hai câu về điều bạn muốn xây dựng.",
    "f.submit": "Gửi yêu cầu",
    "f.note": "Bản nháp UAT: biểu mẫu này chưa gửi thông tin đi.",
    "done.title": "Đã nhận yêu cầu",
    "done.thanks": "Cảm ơn",
    "done.body": "Đây là bản nháp UAT nên thông tin chưa được gửi đi. Trên trang chính thức, biểu mẫu sẽ được chuyển thẳng đến đội dự án của chúng tôi.",
    "done.again": "Gửi yêu cầu khác",

    "footer.legal": "© 2026 AUDITRAX. Công ty đang trong quá trình thành lập tại Việt Nam.",
    "footer.top": "Lên đầu trang",
    "uat": "Bản nháp UAT v0.1, chưa công khai"
  };

  var TITLES = {
    en: "AUDITRAX | Software house in Vietnam",
    vi: "AUDITRAX | Công ty phần mềm tại Việt Nam"
  };

  /* ---------- Seal ring text: spread evenly around the circle ---------- */
  var RING = 2 * Math.PI * 50 - 8;
  function fitRings() {
    document.querySelectorAll(".seal textPath").forEach(function (tp) {
      var text = tp.parentNode;
      text.style.letterSpacing = "0px";
      var len = tp.getComputedTextLength();
      if (!len) return; // not rendered yet (hidden)
      text.style.letterSpacing = ((RING - len) / tp.textContent.length) + "px";
    });
  }

  /* ---------- Language ---------- */
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var english = new Map();
  nodes.forEach(function (el) { english.set(el, el.innerHTML); });

  function setLang(lang) {
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = lang === "vi" && VI[key] ? VI[key] : english.get(el);
      if (el instanceof SVGElement) el.textContent = value;
      else el.innerHTML = value;
    });
    document.documentElement.lang = lang;
    document.title = TITLES[lang];
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    try { localStorage.setItem("auditrax-lang", lang); } catch (e) { /* private mode */ }
    fitRings();
  }

  function initialLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "vi" || q === "en") return q;
    try {
      var saved = localStorage.getItem("auditrax-lang");
      if (saved) return saved;
    } catch (e) { /* ignore */ }
    return (navigator.language || "").toLowerCase().indexOf("vi") === 0 ? "vi" : "en";
  }

  document.querySelectorAll(".lang-btn").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  var start = initialLang();
  if (start !== "en") setLang(start);
  fitRings();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitRings);

  /* ---------- Header ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function () {
    var open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      menuBtn.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }
  });

  /* ---------- Contact form (UAT: nothing is sent) ---------- */
  var form = document.getElementById("contact-form");
  var done = document.getElementById("form-done");
  var checks = [
    { input: "f-name", error: "e-name", ok: function (v) { return v.trim().length > 0; } },
    { input: "f-email", error: "e-email", ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
    { input: "f-msg", error: "e-msg", ok: function (v) { return v.trim().length >= 10; } }
  ];

  function validate(check) {
    var input = document.getElementById(check.input);
    var error = document.getElementById(check.error);
    var valid = check.ok(input.value);
    input.setAttribute("aria-invalid", String(!valid));
    if (valid) input.removeAttribute("aria-describedby");
    else input.setAttribute("aria-describedby", check.error);
    error.hidden = valid;
    return valid;
  }

  checks.forEach(function (check) {
    var input = document.getElementById(check.input);
    input.addEventListener("blur", function () { if (input.value) validate(check); });
    input.addEventListener("input", function () { if (input.getAttribute("aria-invalid") === "true") validate(check); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;
    checks.forEach(function (check) {
      if (!validate(check) && !firstBad) firstBad = document.getElementById(check.input);
    });
    if (firstBad) { firstBad.focus(); return; }
    document.getElementById("done-name").textContent = document.getElementById("f-name").value.trim();
    done.hidden = false;
    fitRings();
    done.focus();
  });

  document.getElementById("form-reset").addEventListener("click", function () {
    form.reset();
    done.hidden = true;
    document.getElementById("f-name").focus();
  });
})();
