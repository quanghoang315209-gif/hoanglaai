// Ngân hàng câu hỏi Kiểm tra Học kì I - Môn Tin học 12 (2026–2027)
// Nội dung: Bài 6 – Bài 11

const EXAM_DATA = {
  title: "KIỂM TRA HỌC KÌ I - MÔN TIN HỌC 12",
  schoolYear: "NĂM HỌC 2026–2027",
  scope: "Nội dung: Bài 6 – Bài 11",
  part1: [
    {
      id: 1,
      level: "NB",
      question: "Hành vi nào sau đây phù hợp khi giao tiếp trên không gian mạng?",
      options: [
        "Dùng lời lẽ thô tục khi tranh luận.",
        "Sử dụng ngôn từ lịch sự, tôn trọng người khác.",
        "Chia sẻ thông tin cá nhân của người khác khi chưa được đồng ý.",
        "Bình luận công kích người có ý kiến khác mình."
      ],
      answer: 1,
      explanation: "Giao tiếp văn minh trên không gian mạng đòi hỏi sử dụng ngôn từ lịch sự, tôn trọng người khác."
    },
    {
      id: 2,
      level: "NB",
      question: "Hành vi nào sau đây là bắt nạt trên mạng?",
      options: [
        "Liên tục gửi tin nhắn đe dọa, chế giễu một bạn cùng lớp.",
        "Gửi lời chúc mừng sinh nhật bạn.",
        "Hỏi bài thầy cô qua nhóm lớp.",
        "Chia sẻ tài liệu học tập cho bạn."
      ],
      answer: 0,
      explanation: "Liên tục gửi tin nhắn đe dọa, chế giễu người khác là hành vi bắt nạt trên không gian mạng."
    },
    {
      id: 3,
      level: "NB",
      question: "Để bảo vệ thông tin cá nhân trên mạng, em KHÔNG nên",
      options: [
        "Đặt mật khẩu mạnh.",
        "Bật xác thực hai lớp.",
        "Đăng xuất tài khoản khi dùng máy tính công cộng.",
        "Công khai số điện thoại, địa chỉ nhà, mật khẩu lên mạng xã hội."
      ],
      answer: 3,
      explanation: "Không được công khai thông tin nhạy cảm như số điện thoại, địa chỉ nhà, mật khẩu lên mạng xã hội."
    },
    {
      id: 4,
      level: "NB",
      question: "Trong giao tiếp qua tin nhắn, việc viết toàn bộ bằng CHỮ IN HOA thường bị hiểu là",
      options: [
        "Thể hiện sự lịch sự.",
        "Thể hiện sự vui vẻ.",
        "Đang la hét, tức giận.",
        "Đang muốn kết bạn."
      ],
      answer: 2,
      explanation: "Theo quy tắc ứng xử trên mạng, viết toàn bộ chữ in hoa thường mang nghĩa đang la hét hoặc tức giận."
    },
    {
      id: 5,
      level: "NB",
      question: "Khi muốn sử dụng hình ảnh, bài viết của người khác để đăng lên mạng, em nên",
      options: [
        "Tự nhận là của mình.",
        "Xin phép tác giả và ghi rõ nguồn.",
        "Chỉnh sửa rồi đăng mà không cần ghi nguồn.",
        "Đăng ngay vì nội dung trên mạng là miễn phí."
      ],
      answer: 1,
      explanation: "Cần tôn trọng bản quyền bằng cách xin phép tác giả và ghi rõ nguồn khi sử dụng."
    },
    {
      id: 6,
      level: "TH",
      question: "Vì sao cần kiểm chứng thông tin trước khi chia sẻ trên mạng?",
      options: [
        "Để tránh lan truyền tin giả, gây hoang mang và có thể vi phạm pháp luật.",
        "Để bài đăng có nhiều lượt thích hơn.",
        "Để thông tin được lan truyền nhanh hơn.",
        "Vì mạng xã hội bắt buộc người dùng phải kiểm chứng."
      ],
      answer: 0,
      explanation: "Kiểm chứng thông tin giúp ngăn chặn tin giả, tránh gây hoang mang dư luận và tránh vi phạm pháp luật."
    },
    {
      id: 7,
      level: "TH",
      question: "Hành vi nào sau đây xâm phạm quyền riêng tư của người khác trên không gian mạng?",
      options: [
        "Chia sẻ lại bài viết công khai của trang báo chính thống kèm ghi nguồn.",
        "Bình luận góp ý lịch sự dưới bài đăng của bạn.",
        "Gửi lời mời kết bạn cho bạn cùng lớp.",
        "Chụp màn hình tin nhắn riêng của bạn rồi đăng lên mạng khi chưa được bạn đồng ý."
      ],
      answer: 3,
      explanation: "Đăng tải tin nhắn riêng tư của người khác khi chưa được đồng ý là hành vi xâm phạm quyền riêng tư."
    },
    {
      id: 8,
      level: "TH",
      question: "Bắt nạt trên mạng có thể gây hậu quả nghiêm trọng hơn bắt nạt trực tiếp vì",
      options: [
        "Chỉ diễn ra trong giờ học.",
        "Nội dung lan truyền nhanh, tồn tại lâu, khó xóa và người bắt nạt có thể ẩn danh.",
        "Người bị bắt nạt luôn biết rõ người bắt nạt là ai.",
        "Không ai có thể nhìn thấy nội dung bắt nạt."
      ],
      answer: 1,
      explanation: "Trên mạng, nội dung lan truyền nhanh chóng, lưu trữ lâu dài, khó xóa bỏ và kẻ xấu có thể ẩn danh."
    },
    {
      id: 9,
      level: "TH",
      question: "Tính ẩn danh trên không gian mạng có thể khiến một số người",
      options: [
        "Luôn cư xử lịch sự hơn ngoài đời.",
        "Không thể đăng bài lên mạng xã hội.",
        "Dễ có lời nói, hành vi thiếu chuẩn mực vì nghĩ rằng mình không bị phát hiện.",
        "Bị khóa tài khoản ngay lập tức."
      ],
      answer: 2,
      explanation: "Sự ẩn danh làm một số người chủ quan, thiếu kiềm chế và dễ có hành vi thiếu chuẩn mực."
    },
    {
      id: 10,
      level: "VD",
      question: "Bạn Hoa liên tục nhận được tin nhắn chế giễu, đe dọa từ một tài khoản lạ. Hoa nên làm gì?",
      options: [
        "Đáp trả bằng lời lẽ xúc phạm tương tự.",
        "Giữ im lặng, không cho ai biết.",
        "Lưu lại bằng chứng, chặn tài khoản và báo cho cha mẹ, thầy cô hoặc cơ quan chức năng.",
        "Xóa hết tin nhắn ngay để quên chuyện đó."
      ],
      answer: 2,
      explanation: "Khi bị bắt nạt trên mạng, cần lưu bằng chứng, chặn tài khoản và nhờ người lớn hoặc cơ quan chức năng hỗ trợ."
    },
    {
      id: 11,
      level: "VD",
      question: "Bạn An nhận được tin nhắn từ tài khoản lạ đề nghị cung cấp mật khẩu để “nhận quà tặng”. Cách xử lí phù hợp nhất là",
      options: [
        "Không cung cấp mật khẩu, chặn và báo cáo tài khoản đó.",
        "Cung cấp mật khẩu vì quà tặng có giá trị.",
        "Gửi mật khẩu cho bạn thân để nhờ nhận quà giúp.",
        "Chia sẻ tin nhắn kèm mật khẩu lên nhóm lớp để hỏi ý kiến."
      ],
      answer: 0,
      explanation: "Tuyệt đối không cung cấp mật khẩu cho người lạ, hãy chặn và báo cáo tài khoản lừa đảo."
    },
    {
      id: 12,
      level: "VD",
      question: "Một bạn đăng bình luận chê bai em trong nhóm chat của lớp. Cách ứng xử phù hợp là",
      options: [
        "Đăng bài nói xấu lại bạn đó.",
        "Rủ các bạn khác cùng tẩy chay bạn đó.",
        "Rời khỏi nhóm lớp và không bao giờ tham gia lại.",
        "Bình tĩnh, nhắn riêng trao đổi lịch sự với bạn; nếu tiếp diễn thì báo giáo viên chủ nhiệm."
      ],
      answer: 3,
      explanation: "Cần bình tĩnh trao đổi riêng một cách lịch sự; nếu không cải thiện thì nhờ giáo viên hỗ trợ."
    },
    {
      id: 13,
      level: "NB",
      question: "HTML là viết tắt của cụm từ nào?",
      options: [
        "HighText Machine Language.",
        "HyperText Markup Language.",
        "HyperTool Multi Language.",
        "Home Tool Markup Language."
      ],
      answer: 1,
      explanation: "HTML là viết tắt của HyperText Markup Language (Ngôn ngữ đánh dấu siêu văn bản)."
    },
    {
      id: 14,
      level: "NB",
      question: "HTML là",
      options: [
        "Ngôn ngữ đánh dấu siêu văn bản dùng để xây dựng cấu trúc trang web.",
        "Ngôn ngữ lập trình dùng để tính toán số học.",
        "Hệ quản trị cơ sở dữ liệu.",
        "Phần mềm trình duyệt web."
      ],
      answer: 0,
      explanation: "HTML là ngôn ngữ đánh dấu siêu văn bản dùng để tạo cấu trúc và nội dung cho trang web."
    },
    {
      id: 15,
      level: "NB",
      question: "Tệp văn bản HTML thường có phần mở rộng là",
      options: [
        ".docx",
        ".css",
        ".html",
        ".xlsx"
      ],
      answer: 2,
      explanation: "Tệp HTML có phần mở rộng là .html (hoặc .htm)."
    },
    {
      id: 16,
      level: "NB",
      question: "Dòng khai báo loại tài liệu HTML5 đặt ở đầu tệp là",
      options: [
        "<html5>",
        "<head>",
        "<doc html>",
        "<!DOCTYPE html>"
      ],
      answer: 3,
      explanation: "Khai báo chuẩn của tài liệu HTML5 ở dòng đầu tiên là <!DOCTYPE html>."
    },
    {
      id: 17,
      level: "NB",
      question: "Nội dung được hiển thị trong cửa sổ trình duyệt được đặt trong cặp thẻ nào?",
      options: [
        "<head>...</head>",
        "<body>...</body>",
        "<title>...</title>",
        "<meta>...</meta>"
      ],
      answer: 1,
      explanation: "Phần nội dung hiển thị trên trang web được đặt bên trong cặp thẻ <body>...</body>."
    },
    {
      id: 18,
      level: "NB",
      question: "Cú pháp viết chú thích trong mã HTML là",
      options: [
        "<!-- chú thích -->",
        "// chú thích",
        "/* chú thích */",
        "# chú thích"
      ],
      answer: 0,
      explanation: "Chú thích trong HTML được viết giữa cặp dấu <!-- và -->."
    },
    {
      id: 19,
      level: "NB",
      question: "Thẻ nào sau đây là thẻ rỗng (không có thẻ đóng)?",
      options: [
        "<p>",
        "<h1>",
        "<body>",
        "<br>"
      ],
      answer: 3,
      explanation: "<br> là thẻ rỗng (void element), không có thẻ đóng."
    },
    {
      id: 20,
      level: "TH",
      question: "Thẻ <title> được đặt trong phần nào của trang web và có tác dụng gì?",
      options: [
        "Trong <body>, hiển thị tiêu đề lớn đầu trang.",
        "Trong <head>, hiển thị tiêu đề trên thanh tab của trình duyệt.",
        "Trong <body>, hiển thị chân trang.",
        "Ngoài thẻ <html>, khai báo phiên bản HTML."
      ],
      answer: 1,
      explanation: "Thẻ <title> nằm trong <head> và quy định tiêu đề hiển thị trên tab trình duyệt."
    },
    {
      id: 21,
      level: "TH",
      question: "Một phần tử HTML thông thường gồm",
      options: [
        "Chỉ có thẻ đóng.",
        "Chỉ có nội dung.",
        "Thẻ mở, nội dung và thẻ đóng.",
        "Tên tệp và đường dẫn."
      ],
      answer: 2,
      explanation: "Phần tử HTML thông thường gồm thẻ mở, nội dung và thẻ đóng."
    },
    {
      id: 22,
      level: "TH",
      question: "Khai báo <meta charset=\"UTF-8\"> trong phần <head> có tác dụng",
      options: [
        "Giúp trang web hiển thị đúng các kí tự tiếng Việt có dấu.",
        "Làm chữ trên trang to hơn.",
        "Đổi màu nền trang web.",
        "Tạo tiêu đề cho trang web."
      ],
      answer: 0,
      explanation: "charset=\"UTF-8\" khai báo bảng mã Unicode UTF-8 giúp hiển thị đúng tiếng Việt có dấu."
    },
    {
      id: 23,
      level: "TH",
      question: "Thuộc tính của một phần tử HTML được khai báo ở đâu?",
      options: [
        "Trong thẻ đóng, dạng tên=giá trị.",
        "Bên ngoài phần tử, sau thẻ đóng.",
        "Giữa nội dung của phần tử.",
        "Trong thẻ mở, dạng tên=\"giá trị\"."
      ],
      answer: 3,
      explanation: "Thuộc tính luôn được đặt trong thẻ mở với cú pháp tên=\"giá trị\"."
    },
    {
      id: 24,
      level: "TH",
      question: "Đoạn mã nào sau đây lồng các thẻ đúng quy tắc?",
      options: [
        "<p><b>Xin chào</p></b>",
        "<b><p>Xin chào</b></p>",
        "<p><b>Xin chào</b></p>",
        "<p>Xin chào<b></p>"
      ],
      answer: 2,
      explanation: "Thẻ mở sau phải được đóng trước (lồng nhau hợp lệ: <p><b>...</b></p>)."
    },
    {
      id: 25,
      level: "VD",
      question: "Cho đoạn mã: <html><head><title>Lớp 12</title></head><body><h1>Tin học</h1></body></html>. Khi mở bằng trình duyệt, dòng chữ hiển thị trên thanh tab là",
      options: [
        "Lớp 12",
        "Tin học",
        "html",
        "Lớp 12 Tin học"
      ],
      answer: 0,
      explanation: "Nội dung trong <title>Lớp 12</title> sẽ hiển thị trên thanh tab của trình duyệt."
    },
    {
      id: 26,
      level: "VD",
      question: "Bạn Nam soạn mã HTML bằng Notepad và lưu tệp với tên trangchu.txt. Khi mở bằng trình duyệt, Nam chỉ thấy toàn bộ mã nguồn. Nguyên nhân là",
      options: [
        "Thiếu thẻ <title>.",
        "Trình duyệt bị lỗi.",
        "Tệp phải được lưu với phần mở rộng .html.",
        "Notepad không soạn được mã HTML."
      ],
      answer: 2,
      explanation: "Tệp lưu với đuôi .txt được trình duyệt hiểu là văn bản thuần, cần lưu với phần mở rộng .html."
    },
    {
      id: 27,
      level: "VD",
      question: "Đoạn mã nào sau đây có cấu trúc cơ bản đúng của một trang web?",
      options: [
        "<html><body><head><title>T</title></head>Nội dung</body></html>",
        "<head><html><title>T</title></html><body>Nội dung</body></head>",
        "<body><title>T</title><html>Nội dung</html></body>",
        "<html><head><title>T</title></head><body>Nội dung</body></html>"
      ],
      answer: 3,
      explanation: "Cấu trúc chuẩn: <html> chứa <head> (chứa <title>) và <body>."
    },
    {
      id: 28,
      level: "VD",
      question: "Trang web hiển thị chữ “Xin chào” thành “Xin chÃo”. Cách khắc phục phù hợp là",
      options: [
        "Thay thẻ <p> bằng thẻ <h1>.",
        "Thêm <meta charset=\"UTF-8\"> vào phần <head> và lưu tệp với bảng mã UTF-8.",
        "Đổi phần mở rộng tệp thành .txt.",
        "Xóa thẻ <!DOCTYPE html>."
      ],
      answer: 1,
      explanation: "Lỗi font tiếng Việt xảy ra do thiếu khai báo bảng mã UTF-8 trong <head> hoặc lưu tệp sai mã."
    },
    {
      id: 29,
      level: "NB",
      question: "Thẻ tiêu đề có cỡ chữ lớn nhất là",
      options: [
        "<h6>",
        "<head>",
        "<h1>",
        "<title>"
      ],
      answer: 2,
      explanation: "<h1> là thẻ tiêu đề cấp cao nhất và có cỡ chữ mặc định lớn nhất."
    },
    {
      id: 30,
      level: "NB",
      question: "HTML có bao nhiêu cấp thẻ tiêu đề (heading)?",
      options: [
        "3.",
        "4.",
        "8.",
        "6."
      ],
      answer: 3,
      explanation: "HTML có 6 cấp thẻ tiêu đề từ <h1> đến <h6>."
    },
    {
      id: 31,
      level: "NB",
      question: "Thẻ dùng để tạo một đoạn văn bản là",
      options: [
        "<p>",
        "<br>",
        "<hr>",
        "<pre>"
      ],
      answer: 0,
      explanation: "Thẻ <p> (paragraph) dùng để tạo một đoạn văn bản."
    },
    {
      id: 32,
      level: "NB",
      question: "Thẻ dùng để ngắt xuống dòng mới (không tạo đoạn mới) là",
      options: [
        "<p>",
        "<br>",
        "<hr>",
        "<li>"
      ],
      answer: 1,
      explanation: "Thẻ <br> (break) dùng để ngắt xuống dòng trong cùng đoạn văn."
    },
    {
      id: 33,
      level: "NB",
      question: "Thẻ nào dùng để in đậm, nhấn mạnh nội dung quan trọng?",
      options: [
        "<em>",
        "<sub>",
        "<u>",
        "<strong>"
      ],
      answer: 3,
      explanation: "Thẻ <strong> dùng để nhấn mạnh nội dung quan trọng và hiển thị chữ in đậm."
    },
    {
      id: 34,
      level: "NB",
      question: "Thẻ nào dùng để in nghiêng, nhấn mạnh nội dung?",
      options: [
        "<b>",
        "<em>",
        "<sup>",
        "<hr>"
      ],
      answer: 1,
      explanation: "Thẻ <em> (emphasized) dùng để nhấn mạnh nội dung và hiển thị chữ in nghiêng."
    },
    {
      id: 35,
      level: "NB",
      question: "Thẻ <hr> dùng để",
      options: [
        "Tạo đường kẻ ngang.",
        "Tạo tiêu đề.",
        "In đậm chữ.",
        "Xuống dòng."
      ],
      answer: 0,
      explanation: "Thẻ <hr> (horizontal rule) tạo một đường kẻ ngang phân cách nội dung."
    },
    {
      id: 36,
      level: "TH",
      question: "Trong mã HTML, nếu gõ nhiều dấu cách liên tiếp giữa hai từ thì trình duyệt hiển thị",
      options: [
        "Đúng số dấu cách đã gõ.",
        "Không có dấu cách nào.",
        "Chỉ một dấu cách.",
        "Một dòng trống."
      ],
      answer: 2,
      explanation: "Trình duyệt tự động gộp nhiều dấu cách liên tiếp trong mã nguồn HTML thành một dấu cách."
    },
    {
      id: 37,
      level: "TH",
      question: "Điểm khác nhau giữa thẻ <hr> và thẻ <br> là",
      options: [
        "<hr> dùng để in đậm chữ; <br> dùng để in nghiêng chữ.",
        "<hr> có thẻ đóng </hr>; <br> có thẻ đóng </br>.",
        "<hr> tạo tiêu đề; <br> tạo đoạn văn.",
        "<hr> tạo đường kẻ ngang phân cách nội dung; <br> chỉ ngắt xuống dòng."
      ],
      answer: 3,
      explanation: "<hr> vẽ đường kẻ ngang phân cách, còn <br> chỉ ngắt xuống dòng mới."
    },
    {
      id: 38,
      level: "TH",
      question: "Điểm khác nhau giữa thẻ <p> và thẻ <br> là",
      options: [
        "<p> tạo đoạn văn mới có khoảng cách với đoạn khác; <br> chỉ xuống dòng trong cùng đoạn.",
        "<p> chỉ xuống dòng; <br> tạo đoạn văn mới.",
        "<p> là thẻ rỗng; <br> có thẻ đóng.",
        "Hai thẻ hoàn toàn giống nhau."
      ],
      answer: 0,
      explanation: "<p> tạo đoạn văn bản riêng biệt có khoảng cách trên dưới; <br> chỉ xuống dòng trong đoạn."
    },
    {
      id: 39,
      level: "TH",
      question: "Phát biểu nào đúng về hai thẻ <b> và <strong>?",
      options: [
        "<b> in nghiêng, <strong> in đậm.",
        "Cả hai mặc định hiển thị chữ đậm; <strong> còn mang ý nghĩa nhấn mạnh nội dung quan trọng.",
        "<strong> không hiển thị gì trên trình duyệt.",
        "<b> chỉ dùng được trong bảng."
      ],
      answer: 1,
      explanation: "<b> chỉ in đậm về mặt hình thức, trong khi <strong> vừa in đậm vừa mang ngữ nghĩa nhấn mạnh quan trọng."
    },
    {
      id: 40,
      level: "TH",
      question: "Các thẻ tiêu đề từ <h1> đến <h6> khác nhau ở điểm nào?",
      options: [
        "<h1> đến <h6> có cỡ chữ mặc định tăng dần.",
        "Chỉ <h1> mới hiển thị chữ đậm.",
        "Mức độ quan trọng và cỡ chữ mặc định giảm dần từ <h1> đến <h6>.",
        "<h6> luôn hiển thị ở đầu trang web."
      ],
      answer: 2,
      explanation: "Từ <h1> đến <h6>, mức độ quan trọng và kích thước chữ mặc định giảm dần."
    },
    {
      id: 41,
      level: "VD",
      question: "Để hiển thị công thức hóa học H₂O trên trang web, ta viết",
      options: [
        "H<sup>2</sup>O",
        "H<b>2</b>O",
        "H<i>2</i>O",
        "H<sub>2</sub>O"
      ],
      answer: 3,
      explanation: "Thẻ <sub> tạo chỉ số dưới, phù hợp để viết chỉ số trong công thức hóa học H₂O."
    },
    {
      id: 42,
      level: "VD",
      question: "Để hiển thị x² (x bình phương) trên trang web, ta viết",
      options: [
        "x<sub>2</sub>",
        "x<sup>2</sup>",
        "x<em>2</em>",
        "x<small>2</small>"
      ],
      answer: 1,
      explanation: "Thẻ <sup> tạo chỉ số trên (số mũ), dùng để viết x²."
    },
    {
      id: 43,
      level: "VD",
      question: "Cho đoạn mã: <p>Tin     học     12</p>. Trình duyệt hiển thị",
      options: [
        "Tin     học     12",
        "Tin học 12",
        "Mỗi từ Tin, học, 12 nằm trên một dòng riêng",
        "Tinhọc12"
      ],
      answer: 1,
      explanation: "Nhiều khoảng trắng liên tiếp được gộp thành 1 khoảng trắng duy nhất."
    },
    {
      id: 44,
      level: "VD",
      question: "Để hiển thị dòng “Giá: 50.000 đồng”, trong đó “50.000” vừa đậm vừa nghiêng, đoạn mã đúng là",
      options: [
        "<p>Giá: <strong><em>50.000</strong></em> đồng</p>",
        "<p>Giá: <strong>50.000<em></strong> đồng</p>",
        "<p>Giá: <strong><em>50.000</em></strong> đồng</p>",
        "<p><strong>Giá: 50.000 đồng</strong></p>"
      ],
      answer: 2,
      explanation: "Cần lồng thẻ <strong> và <em> đúng thứ tự đóng mở bao quanh phần chữ \"50.000\"."
    },
    {
      id: 45,
      level: "VD",
      question: "Cho đoạn mã: <h1>A</h1><h3>B</h3><p>C</p>. Phát biểu nào đúng?",
      options: [
        "Chữ C có cỡ lớn nhất.",
        "Chữ B có cỡ lớn hơn chữ A.",
        "Ba chữ A, B, C hiển thị trên cùng một dòng.",
        "Chữ A có cỡ chữ lớn nhất."
      ],
      answer: 3,
      explanation: "Chữ A nằm trong thẻ <h1> nên có cỡ chữ mặc định lớn nhất."
    },
    {
      id: 46,
      level: "VD",
      question: "Cho đoạn mã: <p>Dòng 1<br>Dòng 2</p><p>Dòng 3</p>. Phát biểu nào đúng về kết quả hiển thị?",
      options: [
        "Cả ba dòng chữ hiển thị trên cùng một dòng.",
        "“Dòng 1” và “Dòng 2” nằm trên hai dòng trong cùng một đoạn; “Dòng 3” thuộc một đoạn văn mới.",
        "“Dòng 2” và “Dòng 3” nằm trong cùng một đoạn văn.",
        "Chỉ hiển thị “Dòng 1” và “Dòng 3”."
      ],
      answer: 1,
      explanation: "<br> ngắt dòng trong cùng đoạn <p> thứ nhất; thẻ <p> thứ hai tạo đoạn mới cho Dòng 3."
    },
    {
      id: 47,
      level: "NB",
      question: "Thẻ dùng để tạo danh sách không có thứ tự (đánh dấu bằng kí hiệu) là",
      options: [
        "<ol>",
        "<dl>",
        "<ul>",
        "<li>"
      ],
      answer: 2,
      explanation: "<ul> (unordered list) tạo danh sách không có thứ tự."
    },
    {
      id: 48,
      level: "NB",
      question: "Thẻ dùng để tạo danh sách có thứ tự (đánh số) là",
      options: [
        "<ol>",
        "<ul>",
        "<dt>",
        "<td>"
      ],
      answer: 0,
      explanation: "<ol> (ordered list) tạo danh sách có thứ tự."
    },
    {
      id: 49,
      level: "NB",
      question: "Mỗi mục trong danh sách <ul> hoặc <ol> được đặt trong thẻ",
      options: [
        "<dd>",
        "<tr>",
        "<th>",
        "<li>"
      ],
      answer: 3,
      explanation: "Thẻ <li> (list item) dùng cho từng mục trong danh sách <ul> và <ol>."
    },
    {
      id: 50,
      level: "NB",
      question: "Danh sách mô tả được tạo bởi bộ thẻ nào?",
      options: [
        "<ul>, <li>",
        "<dl>, <dt>, <dd>",
        "<ol>, <li>",
        "<table>, <tr>, <td>"
      ],
      answer: 1,
      explanation: "Danh sách mô tả (description list) dùng bộ thẻ <dl>, <dt> (thuật ngữ) và <dd> (mô tả)."
    },
    {
      id: 51,
      level: "NB",
      question: "Trong bảng HTML, thẻ dùng để tạo một hàng là",
      options: [
        "<td>",
        "<th>",
        "<tr>",
        "<table>"
      ],
      answer: 2,
      explanation: "Thẻ <tr> (table row) tạo một hàng trong bảng."
    },
    {
      id: 52,
      level: "NB",
      question: "Trong bảng HTML, thẻ dùng để tạo một ô dữ liệu là",
      options: [
        "<td>",
        "<tr>",
        "<li>",
        "<dt>"
      ],
      answer: 0,
      explanation: "Thẻ <td> (table data) tạo một ô dữ liệu trong bảng."
    },
    {
      id: 53,
      level: "NB",
      question: "Thẻ dùng để tạo tiêu đề (chú thích) cho bảng là",
      options: [
        "<title>",
        "<head>",
        "<th>",
        "<caption>"
      ],
      answer: 3,
      explanation: "Thẻ <caption> đặt bên trong <table> dùng để tạo tiêu đề cho bảng."
    },
    {
      id: 54,
      level: "NB",
      question: "Thẻ <th> trong bảng dùng để tạo",
      options: [
        "Một hàng mới.",
        "Ô tiêu đề, mặc định chữ in đậm và căn giữa.",
        "Đường viền bảng.",
        "Một bảng mới."
      ],
      answer: 1,
      explanation: "Thẻ <th> (table header) tạo ô tiêu đề của bảng, mặc định in đậm và căn giữa."
    },
    {
      id: 55,
      level: "TH",
      question: "Với thẻ <ol type=\"A\">, các mục trong danh sách được đánh số theo dạng",
      options: [
        "a, b, c,...",
        "I, II, III,...",
        "A, B, C,...",
        "1, 2, 3,..."
      ],
      answer: 2,
      explanation: "Thuộc tính type=\"A\" đánh dấu thứ tự bằng chữ cái in hoa A, B, C,..."
    },
    {
      id: 56,
      level: "TH",
      question: "Thẻ <ol start=\"5\"> cho biết danh sách",
      options: [
        "Bắt đầu đánh số từ 5.",
        "Có tối đa 5 mục.",
        "Đánh số cách nhau 5 đơn vị.",
        "Có cỡ chữ 5."
      ],
      answer: 0,
      explanation: "Thuộc tính start=\"5\" quy định số thứ tự bắt đầu của danh sách là 5."
    },
    {
      id: 57,
      level: "TH",
      question: "Để một ô trong bảng chiếm (gộp) 3 cột, ta dùng thuộc tính",
      options: [
        "rowspan=\"3\"",
        "cols=\"3\"",
        "span=\"3\"",
        "colspan=\"3\""
      ],
      answer: 3,
      explanation: "Thuộc tính colspan=\"3\" dùng để gộp 3 cột thành một ô."
    },
    {
      id: 58,
      level: "TH",
      question: "Thuộc tính rowspan=\"2\" trong thẻ <td> có tác dụng",
      options: [
        "Làm ô đó chiếm 2 cột.",
        "Làm ô đó chiếm 2 hàng.",
        "Tạo 2 bảng giống nhau.",
        "Tạo đường viền dày 2 pixel."
      ],
      answer: 1,
      explanation: "rowspan=\"2\" giúp ô đó kéo dài (gộp) qua 2 hàng."
    },
    {
      id: 59,
      level: "TH",
      question: "Theo mặc định, các mục trong danh sách <ul> được đánh dấu bằng",
      options: [
        "Chữ số 1, 2, 3.",
        "Chữ cái a, b, c.",
        "Dấu chấm tròn.",
        "Số La Mã."
      ],
      answer: 2,
      explanation: "Mặc định danh sách <ul> dùng dấu chấm tròn đặc (disc)."
    },
    {
      id: 60,
      level: "TH",
      question: "Để tạo danh sách lồng nhau, ta đặt danh sách con ở đâu?",
      options: [
        "Bên trong một thẻ <li> của danh sách ngoài.",
        "Bên trong thẻ <head>.",
        "Sau thẻ </html>.",
        "Bên trong thẻ <title>."
      ],
      answer: 0,
      explanation: "Danh sách con được đặt lồng bên trong một phần tử <li> của danh sách cha."
    },
    {
      id: 61,
      level: "VD",
      question: "Một bảng có 2 hàng, mỗi hàng 3 ô dữ liệu (không gộp ô) cần bao nhiêu thẻ <td>?",
      options: [
        "3.",
        "5.",
        "9.",
        "6."
      ],
      answer: 3,
      explanation: "2 hàng × 3 ô/hàng = 6 thẻ <td>."
    },
    {
      id: 62,
      level: "VD",
      question: "Danh sách <ol type=\"i\"> gồm 3 mục sẽ được đánh số là",
      options: [
        "1, 2, 3",
        "i, ii, iii",
        "a, b, c",
        "I, II, III"
      ],
      answer: 1,
      explanation: "type=\"i\" đánh số bằng chữ số La Mã viết thường: i, ii, iii."
    },
    {
      id: 63,
      level: "VD",
      question: "Cho đoạn mã: <ol start=\"3\"><li>An</li><li>Bình</li></ol>. Mục “Bình” được đánh số",
      options: [
        "2",
        "3",
        "4",
        "5"
      ],
      answer: 2,
      explanation: "Mục đầu tiên (An) là 3, mục tiếp theo (Bình) được đánh số 4."
    },
    {
      id: 64,
      level: "VD",
      question: "Để tạo bảng gồm 3 hàng, 2 cột (không gộp ô), ta cần",
      options: [
        "3 thẻ <tr>, mỗi thẻ <tr> chứa 2 thẻ <td>.",
        "2 thẻ <tr>, mỗi thẻ <tr> chứa 3 thẻ <td>.",
        "3 thẻ <td>, mỗi thẻ <td> chứa 2 thẻ <tr>.",
        "1 thẻ <tr> chứa 6 thẻ <td>."
      ],
      answer: 0,
      explanation: "Số thẻ <tr> là số hàng (3), số thẻ <td> trong mỗi <tr> là số cột (2)."
    },
    {
      id: 65,
      level: "VD",
      question: "Cho đoạn mã: <table border=\"1\"><tr><td rowspan=\"2\">X</td><td>Y</td></tr><tr><td>Z</td></tr></table>. Phát biểu nào đúng?",
      options: [
        "Ô X chiếm 2 cột.",
        "Bảng có 3 hàng.",
        "Ô X chiếm 2 hàng; bảng có 2 hàng, 2 cột.",
        "Ô Z nằm cùng hàng với ô Y."
      ],
      answer: 2,
      explanation: "Bảng có 2 thẻ <tr> (2 hàng), ô X dùng rowspan=\"2\" nên chiếm 2 hàng ở cột đầu."
    },
    {
      id: 66,
      level: "VD",
      question: "Cần trình bày các bước nấu ăn được đánh số 1, 2, 3; trong bước 1 có danh sách nguyên liệu dạng kí hiệu đầu dòng. Cách làm phù hợp là",
      options: [
        "Dùng <ul> bên ngoài, đặt <ol> trong thẻ <title>.",
        "Dùng <dl> cho tất cả.",
        "Dùng bảng <table> với thuộc tính colspan.",
        "Dùng <ol> bên ngoài, đặt <ul> bên trong thẻ <li> của bước 1."
      ],
      answer: 3,
      explanation: "Các bước có thứ tự dùng <ol>, danh sách nguyên liệu không thứ tự dùng <ul> đặt trong <li> bước 1."
    },
    {
      id: 67,
      level: "NB",
      question: "Thẻ dùng để tạo liên kết trong HTML là",
      options: [
        "<link>",
        "<a>",
        "<href>",
        "<url>"
      ],
      answer: 1,
      explanation: "Thẻ <a> (anchor) dùng để tạo siêu liên kết trong HTML."
    },
    {
      id: 68,
      level: "NB",
      question: "Thuộc tính nào của thẻ <a> chứa địa chỉ đích của liên kết?",
      options: [
        "href",
        "src",
        "alt",
        "target"
      ],
      answer: 0,
      explanation: "Thuộc tính href chứa đường dẫn đích của liên kết."
    },
    {
      id: 69,
      level: "NB",
      question: "Để liên kết được mở trong một tab mới của trình duyệt, ta dùng thuộc tính",
      options: [
        "target=\"_self\"",
        "target=\"_top\"",
        "target=\"_blank\"",
        "href=\"_new\""
      ],
      answer: 2,
      explanation: "Thuộc tính target=\"_blank\" mở trang đích trong tab hoặc cửa sổ mới."
    },
    {
      id: 70,
      level: "NB",
      question: "Giá trị nào của thuộc tính href dùng để tạo liên kết gửi thư điện tử?",
      options: [
        "email:abc@gmail.com",
        "http://abc@gmail.com",
        "send:abc@gmail.com",
        "mailto:abc@gmail.com"
      ],
      answer: 3,
      explanation: "Cú pháp tạo liên kết gửi email là href=\"mailto:địa_chỉ_email\"."
    },
    {
      id: 71,
      level: "NB",
      question: "Đường dẫn tuyệt đối là đường dẫn",
      options: [
        "Chỉ gồm tên tệp.",
        "Đầy đủ, gồm giao thức, tên miền và đường dẫn tới tài nguyên.",
        "Chỉ dùng cho tệp hình ảnh.",
        "Luôn bắt đầu bằng dấu #."
      ],
      answer: 1,
      explanation: "Đường dẫn tuyệt đối ghi đầy đủ địa chỉ URL gồm giao thức (http/https), tên miền và đường dẫn."
    },
    {
      id: 72,
      level: "NB",
      question: "Để tạo một liên kết bằng hình ảnh, ta làm thế nào?",
      options: [
        "Đặt thẻ <img> bên trong cặp thẻ <a>...</a>.",
        "Đặt thẻ <a> bên trong thuộc tính src của <img>.",
        "Dùng thuộc tính href cho thẻ <p>.",
        "Dùng thẻ <link> trong phần <body>."
      ],
      answer: 0,
      explanation: "Đặt thẻ <img> làm nội dung bên trong cặp thẻ <a>...</a>."
    },
    {
      id: 73,
      level: "NB",
      question: "Trong <a href=\"trang2.html\">Xem tiếp</a>, phần “Xem tiếp” là",
      options: [
        "Tên tệp được liên kết.",
        "Địa chỉ trang web đích.",
        "Giá trị thuộc tính target.",
        "Nội dung hiển thị để người dùng nháy chuột vào liên kết."
      ],
      answer: 3,
      explanation: "Phần văn bản nằm giữa <a> và </a> là nội dung hiển thị cho người dùng nháy chuột."
    },
    {
      id: 74,
      level: "TH",
      question: "Để tạo liên kết đến phần tử có id=\"muc2\" trong cùng trang web, ta viết",
      options: [
        "<a href=\"muc2\">",
        "<a id=\"#muc2\">",
        "<a href=\"#muc2\">",
        "<a name=\"muc2.html\">"
      ],
      answer: 2,
      explanation: "Liên kết nội bộ đến một phần tử có id=\"muc2\" dùng cú pháp href=\"#muc2\"."
    },
    {
      id: 75,
      level: "TH",
      question: "Đường dẫn nào sau đây là đường dẫn tương đối?",
      options: [
        "https://www.google.com",
        "baihoc/trang2.html",
        "http://thuvien.edu.vn/sach.html",
        "https://vi.wikipedia.org"
      ],
      answer: 1,
      explanation: "baihoc/trang2.html là đường dẫn tương đối tính từ vị trí thư mục hiện tại."
    },
    {
      id: 76,
      level: "TH",
      question: "Đường dẫn nào sau đây là đường dẫn tuyệt đối?",
      options: [
        "https://moet.gov.vn",
        "index.html",
        "../trangchu.html",
        "images/logo.png"
      ],
      answer: 0,
      explanation: "https://moet.gov.vn có đầy đủ giao thức và tên miền nên là đường dẫn tuyệt đối."
    },
    {
      id: 77,
      level: "TH",
      question: "Thuộc tính id của một phần tử thường được dùng để",
      options: [
        "Chèn hình ảnh.",
        "Định dạng chữ đậm.",
        "Tạo bảng.",
        "Đặt tên định danh duy nhất cho phần tử, làm đích cho liên kết trong trang."
      ],
      answer: 3,
      explanation: "Thuộc tính id định danh duy nhất một phần tử trong trang, dùng làm đích cho liên kết nội trang hoặc CSS/JS."
    },
    {
      id: 78,
      level: "TH",
      question: "Nếu thẻ <a> không có thuộc tính target thì khi nháy chuột, trang đích mặc định được mở",
      options: [
        "Trong một tab mới.",
        "Trong một cửa sổ mới.",
        "Ngay trong tab hiện tại.",
        "Không mở được."
      ],
      answer: 2,
      explanation: "Mặc định target là _self, tức là mở trang đích ngay trong tab hiện tại."
    },
    {
      id: 79,
      level: "VD",
      question: "Cho đoạn mã: <a href=\"https://thuvien.vn\" target=\"_blank\"><img src=\"logo.png\" alt=\"Thư viện\"></a>. Khi nháy chuột vào ảnh thì",
      options: [
        "Trang thuvien.vn được mở trong tab mới.",
        "Ảnh logo.png được phóng to.",
        "Trang thuvien.vn mở trong tab hiện tại.",
        "Không có gì xảy ra."
      ],
      answer: 0,
      explanation: "Thẻ <img> nằm trong <a> có target=\"_blank\" nên khi nháy ảnh sẽ mở thuvien.vn ở tab mới."
    },
    {
      id: 80,
      level: "VD",
      question: "Thư mục website gồm tệp index.html và thư mục con baihoc chứa tệp bai1.html. Trong index.html, liên kết đúng đến bai1.html là",
      options: [
        "<a href=\"bai1.html\">",
        "<a href=\"../bai1.html\">",
        "<a href=\"#bai1\">",
        "<a href=\"baihoc/bai1.html\">"
      ],
      answer: 3,
      explanation: "Từ index.html đi vào thư mục con baihoc rồi tới bai1.html nên đường dẫn là baihoc/bai1.html."
    },
    {
      id: 81,
      level: "VD",
      question: "Cuối trang có liên kết “Về đầu trang”, đầu trang có <h1 id=\"top\">Trang chủ</h1>. Đoạn mã liên kết đúng là",
      options: [
        "<a href=\"top\">Về đầu trang</a>",
        "<a href=\"#top\">Về đầu trang</a>",
        "<a id=\"#top\">Về đầu trang</a>",
        "<a src=\"#top\">Về đầu trang</a>"
      ],
      answer: 1,
      explanation: "Liên kết tới id=\"top\" phải dùng href=\"#top\"."
    },
    {
      id: 82,
      level: "VD",
      question: "Liên kết <a href=\"lienhe.html\">Liên hệ</a> khi nháy chuột báo lỗi không tìm thấy trang. Nguyên nhân có thể là",
      options: [
        "Thiếu thuộc tính target.",
        "Nội dung “Liên hệ” có dấu tiếng Việt.",
        "Tệp lienhe.html không nằm cùng thư mục với trang hiện tại hoặc gõ sai tên tệp.",
        "Thẻ <a> không dùng được cho tệp .html."
      ],
      answer: 2,
      explanation: "Đường dẫn tương đối lienhe.html yêu cầu tệp nằm cùng thư mục và đúng chính tả tên tệp."
    },
    {
      id: 83,
      level: "VD",
      question: "Đoạn mã tạo liên kết hiển thị chữ “Gửi thư cho cô” để gửi thư đến abc@gmail.com là",
      options: [
        "<a href=\"mailto:abc@gmail.com\">Gửi thư cho cô</a>",
        "<a href=\"abc@gmail.com\">Gửi thư cho cô</a>",
        "<a mailto=\"abc@gmail.com\">Gửi thư cho cô</a>",
        "<mail href=\"abc@gmail.com\">Gửi thư cho cô</mail>"
      ],
      answer: 0,
      explanation: "Cú pháp đúng là <a href=\"mailto:abc@gmail.com\">Gửi thư cho cô</a>."
    },
    {
      id: 84,
      level: "NB",
      question: "Thẻ dùng để chèn hình ảnh vào trang web là",
      options: [
        "<image>",
        "<pic>",
        "<img>",
        "<src>"
      ],
      answer: 2,
      explanation: "Thẻ <img> dùng để chèn hình ảnh vào trang web."
    },
    {
      id: 85,
      level: "NB",
      question: "Thuộc tính nào của thẻ <img> chỉ ra đường dẫn đến tệp ảnh?",
      options: [
        "href",
        "src",
        "alt",
        "link"
      ],
      answer: 1,
      explanation: "Thuộc tính src (source) chỉ ra đường dẫn tới tệp hình ảnh."
    },
    {
      id: 86,
      level: "NB",
      question: "Thẻ dùng để chèn tệp âm thanh vào trang web là",
      options: [
        "<audio>",
        "<sound>",
        "<music>",
        "<mp3>"
      ],
      answer: 0,
      explanation: "Thẻ <audio> dùng để chèn tệp âm thanh vào trang web."
    },
    {
      id: 87,
      level: "NB",
      question: "Thẻ dùng để chèn tệp video vào trang web là",
      options: [
        "<movie>",
        "<media>",
        "<film>",
        "<video>"
      ],
      answer: 3,
      explanation: "Thẻ <video> dùng để chèn tệp video vào trang web."
    },
    {
      id: 88,
      level: "NB",
      question: "Thẻ dùng để tạo khung nội tuyến, nhúng một trang web khác vào trang web hiện tại là",
      options: [
        "<frame>",
        "<embed>",
        "<iframe>",
        "<object>"
      ],
      answer: 2,
      explanation: "Thẻ <iframe> (inline frame) dùng để nhúng một trang web khác vào trang hiện tại."
    },
    {
      id: 89,
      level: "NB",
      question: "Thuộc tính nào làm cho âm thanh hoặc video phát lặp lại khi kết thúc?",
      options: [
        "autoplay",
        "loop",
        "controls",
        "muted"
      ],
      answer: 1,
      explanation: "Thuộc tính loop giúp phát lặp lại âm thanh hoặc video khi kết thúc."
    },
    {
      id: 90,
      level: "TH",
      question: "Thuộc tính alt của thẻ <img> có tác dụng",
      options: [
        "Hiển thị văn bản thay thế khi ảnh không hiển thị được.",
        "Thay đổi kích thước ảnh.",
        "Tạo đường viền cho ảnh.",
        "Căn giữa ảnh."
      ],
      answer: 0,
      explanation: "alt (alternative text) hiển thị văn bản mô tả thay thế khi ảnh bị lỗi hoặc không tải được."
    },
    {
      id: 91,
      level: "TH",
      question: "Thuộc tính controls trong thẻ <audio> hoặc <video> có tác dụng",
      options: [
        "Tự động phát khi tải trang.",
        "Phát lặp lại liên tục.",
        "Tắt tiếng khi phát.",
        "Hiển thị thanh điều khiển (phát, tạm dừng, âm lượng,...)."
      ],
      answer: 3,
      explanation: "Thuộc tính controls hiển thị các nút điều khiển phát, tạm dừng, âm lượng, tua..."
    },
    {
      id: 92,
      level: "TH",
      question: "Thẻ <source> đặt bên trong thẻ <audio> hoặc <video> dùng để",
      options: [
        "Tạo chú thích cho video.",
        "Chỉ định tệp nguồn (có thể nhiều định dạng khác nhau) để trình duyệt chọn tệp phù hợp.",
        "Tạo liên kết tải video.",
        "Chèn ảnh đại diện cho video."
      ],
      answer: 1,
      explanation: "Thẻ <source> cho phép liệt kê nhiều định dạng nguồn để trình duyệt chọn định dạng hỗ trợ."
    },
    {
      id: 93,
      level: "TH",
      question: "Thuộc tính autoplay trong thẻ <video> có tác dụng",
      options: [
        "Hiển thị thanh điều khiển.",
        "Tắt âm thanh.",
        "Video tự động phát khi trang được tải (nếu trình duyệt cho phép).",
        "Phát lặp lại video."
      ],
      answer: 2,
      explanation: "autoplay giúp video tự động phát ngay khi trang web được tải."
    },
    {
      id: 94,
      level: "TH",
      question: "Thuộc tính width và height của thẻ <img> dùng để",
      options: [
        "Đặt chiều rộng và chiều cao hiển thị của ảnh.",
        "Đặt dung lượng tệp ảnh.",
        "Đặt màu nền cho ảnh.",
        "Đặt tên cho ảnh."
      ],
      answer: 0,
      explanation: "width và height quy định kích thước chiều rộng và chiều cao hiển thị của ảnh."
    },
    {
      id: 95,
      level: "VD",
      question: "Cho đoạn mã: <img src=\"hoa.jpg\" alt=\"Hoa sen\" width=\"300\">. Nếu không tìm thấy tệp hoa.jpg thì trình duyệt",
      options: [
        "Báo lỗi và không hiển thị trang.",
        "Hiển thị dòng chữ “Hoa sen” thay cho ảnh.",
        "Hiển thị dòng chữ “hoa.jpg”.",
        "Tự tải ảnh hoa sen từ Internet."
      ],
      answer: 1,
      explanation: "Khi ảnh không tải được, trình duyệt hiển thị nội dung của thuộc tính alt là “Hoa sen”."
    },
    {
      id: 96,
      level: "VD",
      question: "Đoạn mã chèn video bai1.mp4 có thanh điều khiển là",
      options: [
        "<video href=\"bai1.mp4\" controls></video>",
        "<img src=\"bai1.mp4\" controls>",
        "<audio src=\"bai1.mp4\"></audio>",
        "<video src=\"bai1.mp4\" controls></video>"
      ],
      answer: 3,
      explanation: "Thẻ <video> dùng thuộc tính src để trỏ tới tệp video và controls để hiện thanh điều khiển."
    },
    {
      id: 97,
      level: "VD",
      question: "Để chèn nhạc nền nhac.mp3 tự động phát và phát lặp lại, ta viết",
      options: [
        "<audio src=\"nhac.mp3\" controls></audio>",
        "<audio src=\"nhac.mp3\" autoplay loop></audio>",
        "<video src=\"nhac.mp3\" loop></video>",
        "<audio href=\"nhac.mp3\" autoplay></audio>"
      ],
      answer: 1,
      explanation: "Dùng <audio> với thuộc tính src=\"nhac.mp3\" cùng autoplay và loop."
    },
    {
      id: 98,
      level: "VD",
      question: "Đoạn mã nhúng trang https://www.moet.gov.vn vào một khung rộng 600 pixel, cao 400 pixel là",
      options: [
        "<iframe src=\"https://www.moet.gov.vn\" width=\"600\" height=\"400\"></iframe>",
        "<img src=\"https://www.moet.gov.vn\" width=\"600\" height=\"400\">",
        "<a href=\"https://www.moet.gov.vn\" width=\"600\" height=\"400\"></a>",
        "<iframe href=\"https://www.moet.gov.vn\" size=\"600x400\"></iframe>"
      ],
      answer: 0,
      explanation: "Thẻ <iframe> dùng src cho đường dẫn trang web, width và height cho kích thước khung."
    },
    {
      id: 99,
      level: "VD",
      question: "Bạn Lan chèn video bằng mã <video src=\"phim.mp4\"></video> nhưng trên trang không có nút phát, tạm dừng. Lan cần",
      options: [
        "Thêm thuộc tính loop.",
        "Thêm thuộc tính muted.",
        "Thêm thuộc tính controls.",
        "Đổi thẻ <video> thành <audio>."
      ],
      answer: 2,
      explanation: "Cần thêm thuộc tính controls để hiển thị thanh điều khiển phát, tạm dừng."
    },
    {
      id: 100,
      level: "VD",
      question: "Cho đoạn mã: <video controls><source src=\"a.webm\" type=\"video/webm\"><source src=\"a.mp4\" type=\"video/mp4\"></video>. Phát biểu nào đúng?",
      options: [
        "Trình duyệt phát lần lượt cả hai tệp.",
        "Trình duyệt luôn chỉ phát tệp a.mp4.",
        "Video không có thanh điều khiển.",
        "Trình duyệt dùng tệp nguồn đầu tiên trong danh sách mà nó hỗ trợ."
      ],
      answer: 3,
      explanation: "Trình duyệt duyệt các thẻ <source> từ trên xuống và phát tệp đầu tiên có định dạng được hỗ trợ."
    }
  ],
  part2: [
    {
      id: 1,
      stem: "Cho các phát biểu sau về giao tiếp và ứng xử trên không gian mạng:",
      items: [
        { label: "a", text: "Cần kiểm chứng thông tin trước khi chia sẻ.", answer: true, explain: "Kiểm chứng giúp tránh lan truyền tin giả và vi phạm pháp luật." },
        { label: "b", text: "Đăng ảnh của bạn bè lên mạng khi chưa được đồng ý là việc bình thường.", answer: false, explain: "Đăng ảnh người khác khi chưa được đồng ý là xâm phạm quyền riêng tư." },
        { label: "c", text: "Bắt nạt trên mạng có thể gây tổn thương tâm lí nghiêm trọng cho người bị bắt nạt.", answer: true, explain: "Bắt nạt qua mạng lan truyền nhanh, tồn tại lâu gây ảnh hưởng tâm lí nặng nề." },
        { label: "d", text: "Có thể dùng lời lẽ xúc phạm người khác nếu dùng tài khoản ẩn danh.", answer: false, explain: "Dù ẩn danh vẫn phải tuân thủ chuẩn mực đạo đức và pháp luật." }
      ]
    },
    {
      id: 2,
      stem: "Bạn An nhận được tin nhắn từ một tài khoản lạ đề nghị cung cấp mật khẩu tài khoản mạng xã hội để “nhận quà tặng”.",
      items: [
        { label: "a", text: "An nên cung cấp mật khẩu để nhận quà.", answer: false, explain: "Không bao giờ cung cấp mật khẩu cho người lạ." },
        { label: "b", text: "Đây có thể là hành vi lừa đảo nhằm chiếm đoạt tài khoản.", answer: true, explain: "Dụ dỗ nhận quà để xin mật khẩu là chiêu thức lừa đảo phổ biến." },
        { label: "c", text: "An nên chặn và báo cáo tài khoản đó.", answer: true, explain: "Chặn và báo cáo giúp bảo vệ tài khoản và ngăn chặn kẻ xấu." },
        { label: "d", text: "An nên gửi kèm mật khẩu của mình cho bạn bè để hỏi ý kiến.", answer: false, explain: "Không chia sẻ mật khẩu cho bất kì ai, kể cả bạn bè." }
      ]
    },
    {
      id: 3,
      stem: "Cho đoạn mã:",
      code: "<!DOCTYPE html>\n<html>\n<head>\n<title>Trang chủ</title>\n</head>\n<body>\n<p>Xin chào</p>\n</body>\n</html>",
      items: [
        { label: "a", text: "Dòng chữ “Trang chủ” hiển thị trên thanh tab của trình duyệt.", answer: true, explain: "Thẻ <title> quy định tiêu đề trên thanh tab của trình duyệt." },
        { label: "b", text: "Dòng chữ “Xin chào” hiển thị trong vùng nội dung của trang web.", answer: true, explain: "Nội dung trong <body> hiển thị trên vùng nội dung trang web." },
        { label: "c", text: "Thẻ <title> được đặt trong thẻ <body>.", answer: false, explain: "Thẻ <title> phải được đặt trong phần <head>, không phải <body>." },
        { label: "d", text: "<!DOCTYPE html> là thẻ dùng để hiển thị nội dung lên màn hình.", answer: false, explain: "<!DOCTYPE html> dùng để khai báo loại tài liệu HTML5, không hiển thị nội dung." }
      ]
    },
    {
      id: 4,
      stem: "Cho các phát biểu sau về HTML:",
      items: [
        { label: "a", text: "HTML là ngôn ngữ lập trình dùng để thực hiện các phép tính.", answer: false, explain: "HTML là ngôn ngữ đánh dấu siêu văn bản, không phải ngôn ngữ lập trình tính toán." },
        { label: "b", text: "Thẻ <br> không có thẻ đóng.", answer: true, explain: "<br> là thẻ rỗng nên không có thẻ đóng." },
        { label: "c", text: "Nội dung đặt trong <!-- và --> không hiển thị trên trình duyệt.", answer: true, explain: "<!-- ... --> là chú thích trong mã nguồn HTML, trình duyệt bỏ qua khi hiển thị." },
        { label: "d", text: "Có thể soạn tệp HTML bằng phần mềm Notepad.", answer: true, explain: "Notepad có thể soạn thảo và lưu tệp dưới dạng .html." }
      ]
    },
    {
      id: 5,
      stem: "Bạn Mai soạn trang web giới thiệu bản thân và lưu thành tệp gioithieu.html.",
      items: [
        { label: "a", text: "Mai có thể mở tệp bằng trình duyệt web để xem kết quả.", answer: true, explain: "Tệp .html được trình duyệt web đọc và hiển thị trực tiếp." },
        { label: "b", text: "Phần <head> chứa thông tin về trang, phần lớn không hiển thị trong vùng nội dung.", answer: true, explain: "Phần <head> chứa siêu dữ liệu (tiêu đề tab, charset, CSS...)." },
        { label: "c", text: "Nếu đổi tên tệp thành gioithieu.docx thì trình duyệt vẫn hiển thị trang bình thường.", answer: false, explain: "Tệp .docx là tài liệu Word, trình duyệt không mở như trang web HTML." },
        { label: "d", text: "Để thanh tab hiển thị “Giới thiệu”, Mai viết <title>Giới thiệu</title> trong phần <head>.", answer: true, explain: "Thẻ <title> nằm trong <head> quyết định tên hiển thị trên tab trình duyệt." }
      ]
    },
    {
      id: 6,
      stem: "Cho các phát biểu sau về định dạng văn bản trong HTML:",
      items: [
        { label: "a", text: "Thẻ <h6> tạo tiêu đề có cỡ chữ lớn nhất.", answer: false, explain: "<h1> mới có cỡ chữ lớn nhất, <h6> có cỡ chữ nhỏ nhất." },
        { label: "b", text: "Thẻ <sup> dùng để tạo chỉ số trên.", answer: true, explain: "<sup> (superscript) tạo chỉ số trên như x²." },
        { label: "c", text: "Thẻ <hr> dùng để tạo đường kẻ ngang.", answer: true, explain: "<hr> (horizontal rule) vẽ đường kẻ ngang phân cách." },
        { label: "d", text: "Nhiều dấu cách liên tiếp trong mã nguồn được hiển thị đúng bằng số dấu cách đó.", answer: false, explain: "Trình duyệt tự gộp nhiều dấu cách liên tiếp thành một dấu cách duy nhất." }
      ]
    },
    {
      id: 7,
      stem: "Cho đoạn mã HTML:",
      code: "<p>Công thức: a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></p>\n<p><strong>Chú ý</strong>: <em>học kĩ</em></p>",
      items: [
        { label: "a", text: "Các chữ số 2 được hiển thị dưới dạng chỉ số trên.", answer: true, explain: "Số 2 nằm trong cặp thẻ <sup>...</sup> nên hiển thị dạng chỉ số trên." },
        { label: "b", text: "Chữ “Chú ý” được hiển thị in nghiêng.", answer: false, explain: "“Chú ý” nằm trong <strong> nên được hiển thị in đậm, không phải in nghiêng." },
        { label: "c", text: "Cụm từ “học kĩ” được hiển thị in nghiêng.", answer: true, explain: "“học kĩ” nằm trong thẻ <em> nên hiển thị in nghiêng." },
        { label: "d", text: "Hai đoạn văn được hiển thị trên cùng một dòng.", answer: false, explain: "Mỗi thẻ <p> tạo một đoạn văn riêng biệt trên các dòng khác nhau." }
      ]
    },
    {
      id: 8,
      stem: "Cho đoạn mã HTML:",
      code: "<h2>Bài 8</h2>\n<p>Nước có công thức H<sub>2</sub>O.<br>Diện tích phòng: 20 m<sup>2</sup></p>\n<hr>",
      items: [
        { label: "a", text: "“Bài 8” là tiêu đề cấp 2.", answer: true, explain: "Nội dung nằm trong thẻ <h2> là tiêu đề cấp 2." },
        { label: "b", text: "Số 2 trong H2O được hiển thị dưới dạng chỉ số dưới.", answer: true, explain: "Số 2 đặt trong <sub>2</sub> nên là chỉ số dưới." },
        { label: "c", text: "Hai câu trong thẻ <p> được hiển thị trên cùng một dòng.", answer: false, explain: "Giữa hai câu có thẻ <br> nên bị ngắt xuống dòng mới." },
        { label: "d", text: "Cuối nội dung hiển thị có một đường kẻ ngang.", answer: true, explain: "Thẻ <hr> ở cuối tạo một đường kẻ ngang." }
      ]
    },
    {
      id: 9,
      stem: "Cho các phát biểu sau về định dạng văn bản:",
      items: [
        { label: "a", text: "Thẻ <strong> mặc định hiển thị chữ đậm.", answer: true, explain: "<strong> nhấn mạnh nội dung và mặc định in đậm chữ." },
        { label: "b", text: "Thẻ <em> mặc định hiển thị chữ nghiêng.", answer: true, explain: "<em> nhấn mạnh nội dung và mặc định in nghiêng chữ." },
        { label: "c", text: "Để hiển thị kí tự “<” trên trang web, có thể dùng &lt;.", answer: true, explain: "Thực thể &lt; (less than) biểu diễn kí tự < trong HTML." },
        { label: "d", text: "Muốn giữ nguyên các dấu cách và xuống dòng của một bài thơ như trong mã nguồn, ta dùng thẻ <p>.", answer: false, explain: "Phải dùng thẻ <pre>, còn thẻ <p> sẽ tự động gộp khoảng trắng và bỏ xuống dòng." }
      ]
    },
    {
      id: 10,
      stem: "Cho đoạn mã HTML:",
      code: "<ol type=\"I\" start=\"3\"><li>Toán</li><li>Văn</li><li>Anh</li></ol>",
      items: [
        { label: "a", text: "Đây là danh sách có thứ tự.", answer: true, explain: "Thẻ <ol> (ordered list) tạo danh sách có thứ tự." },
        { label: "b", text: "Mục “Toán” được đánh số III.", answer: true, explain: "type=\"I\" là chữ số La Mã hoa, start=\"3\" bắt đầu từ III." },
        { label: "c", text: "Mục “Anh” được đánh số V.", answer: true, explain: "Toán = III, Văn = IV, Anh = V." },
        { label: "d", text: "Nếu đổi <ol> thành <ul> thì các mục vẫn được đánh số La Mã.", answer: false, explain: "<ul> là danh sách không thứ tự, đánh dấu bằng kí hiệu tròn." }
      ]
    },
    {
      id: 11,
      stem: "Cho đoạn mã HTML:",
      code: "<table border=\"1\">\n  <tr><th colspan=\"2\">Lớp 12A1</th></tr>\n  <tr><td>Nam</td><td>Nữ</td></tr>\n  <tr><td>20</td><td>22</td></tr>\n</table>",
      items: [
        { label: "a", text: "Bảng có 3 hàng.", answer: true, explain: "Bảng có 3 cặp thẻ <tr> nên có 3 hàng." },
        { label: "b", text: "Ô “Lớp 12A1” chiếm 2 cột.", answer: true, explain: "Thuộc tính colspan=\"2\" làm ô gộp 2 cột." },
        { label: "c", text: "Chữ “Lớp 12A1” mặc định được in đậm và căn giữa.", answer: true, explain: "Dùng thẻ <th> nên chữ mặc định in đậm và căn giữa." },
        { label: "d", text: "Đoạn mã trên có tổng cộng 6 thẻ <td>.", answer: false, explain: "Chỉ có 4 thẻ <td> (Nam, Nữ, 20, 22) và 1 thẻ <th>." }
      ]
    },
    {
      id: 12,
      stem: "Cho đoạn mã HTML:",
      code: "<ul>\n  <li>Tin học\n    <ol>\n      <li>HTML</li>\n      <li>CSS</li>\n    </ol>\n  </li>\n  <li>Toán</li>\n</ul>",
      items: [
        { label: "a", text: "Danh sách bên ngoài là danh sách không có thứ tự.", answer: true, explain: "Danh sách ngoài dùng thẻ <ul>." },
        { label: "b", text: "Hai mục “HTML” và “CSS” được đánh số 1, 2.", answer: true, explain: "Danh sách con dùng <ol> mặc định đánh số 1, 2." },
        { label: "c", text: "Đây là danh sách lồng nhau.", answer: true, explain: "Có thẻ <ol> nằm bên trong thẻ <li> của danh sách <ul>." },
        { label: "d", text: "Mục “Toán” được đánh số 3.", answer: false, explain: "“Toán” thuộc danh sách <ul> bên ngoài nên dùng dấu chấm tròn, không đánh số." }
      ]
    },
    {
      id: 13,
      stem: "Cần tạo bảng điểm của 4 học sinh, mỗi học sinh gồm cột “Họ tên” và “Điểm”, có một hàng tiêu đề ở trên cùng.",
      items: [
        { label: "a", text: "Có thể dùng thẻ <th> cho hai ô “Họ tên” và “Điểm”.", answer: true, explain: "Thẻ <th> dùng cho các ô tiêu đề cột của bảng." },
        { label: "b", text: "Bảng cần 5 thẻ <tr>.", answer: true, explain: "Gồm 1 hàng tiêu đề + 4 hàng cho 4 học sinh = 5 thẻ <tr>." },
        { label: "c", text: "Dùng thuộc tính rowspan để gộp hai cột thành một ô.", answer: false, explain: "Gộp cột phải dùng colspan, còn rowspan dùng để gộp hàng." },
        { label: "d", text: "Để thêm dòng tiêu đề “BẢNG ĐIỂM” phía trên bảng, có thể dùng thẻ <caption>.", answer: true, explain: "Thẻ <caption> tạo tiêu đề cho toàn bộ bảng." }
      ]
    },
    {
      id: 14,
      stem: "Cho đoạn mã HTML:",
      code: "<a href=\"https://vnexpress.net\" target=\"_blank\">Đọc báo</a>",
      items: [
        { label: "a", text: "Dòng chữ “Đọc báo” được hiển thị dưới dạng liên kết.", answer: true, explain: "Nội dung giữa <a> và </a> là chữ hiển thị của liên kết." },
        { label: "b", text: "Khi nháy chuột vào liên kết, trang đích được mở trong tab mới.", answer: true, explain: "Thuộc tính target=\"_blank\" mở liên kết trong tab mới." },
        { label: "c", text: "Giá trị của thuộc tính href là một đường dẫn tương đối.", answer: false, explain: "https://vnexpress.net có đầy đủ giao thức và tên miền nên là đường dẫn tuyệt đối." },
        { label: "d", text: "Nếu bỏ thuộc tính target=\"_blank\" thì liên kết không hoạt động.", answer: false, explain: "Bỏ target thì liên kết vẫn hoạt động và mở ngay trong tab hiện tại." }
      ]
    },
    {
      id: 15,
      stem: "Cho các phát biểu sau về liên kết trong HTML:",
      items: [
        { label: "a", text: "<a href=\"#gioithieu\"> chuyển đến phần tử có id=\"gioithieu\" trong cùng trang.", answer: true, explain: "Dấu # đứng trước tên id dùng để liên kết nội bộ trong trang." },
        { label: "b", text: "Giao thức mailto: dùng để tạo liên kết gửi thư điện tử.", answer: true, explain: "mailto: mở ứng dụng gửi email tới địa chỉ chỉ định." },
        { label: "c", text: "Có thể đặt thẻ <img> trong cặp thẻ <a>...</a> để tạo liên kết bằng hình ảnh.", answer: true, explain: "Đặt <img> trong <a>...</a> biến hình ảnh thành liên kết." },
        { label: "d", text: "Thẻ <a> bắt buộc phải có thuộc tính target.", answer: false, explain: "target là thuộc tính tùy chọn, không bắt buộc (bắt buộc là href)." }
      ]
    },
    {
      id: 16,
      stem: "Trang index.html có các đoạn mã:",
      code: "<a href=\"#lienhe\">Liên hệ</a>\n...\n<h2 id=\"lienhe\">Liên hệ</h2>\n...\n<a href=\"mailto:hotro@gmail.com\">Gửi thư</a>",
      items: [
        { label: "a", text: "Nháy chuột vào liên kết “Liên hệ” sẽ chuyển đến tiêu đề “Liên hệ” trong cùng trang.", answer: true, explain: "href=\"#lienhe\" trỏ đến phần tử có id=\"lienhe\" trong trang." },
        { label: "b", text: "Giá trị id=\"lienhe\" phải là duy nhất trong trang.", answer: true, explain: "Mỗi giá trị id trong một tài liệu HTML phải là duy nhất." },
        { label: "c", text: "Nháy chuột vào “Gửi thư” sẽ mở trang web gmail.com.", answer: false, explain: "mailto: mở ứng dụng gửi thư mặc định trên máy với người nhận hotro@gmail.com, không mở gmail.com." },
        { label: "d", text: "Nếu đổi href=\"#lienhe\" thành href=\"lienhe\" thì liên kết vẫn chuyển đúng đến tiêu đề “Liên hệ”.", answer: false, explain: "Bỏ dấu # sẽ thành đường dẫn tới tệp tên là \"lienhe\" chứ không phải id trong trang." }
      ]
    },
    {
      id: 17,
      stem: "Thư mục website gồm tệp index.html và thư mục con baihoc chứa tệp bai1.html.",
      items: [
        { label: "a", text: "“baihoc/bai1.html” là một đường dẫn tương đối.", answer: true, explain: "Đường dẫn tính từ thư mục hiện tại là đường dẫn tương đối." },
        { label: "b", text: "Trong index.html, mã <a href=\"baihoc/bai1.html\"> liên kết đúng tới tệp bai1.html.", answer: true, explain: "Từ index.html đi vào thư mục con baihoc sẽ thấy bai1.html." },
        { label: "c", text: "Trong bai1.html, để liên kết quay về index.html ta dùng <a href=\"../index.html\">.", answer: true, explain: "Kí hiệu ../ dùng để đi lên một cấp thư mục cha." },
        { label: "d", text: "Đường dẫn tương đối luôn bắt đầu bằng https://.", answer: false, explain: "Đường dẫn bắt đầu bằng https:// là đường dẫn tuyệt đối." }
      ]
    },
    {
      id: 18,
      stem: "Cho đoạn mã HTML:",
      code: "<video src=\"baigiang.mp4\" width=\"640\" controls autoplay muted></video>",
      items: [
        { label: "a", text: "Video hiển thị thanh điều khiển.", answer: true, explain: "Có thuộc tính controls nên hiển thị thanh điều khiển." },
        { label: "b", text: "Video tự động phát khi trang web được tải.", answer: true, explain: "Có thuộc tính autoplay (kết hợp muted) để tự động phát." },
        { label: "c", text: "Video phát với âm lượng ở mức tối đa.", answer: false, explain: "Có thuộc tính muted nên video bị tắt tiếng khi phát." },
        { label: "d", text: "Khung video có chiều rộng 640 pixel.", answer: true, explain: "width=\"640\" đặt chiều rộng khung video là 640px." }
      ]
    },
    {
      id: 19,
      stem: "Cho các phát biểu sau về chèn đa phương tiện và khung nội tuyến:",
      items: [
        { label: "a", text: "Thuộc tính alt hiển thị văn bản thay thế khi ảnh không hiển thị được.", answer: true, explain: "alt cung cấp văn bản thay thế khi ảnh lỗi đường dẫn." },
        { label: "b", text: "Thẻ <iframe> dùng để nhúng một trang web khác (hoặc video YouTube) vào trang web.", answer: true, explain: "<iframe> tạo khung nội tuyến nhúng trang web hoặc video từ nguồn khác." },
        { label: "c", text: "Thẻ <audio> dùng để chèn video vào trang web.", answer: false, explain: "<audio> chỉ dùng chèn âm thanh, chèn video phải dùng <video>." },
        { label: "d", text: "Thuộc tính loop làm cho âm thanh hoặc video phát lặp lại.", answer: true, explain: "loop giúp phát lặp lại liên tục khi kết thúc." }
      ]
    },
    {
      id: 20,
      stem: "Cho đoạn mã HTML:",
      code: "<img src=\"truong.jpg\" alt=\"Ảnh trường\" width=\"400\">\n<audio controls loop>\n  <source src=\"nhac.mp3\" type=\"audio/mpeg\">\n</audio>",
      items: [
        { label: "a", text: "Ảnh được hiển thị với chiều rộng 400 pixel.", answer: true, explain: "width=\"400\" đặt chiều rộng hiển thị của ảnh là 400px." },
        { label: "b", text: "Nếu không tìm thấy tệp truong.jpg, trình duyệt hiển thị dòng chữ “Ảnh trường”.", answer: true, explain: "Trình duyệt hiển thị giá trị của thuộc tính alt khi không tải được ảnh." },
        { label: "c", text: "Âm thanh tự động phát ngay khi trang được tải.", answer: false, explain: "Thẻ <audio> không có thuộc tính autoplay nên không tự động phát." },
        { label: "d", text: "Nếu bỏ thuộc tính controls thì người dùng không thấy thanh điều khiển âm thanh.", answer: true, explain: "Thuộc tính controls là điều kiện để hiện nút phát/dừng/âm lượng." }
      ]
    }
  ]
};
