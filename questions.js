// Đề Cương Ôn Tập Cuối Học Kì I - Môn Giáo dục Kinh tế và Pháp luật 12 (2026–2027)

const EXAM_DATA = {
  part1: [
    // 1. An sinh xã hội (Câu 1 - 23)
    {
      id: 1,
      section: "s1",
      level: "Chủ đề 1",
      question: "Nội dung nào dưới đây không phản ánh vai trò của chính sách an sinh xã hội?",
      options: [
        "Thúc đẩy lạm phát, thất nghiệp.",
        "Thu hẹp khoảng cách giàu nghèo.",
        "Góp phần xóa đói giảm nghèo.",
        "Phân phối lại thu nhập xã hội."
      ],
      answer: 0,
      explanation: "An sinh xã hội góp phần ổn định đời sống, giảm nghèo, thu hẹp khoảng cách giàu nghèo và phân phối lại thu nhập; không thúc đẩy lạm phát, thất nghiệp."
    },
    {
      id: 2,
      section: "s1",
      level: "Chủ đề 1",
      question: "Nội dung nào dưới đây không thể hiện nội dung của chính sách an sinh xã hội về bảo hiểm ở nước ta?",
      options: [
        "Trợ cấp xóa nhà tạm.",
        "Trợ cấp tai nạn lao động.",
        "Trợ cấp ốm đau.",
        "Trợ cấp thai sản."
      ],
      answer: 0,
      explanation: "Trợ cấp xóa nhà tạm thuộc chính sách trợ giúp xã hội / bảo đảm dịch vụ xã hội cơ bản về nhà ở, còn ốm đau, thai sản, tai nạn lao động thuộc chế độ bảo hiểm xã hội."
    },
    {
      id: 3,
      section: "s1",
      level: "Chủ đề 1",
      question: "Gia đình anh K thuộc diện hộ nghèo, có hai con đang trong độ tuổi đi học. Sau khi được địa phương hỗ trợ vay vốn ưu đãi, hướng dẫn kỹ thuật chăn nuôi và giới thiệu việc làm cho vợ, gia đình anh đã có thu nhập ổn định, từng bước cải thiện đời sống. Nội dung nào dưới đây thể hiện rõ nhất ý nghĩa của chính sách an sinh xã hội trong tình huống trên?",
      options: [
        "Tạo điều kiện để gia đình chủ động vươn lên, cải thiện thu nhập và giảm nghèo bền vững.",
        "Bảo đảm gia đình được nhận trợ cấp thường xuyên mà không cần tham gia lao động.",
        "Giúp gia đình chuyển toàn bộ trách nhiệm bảo đảm cuộc sống sang Nhà nước.",
        "Ưu tiên phân phối nguồn lực xã hội cho những hộ gia đình có thu nhập cao."
      ],
      answer: 0,
      explanation: "Việc hỗ trợ vốn, kỹ thuật và việc làm giúp gia đình tự tạo thu nhập, chủ động vươn lên thoát nghèo bền vững."
    },
    {
      id: 4,
      section: "s1",
      level: "Chủ đề 1",
      question: "Việc Nhà nước thực hiện tốt các chính sách an sinh xã hội có ý nghĩa như thế nào đối với sự phát triển kinh tế của đất nước?",
      options: [
        "Tạo ra sự bình đẳng tuyệt đối về thu nhập giữa mọi tầng lớp dân cư.",
        "Góp phần ổn định đời sống nhân dân, tạo động lực thúc đẩy tăng trưởng kinh tế bền vững.",
        "Xóa bỏ hoàn toàn sự phân hóa giàu nghèo giữa các vùng miền ngay lập tức.",
        "Thay thế toàn bộ vai trò của thị trường trong việc phân phối nguồn lực xã hội."
      ],
      answer: 1,
      explanation: "Thực hiện tốt an sinh xã hội giúp ổn định đời sống người dân, nâng cao chất lượng nguồn nhân lực và tạo động lực cho tăng trưởng kinh tế bền vững."
    },
    {
      id: 5,
      section: "s1",
      level: "Chủ đề 1",
      question: "Chính sách bảo hiểm y tế toàn dân giữ vai trò quan trọng đối với mỗi người dân vì giúp họ",
      options: [
        "được miễn phí hoàn toàn mọi chi phí thẩm mỹ và chăm sóc sắc đẹp.",
        "giảm bớt gánh nặng tài chính khi không may gặp rủi ro về ốm đau, bệnh tật.",
        "được nhận trợ cấp thất nghiệp hằng tháng khi nghỉ việc tại doanh nghiệp.",
        "có nguồn thu nhập thay thế khi hết tuổi lao động theo quy định pháp luật."
      ],
      answer: 1,
      explanation: "Bảo hiểm y tế giúp chi trả phần lớn chi phí khám chữa bệnh, giảm gánh nặng tài chính cho người dân khi ốm đau, bệnh tật."
    },
    {
      id: 6,
      section: "s1",
      level: "Chủ đề 1",
      question: "Tại sao trong hệ thống an sinh xã hội, chính sách hỗ trợ việc làm và giảm nghèo được coi là giải pháp mang tính bền vững?",
      options: [
        "Vì giúp người dân được nhận tiền trợ cấp trực tiếp suốt đời mà không cần lao động.",
        "Vì tạo điều kiện để người dân tự tạo ra thu nhập, chủ động vươn lên thoát nghèo.",
        "Vì giúp doanh nghiệp không phải đóng bảo hiểm xã hội cho người lao động nghèo.",
        "Vì làm giảm số lượng người tham gia lực lượng lao động của quốc gia."
      ],
      answer: 1,
      explanation: "Hỗ trợ việc làm, đào tạo nghề và vốn sản xuất giúp người nghèo tự tạo thu nhập lâu dài thay vì chỉ trông chờ vào trợ cấp."
    },
    {
      id: 7,
      section: "s1",
      level: "Chủ đề 1",
      question: "Sau khi tốt nghiệp đại học và ký hợp đồng lao động không xác định thời hạn với công ty X, anh H chủ động tìm hiểu và yêu cầu bộ phận nhân sự hoàn tất thủ tục tham gia bảo hiểm xã hội bắt buộc cho mình. Việc làm của anh H thể hiện trách nhiệm nào của công dân về an sinh xã hội?",
      options: [
        "Tố cáo các hành vi gian lận quỹ bảo trợ xã hội.",
        "Tuyên truyền người thân không tham gia bảo hiểm tự nguyện.",
        "Thực hiện đúng quyền và nghĩa vụ tham gia hệ thống an sinh xã hội.",
        "Trực tiếp ban hành các chính sách trợ giúp xã hội tại địa phương."
      ],
      answer: 2,
      explanation: "Người lao động có hợp đồng lao động thuộc diện tham gia BHXH bắt buộc; việc chủ động hoàn tất thủ tục thể hiện thực hiện đúng quyền và nghĩa vụ công dân."
    },
    {
      id: 8,
      section: "s1",
      level: "Chủ đề 1",
      question: "Hưởng ứng phong trào \"Cả nước chung tay vì người nghèo\" do Mặt trận Tổ quốc phát động, tập thể lớp 12A đã quyên góp sách vở và quần áo ấm gửi tặng học sinh vùng cao bị ảnh hưởng bởi lũ lụt. Hành động này của lớp 12A góp phần thực hiện chính sách nào sau đây?",
      options: [
        "Chính sách bảo hiểm thất nghiệp.",
        "Chính sách trợ giúp xã hội.",
        "Chính sách bảo hiểm xã hội bắt buộc.",
        "Chính sách tín dụng ưu đãi xuất khẩu."
      ],
      answer: 1,
      explanation: "Quyên góp, ủng hộ đồng bào và học sinh vùng bị thiên tai thuộc chính sách trợ giúp xã hội (cứu trợ, hỗ trợ cộng đồng)."
    },
    {
      id: 9,
      section: "s1",
      level: "Chủ đề 1",
      question: "Hệ thống các chính sách can thiệp của Nhà nước và các lực lượng xã hội thực hiện nhằm giảm mức độ nghèo đói, nâng cao năng lực tự bảo vệ của người dân trước các rủi ro giảm hoặc mất thu nhập được gọi là gì?",
      options: [
        "Tăng trưởng kinh tế.",
        "An sinh xã hội.",
        "Bảo hiểm thương mại.",
        "Kinh doanh tiền tệ."
      ],
      answer: 1,
      explanation: "Đây là khái niệm chuẩn về an sinh xã hội trong sách giáo khoa Giáo dục Kinh tế và Pháp luật 12."
    },
    {
      id: 10,
      section: "s1",
      level: "Chủ đề 1",
      question: "Trong hệ thống an sinh xã hội ở Việt Nam, chính sách nào sau đây hoạt động dựa trên sự đóng góp của người lao động và người sử dụng lao động để bù đắp thu nhập khi ốm đau, thai sản, nghỉ hưu?",
      options: [
        "Trợ giúp xã hội đột xuất.",
        "Bảo hiểm xã hội.",
        "Dịch vụ xã hội cơ bản.",
        "Cứu trợ thiên tai khẩn cấp."
      ],
      answer: 1,
      explanation: "Bảo hiểm xã hội hoạt động trên nguyên tắc đóng – hưởng, bù đắp một phần thu nhập khi người lao động ốm đau, thai sản, tai nạn lao động, hết tuổi lao động."
    },
    {
      id: 11,
      section: "s1",
      level: "Chủ đề 1",
      question: "Địa phương K cấp phát lương thực khẩn cấp và hỗ trợ tiền mặt cho các hộ dân bị sập nhà do bão lũ. Hoạt động này thuộc chính sách nào trong hệ thống an sinh xã hội?",
      options: [
        "Bảo hiểm thất nghiệp.",
        "Trợ giúp xã hội đột xuất.",
        "Bảo hiểm y tế tự nguyện.",
        "Tín dụng ưu đãi giải quyết việc làm."
      ],
      answer: 1,
      explanation: "Hỗ trợ khẩn cấp lương thực, tiền mặt khi gặp thiên tai, bão lũ thuộc chính sách trợ giúp xã hội đột xuất."
    },
    {
      id: 12,
      section: "s1",
      level: "Chủ đề 1",
      question: "Điểm khác biệt cơ bản giữa chính sách bảo hiểm xã hội và chính sách trợ giúp xã hội là gì?",
      options: [
        "Bảo hiểm xã hội dựa trên sự đóng góp của người tham gia, còn trợ giúp xã hội chủ yếu từ ngân sách nhà nước và nguồn huy động xã hội.",
        "Bảo hiểm xã hội chỉ dành cho người thu nhập khá, còn trợ giúp xã hội dành cho người yếu thế.",
        "Người nhận trợ giúp xã hội phải đóng phí định kì hằng tháng, còn bảo hiểm xã hội thì không.",
        "Bảo hiểm xã hội do tư nhân quản lí hoàn toàn, còn trợ giúp xã hội do nhà nước chi trả."
      ],
      answer: 0,
      explanation: "BHXH hình thành quỹ từ sự đóng góp của người tham gia (và người sử dụng lao động), còn trợ giúp xã hội lấy từ ngân sách nhà nước và đóng góp tự nguyện của xã hội."
    },
    {
      id: 13,
      section: "s1",
      level: "Chủ đề 1",
      question: "Việc Nhà nước hỗ trợ tín dụng ưu đãi cho hộ cận nghèo phát triển sản xuất và tổ chức đào tạo nghề miễn phí cho lao động nông thôn thuộc trụ cột nào trong hệ thống an sinh xã hội?",
      options: [
        "Chính sách bảo hiểm xã hội bắt buộc.",
        "Chính sách bảo hiểm y tế hộ gia đình.",
        "Chính sách cứu trợ xã hội đột xuất.",
        "Chính sách việc làm, thu nhập và giảm nghèo."
      ],
      answer: 3,
      explanation: "Hỗ trợ tín dụng ưu đãi phát triển sản xuất và đào tạo nghề là nội dung của chính sách việc làm, thu nhập và giảm nghèo."
    },
    {
      id: 14,
      section: "s1",
      level: "Chủ đề 1",
      question: "Chính sách bảo đảm các dịch vụ xã hội cơ bản bao gồm những dịch vụ nào sau đây?",
      options: [
        "Bảo đảm người dân được tiếp cận các dịch vụ cơ bản về giáo dục, y tế, nhà ở, nước sạch và thông tin.",
        "Bảo đảm cho mọi công dân có thể tiếp cận dịch vụ chăm sóc sức khỏe.",
        "Cung cấp các dịch vụ y tế và nhà ở cho các gia đình nghèo.",
        "Tạo điều kiện cho các tổ chức giúp đỡ người nghèo trong cộng đồng."
      ],
      answer: 0,
      explanation: "Chính sách bảo đảm dịch vụ xã hội cơ bản gồm 5 lĩnh vực tối thiểu: giáo dục, y tế, nhà ở, nước sạch và thông tin."
    },
    {
      id: 15,
      section: "s1",
      level: "Chủ đề 1",
      question: "Chính sách bảo đảm các dịch vụ xã hội cơ bản đặc biệt quan tâm hỗ trợ những đối tượng nào sau đây?",
      options: [
        "Các tổ chức, doanh nghiệp.",
        "Những người có thu nhập cao.",
        "Các đối tượng yếu thế trong xã hội như người nghèo, người cao tuổi, trẻ em.",
        "Các học sinh trong trường học."
      ],
      answer: 2,
      explanation: "Chính sách này đặc biệt ưu tiên các nhóm yếu thế dễ bị tổn thương (người nghèo, người cao tuổi, trẻ em, người dân vùng khó khăn)."
    },
    {
      id: 16,
      section: "s1",
      level: "Chủ đề 1",
      question: "Chính sách an sinh xã hội có vai trò quan trọng nào đối với sự phát triển xã hội?",
      options: [
        "Bảo đảm các công ty bảo hiểm có thể kinh doanh hiệu quả.",
        "Giúp giảm nghèo và ổn định đời sống cho mọi thành viên trong xã hội.",
        "Tăng trưởng GDP quốc gia nhanh chóng.",
        "Giảm thiểu các cuộc khủng hoảng tài chính toàn cầu."
      ],
      answer: 1,
      explanation: "Đối với xã hội, an sinh xã hội góp phần xóa đói giảm nghèo, thu hẹp bất bình đẳng và ổn định đời sống cho các thành viên."
    },
    {
      id: 17,
      section: "s1",
      level: "Chủ đề 1",
      question: "Mục tiêu của chính sách bảo hiểm xã hội là gì?",
      options: [
        "Giảm tỉ lệ thất nghiệp và tạo việc làm cho người lao động.",
        "Bảo vệ tài chính cho người lao động khi gặp phải các sự kiện như ốm đau, tai nạn lao động.",
        "Cung cấp dịch vụ giáo dục miễn phí cho người lao động.",
        "Tăng cường các khoản trợ cấp cho doanh nghiệp."
      ],
      answer: 1,
      explanation: "Bảo hiểm xã hội bù đắp thu nhập và bảo vệ tài chính cho người lao động khi gặp rủi ro ốm đau, tai nạn lao động, thai sản hoặc về hưu."
    },
    {
      id: 18,
      section: "s1",
      level: "Chủ đề 1",
      question: "Cho các nhận định sau về an sinh xã hội: 1. Chính sách bảo hiểm là một trụ cột của hệ thống an sinh xã hội. 2. Những người vi phạm pháp luật không được hưởng an sinh xã hội. 3. Mọi thành viên trong xã hội đều có quyền hưởng an sinh xã hội. 4. An sinh xã hội chỉ nhằm bảo đảm cuộc sống cho các thành viên yếu thế trong xã hội. 5. An sinh xã hội là công cụ để phân phối lại thu nhập giữa các thành viên trong xã hội, góp phần bảo đảm công bằng xã hội. Những nhận định nào trên đây là đúng?",
      options: [
        "Nhận định 2, 3, 5.",
        "Nhận định 2, 3, 4.",
        "Nhận định 1, 2, 3.",
        "Nhận định 1, 3, 5."
      ],
      answer: 3,
      explanation: "Nhận định 1, 3, 5 đúng. Nhận định 2 sai vì mọi công dân đều có quyền hưởng an sinh xã hội theo quy định pháp luật; nhận định 4 sai vì an sinh xã hội bảo vệ mọi thành viên khi gặp rủi ro, không chỉ riêng người yếu thế."
    },
    {
      id: 19,
      section: "s1",
      level: "Chủ đề 1",
      question: "Yếu tố dân số nào sau đây khiến các quốc gia ngày càng quan tâm đến việc bảo đảm an sinh xã hội?",
      options: [
        "Tranh chấp thương mại giữa Mỹ và Trung Quốc.",
        "Tốc độ già hóa dân số diễn ra nhanh chóng.",
        "Cạnh tranh giữa các nước trong lĩnh vực kinh tế.",
        "Sự phát triển của công nghệ thông tin."
      ],
      answer: 1,
      explanation: "Già hóa dân số nhanh làm tăng nhu cầu về lương hưu, bảo hiểm y tế và dịch vụ chăm sóc người cao tuổi."
    },
    {
      id: 20,
      section: "s1",
      level: "Chủ đề 1",
      question: "Việc thực hiện tốt các chính sách an sinh xã hội có vai trò quan trọng trong việc",
      options: [
        "giải quyết triệt để các mâu thuẫn, bất bình đẳng trong xã hội.",
        "giữ vững ổn định chính trị, xã hội và củng cố quốc phòng, an ninh.",
        "xóa bỏ hoàn toàn sự chênh lệch về điều kiện sống giữa các vùng, miền.",
        "xóa bỏ hoàn toàn chênh lệch giàu – nghèo giữa các nhóm dân cư."
      ],
      answer: 1,
      explanation: "An sinh xã hội không xóa bỏ hoàn toàn mọi chênh lệch ngay lập tức mà góp phần ổn định chính trị - xã hội và củng cố quốc phòng, an ninh."
    },
    {
      id: 21,
      section: "s1",
      level: "Chủ đề 1",
      question: "Mục đích trực tiếp của chính sách an sinh xã hội trong việc bảo vệ thu nhập của người dân là gì?",
      options: [
        "Góp phần phát triển kinh tế - xã hội.",
        "Góp phần ổn định thể chế chính trị, giúp ổn định trật tự xã hội.",
        "Trợ giúp những người có nguy cơ bị mất thu nhập hoặc không thể tự mình tạo ra thu nhập do các nguyên nhân khác nhau.",
        "Giúp đỡ những người không tham gia thị trường lao động, không tạo ra được thu nhập vì lí do chủ quan của người lao động."
      ],
      answer: 2,
      explanation: "Mục đích trực tiếp của bảo vệ thu nhập là hỗ trợ người gặp rủi ro mất/giảm thu nhập hoặc không thể tự tạo thu nhập do các nguyên nhân khách quan (ốm đau, tuổi già, thiên tai...)."
    },
    {
      id: 22,
      section: "s1",
      level: "Chủ đề 1",
      question: "Sau một đợt mưa bão, nhiều hộ gia đình tại địa phương bị thiệt hại về nhà cửa và tài sản. Nhằm góp phần thực hiện chính sách an sinh xã hội, hành động nào sau đây thể hiện trách nhiệm phù hợp của công dân?",
      options: [
        "Chờ chính quyền địa phương hỗ trợ vì bản thân không có trách nhiệm tham gia.",
        "Tham gia các hoạt động quyên góp, hỗ trợ nhu yếu phẩm phù hợp với điều kiện của bản thân.",
        "Tự ý đến khu vực bị thiên tai để hỗ trợ mà không cần quan tâm đến hướng dẫn của lực lượng chức năng.",
        "Chỉ hỗ trợ những gia đình có quan hệ thân thiết với mình."
      ],
      answer: 1,
      explanation: "Công dân cần tích cực tham gia các hoạt động quyên góp, tương trợ cộng đồng phù hợp khả năng và tuân theo điều phối chung."
    },
    {
      id: 23,
      section: "s1",
      level: "Chủ đề 1",
      question: "Sau khi tốt nghiệp, N phát hiện một số bạn bè làm việc tại doanh nghiệp nhưng không được tham gia bảo hiểm xã hội theo quy định. N đã tìm hiểu pháp luật và hướng dẫn các bạn liên hệ cơ quan chức năng để bảo vệ quyền lợi. Hành động của N thể hiện điều gì?",
      options: [
        "Chủ động thực hiện và vận động người khác thực hiện chính sách an sinh xã hội.",
        "Chuyển trách nhiệm bảo đảm an sinh xã hội từ Nhà nước sang người lao động.",
        "Tự ý can thiệp vào hoạt động quản lí và sử dụng lao động của doanh nghiệp.",
        "Chỉ quan tâm đến quyền lợi cá nhân mà không chú trọng lợi ích cộng đồng."
      ],
      answer: 0,
      explanation: "N vừa nắm vững quy định pháp luật vừa hướng dẫn bạn bè bảo vệ quyền tham gia BHXH, thể hiện sự chủ động thực hiện và vận động mọi người thực hiện chính sách an sinh xã hội."
    },

    // 2. Lập kế hoạch kinh doanh (Câu 24 - 45)
    {
      id: 24,
      section: "s2",
      level: "Chủ đề 2",
      question: "Khi phân tích yếu tố tài chính để thực hiện ý tưởng kinh doanh, chủ thể cần phải phân tích nội dung nào dưới đây?",
      options: [
        "Số vốn hiện có.",
        "Số lượng khách hàng.",
        "Số lượng đối thủ cạnh tranh.",
        "Trình độ chuyên môn của nhân viên."
      ],
      answer: 0,
      explanation: "Số vốn hiện có, khả năng huy động vốn và dự kiến chi phí/doanh thu thuộc yếu tố tài chính; khách hàng và đối thủ thuộc thị trường; trình độ chuyên môn thuộc nhân sự."
    },
    {
      id: 25,
      section: "s2",
      level: "Chủ đề 2",
      question: "Bạn A dự định kinh doanh trà tắc. Mỗi ngày, bạn dự kiến bán 40 ly trà tắc với giá 10.000 đồng/ly. Chi phí nguyên liệu mỗi ngày là 200.000 đồng. Giả sử không có chi phí nào khác. Nếu bán hết số lượng dự kiến, lợi nhuận mỗi ngày của bạn A là bao nhiêu?",
      options: [
        "100.000 đồng.",
        "200.000 đồng.",
        "300.000 đồng.",
        "400.000 đồng."
      ],
      answer: 1,
      explanation: "Doanh thu = 40 × 10.000 = 400.000 đồng. Lợi nhuận = Doanh thu − Chi phí = 400.000 − 200.000 = 200.000 đồng."
    },
    {
      id: 26,
      section: "s2",
      level: "Chủ đề 2",
      question: "Anh M lập kế hoạch kinh doanh một sản phẩm với giá bán là 200.000 đồng/sản phẩm, chi phí biến đổi là 120.000 đồng/sản phẩm và chi phí cố định là 40.000.000 đồng/tháng. Giả sử toàn bộ sản phẩm sản xuất ra đều được tiêu thụ hết và không có chi phí nào khác. Như vậy, để đạt lợi nhuận ít nhất 20.000.000 đồng/tháng, thì anh M cần bán tối thiểu bao nhiêu sản phẩm?",
      options: [
        "500 sản phẩm.",
        "750 sản phẩm.",
        "650 sản phẩm.",
        "600 sản phẩm."
      ],
      answer: 1,
      explanation: "Lãi gộp mỗi sản phẩm = 200.000 − 120.000 = 80.000 đồng. Để lợi nhuận ≥ 20.000.000 đồng: 80.000 × Q − 40.000.000 ≥ 20.000.000 ⇒ Q ≥ 60.000.000 / 80.000 = 750 sản phẩm."
    },
    {
      id: 27,
      section: "s2",
      level: "Chủ đề 2",
      question: "Một cơ sở H dự kiến bán 2.000 sản phẩm/tháng với giá 80.000 đồng/sản phẩm. Tổng chi phí dự kiến là 130.000.000 đồng/tháng. Nếu bán đủ số lượng thì lợi nhuận dự kiến cơ sở H sẽ thu được là bao nhiêu?",
      options: [
        "50.000.000 đồng.",
        "40.000.000 đồng.",
        "30.000.000 đồng.",
        "20.000.000 đồng."
      ],
      answer: 2,
      explanation: "Doanh thu = 2.000 × 80.000 = 160.000.000 đồng. Lợi nhuận = 160.000.000 − 130.000.000 = 30.000.000 đồng."
    },
    {
      id: 28,
      section: "s2",
      level: "Chủ đề 2",
      question: "Khi mở quán cà phê, anh Q đặt mục tiêu doanh thu đạt khoảng 180 triệu đồng/tháng, sau 3 tháng hoạt động quán thu hồi đủ vốn và bắt đầu có lợi nhuận. Anh Q đã đặt mục tiêu kinh doanh ở nội dung nào dưới đây?",
      options: [
        "đối tác.",
        "thị trường.",
        "sản phẩm.",
        "tài chính."
      ],
      answer: 3,
      explanation: "Doanh thu, thời gian thu hồi vốn và lợi nhuận là các chỉ tiêu thuộc mục tiêu tài chính."
    },
    {
      id: 29,
      section: "s2",
      level: "Chủ đề 2",
      question: "Khi phân tích yếu tố nhân sự để thực hiện ý tưởng kinh doanh, chủ thể không cần phải phân tích nội dung nào dưới đây?",
      options: [
        "Số lượng nhân sự.",
        "Chất lượng nhân sự.",
        "Kỹ năng, chuyên môn.",
        "Quan hệ gia đình."
      ],
      answer: 3,
      explanation: "Phân tích nhân sự xem xét số lượng, chất lượng, trình độ kỹ năng, chuyên môn và cơ cấu phân công lao động; không căn cứ vào quan hệ gia đình."
    },
    {
      id: 30,
      section: "s2",
      level: "Chủ đề 2",
      question: "Nội dung nào sau đây không thuộc nội dung cơ bản của một bản kế hoạch kinh doanh?",
      options: [
        "Định hướng, ý tưởng kinh doanh.",
        "Mục tiêu kinh doanh.",
        "Phân tích các điều kiện thực hiện ý tưởng kinh doanh.",
        "Quyết định xử phạt vi phạm hành chính đối với đối thủ cạnh tranh."
      ],
      answer: 3,
      explanation: "Doanh nghiệp không có thẩm quyền ra quyết định xử phạt vi phạm hành chính và nội dung này không nằm trong kế hoạch kinh doanh."
    },
    {
      id: 31,
      section: "s2",
      level: "Chủ đề 2",
      question: "Trong bản kế hoạch kinh doanh, việc xác định rõ khách hàng mục tiêu, đối thủ cạnh tranh và nhu cầu thị trường thuộc nội dung nào dưới đây?",
      options: [
        "Kế hoạch nhân sự và tiền lương.",
        "Phân tích các điều kiện thực hiện ý tưởng kinh doanh.",
        "Dự toán chi phí pháp lí.",
        "Đánh giá tác động môi trường."
      ],
      answer: 1,
      explanation: "Khách hàng, đối thủ cạnh tranh và nhu cầu thị trường thuộc phần phân tích điều kiện thị trường (nằm trong bước phân tích các điều kiện thực hiện ý tưởng kinh doanh)."
    },
    {
      id: 32,
      section: "s2",
      level: "Chủ đề 2",
      question: "Khi lập kế hoạch kinh doanh, việc chủ thể dự kiến các tình huống bất lợi có thể xảy ra và đưa ra biện pháp khắc phục thuộc nội dung nào?",
      options: [
        "Xác định ý tưởng kinh doanh.",
        "Phân tích rủi ro và biện pháp xử lí.",
        "Xây dựng chiến lược quảng bá thương hiệu.",
        "Xác định sứ mệnh của doanh nghiệp."
      ],
      answer: 1,
      explanation: "Dự báo tình huống bất lợi và phương án ứng phó là nội dung đánh giá rủi ro và biện pháp xử lí."
    },
    {
      id: 33,
      section: "s2",
      level: "Chủ đề 2",
      question: "Nhận thấy nhu cầu sử dụng đồ uống lành mạnh của học sinh và nhân viên văn phòng quanh khu vực trường học rất cao, bạn M dự định mở một quầy bán nước ép trái cây tươi nguyên chất với vốn đầu tư 15 triệu đồng. Nội dung bạn M vừa xác định tương ứng với bước nào trong quy trình lập kế hoạch kinh doanh?",
      options: [
        "Đánh giá cơ hội và rủi ro thị trường.",
        "Xác định ý tưởng kinh doanh.",
        "Lập kế hoạch tổ chức nhân sự.",
        "Triển khai hoạt động bán hàng."
      ],
      answer: 1,
      explanation: "Việc hình thành dự định mở quầy bán nước ép trái cây xuất phát từ nhu cầu thị trường là bước xác định ý tưởng kinh doanh."
    },
    {
      id: 34,
      section: "s2",
      level: "Chủ đề 2",
      question: "Khi lập kế hoạch kinh doanh cửa hàng phụ kiện thủ công, chị K đặt mục tiêu: \"Trong 6 tháng đầu hoạt động, đạt doanh thu 30 triệu đồng/tháng và thu hút được 500 khách hàng thân thiết\". Mục tiêu của chị K đã đáp ứng tiêu chí nào khi xác định mục tiêu kinh doanh?",
      options: [
        "Mơ hồ, mang tính định tính chung chung.",
        "Cụ thể, đo lường được và có thời hạn rõ ràng.",
        "Vượt quá khả năng thực hiện của quy mô hộ kinh doanh.",
        "Chỉ tập trung vào lợi ích xã hội mà bỏ qua yếu tố tài chính."
      ],
      answer: 1,
      explanation: "Mục tiêu nêu rõ con số (30 triệu/tháng, 500 khách hàng) và khung thời gian (6 tháng đầu), đáp ứng tính cụ thể, đo lường được và có thời hạn."
    },
    {
      id: 35,
      section: "s2",
      level: "Chủ đề 2",
      question: "Anh T lập kế hoạch mở tiệm sửa chữa xe máy gần khu công nghiệp. Tuy nhiên, sau khi khảo sát thực tế, anh nhận thấy khu vực này đã có 6 tiệm sửa xe hoạt động lâu năm với lượng khách ổn định, trong khi dịch vụ rửa xe và chăm sóc xe nhanh lại chưa có. Anh T quyết định điều chỉnh kế hoạch sang mở trung tâm rửa và chăm sóc xe công nghệ cao. Việc điều chỉnh của anh T dựa trên cơ sở nào?",
      options: [
        "Sở thích cá nhân thay đổi theo cảm tính.",
        "Kết quả phân tích thị trường và đối thủ cạnh tranh.",
        "Áp lực từ cơ quan quản lí thuế địa phương.",
        "Nguôn vốn đầu tư bị cắt giảm đột ngột."
      ],
      answer: 1,
      explanation: "Anh T khảo sát số lượng đối thủ cạnh tranh hiện có và nhu cầu chưa được đáp ứng trên thị trường để điều chỉnh phương án phù hợp."
    },
    {
      id: 36,
      section: "s2",
      level: "Chủ đề 2",
      question: "Bước đầu tiên và mang tính nền tảng trong quy trình lập kế hoạch kinh doanh là gì?",
      options: [
        "Xác định ý tưởng kinh doanh.",
        "Thanh lí tài sản cố định của doanh nghiệp.",
        "Quyết toán thuế thu nhập cuối năm.",
        "Xử lí kỉ luật người lao động vi phạm."
      ],
      answer: 0,
      explanation: "Bước đầu tiên của quy trình lập kế hoạch kinh doanh là xác định định hướng, ý tưởng kinh doanh."
    },
    {
      id: 37,
      section: "s2",
      level: "Chủ đề 2",
      question: "Anh H dự định mở xưởng mộc nội thất nhưng nhận thấy vốn tự có chỉ đủ mua 50% máy móc cần thiết. Anh H quyết định thuê lại một phần máy móc theo tháng thay vì mua mới toàn bộ. Quyết định này thể hiện bước nào trong lập kế hoạch kinh doanh?",
      options: [
        "Xác định ý tưởng kinh doanh ban đầu.",
        "Phân tích điều kiện thực hiện ý tưởng và điều chỉnh phương án cho phù hợp.",
        "Đánh giá kết quả kinh doanh sau một năm hoạt động.",
        "Thanh lí hợp đồng cung ứng nguyên liệu gỗ."
      ],
      answer: 1,
      explanation: "Sau khi phân tích nguồn lực tài chính hiện có (vốn tự có), anh H điều chỉnh cách thức đầu tư máy móc cho khả thi."
    },
    {
      id: 38,
      section: "s2",
      level: "Chủ đề 2",
      question: "Đọc thông tin sau và trả lời câu hỏi: Bạn N lập kế hoạch mở quán trà trái cây tươi mang đi. Theo dự toán tài chính, tổng chi phí cố định hằng tháng là 18.000.000 đồng; chi phí biến đổi cho mỗi ly là 15.000 đồng và giá bán trung bình là 35.000 đồng/ly. Giả sử không có chi phí nào khác và toàn bộ sản phẩm làm ra đều được bán với giá trên. Để quán trà trái cây đạt điểm hòa vốn trong một tháng, bạn N cần bán được tối thiểu bao nhiêu ly?",
      options: [
        "600 ly.",
        "515 ly.",
        "900 ly.",
        "1.200 ly."
      ],
      answer: 2,
      explanation: "Lãi gộp mỗi ly = 35.000 − 15.000 = 20.000 đồng. Sản lượng hòa vốn = Chi phí cố định / Lãi gộp mỗi ly = 18.000.000 / 20.000 = 900 ly."
    },
    {
      id: 39,
      section: "s2",
      level: "Chủ đề 2",
      question: "Bạn N lập kế hoạch mở quán trà trái cây tươi mang đi (sử dụng nguyên liệu trà và trái cây tươi hằng ngày). Khi xây dựng phương án quản lí rủi ro cho quán trà trái cây trong bản kế hoạch kinh doanh, biện pháp nào sau đây giúp bạn N ứng phó hiệu quả với rủi ro nguồn cung trái cây tươi theo mùa?",
      options: [
        "Đa dạng hóa nhà cung cấp và dự trữ nguyên liệu phù hợp.",
        "Tăng lượng nhập hàng từ một nhà cung cấp quen thuộc.",
        "Tăng giá bán để bù đắp chi phí nguyên liệu phát sinh.",
        "Giảm lượng nguyên liệu sử dụng để duy trì lợi nhuận."
      ],
      answer: 0,
      explanation: "Đa dạng hóa nguồn cung và bảo quản/dự trữ hợp lí giúp tránh phụ thuộc một nguồn và ổn định chất lượng khi trái vụ."
    },
    {
      id: 40,
      section: "s2",
      level: "Chủ đề 2",
      question: "Bước nào trong quá trình lập kế hoạch kinh doanh giúp chủ thể xác định những kết quả cụ thể cần đạt được trong một khoảng thời gian nhất định?",
      options: [
        "Xác định mục tiêu kinh doanh.",
        "Xác định chiến lược và kế hoạch thực hiện.",
        "Phân tích các điều kiện thực hiện.",
        "Đánh giá rủi ro và biện pháp xử lí."
      ],
      answer: 0,
      explanation: "Xác định mục tiêu kinh doanh giúp lượng hóa các kết quả cụ thể cần đạt về doanh thu, lợi nhuận, khách hàng trong thời gian xác định."
    },
    {
      id: 41,
      section: "s2",
      level: "Chủ đề 2",
      question: "Bản thiết kế tổng thể trình bày mục tiêu, chiến lược, nguồn lực và các giải pháp thực hiện hoạt động kinh doanh của chủ thể trong một khoảng thời gian nhất định được gọi là",
      options: [
        "Kế hoạch kinh doanh.",
        "Hợp đồng kinh doanh.",
        "Giấy phép kinh doanh.",
        "Hợp đồng lao động mẫu."
      ],
      answer: 0,
      explanation: "Đây là định nghĩa của bản kế hoạch kinh doanh."
    },
    {
      id: 42,
      section: "s2",
      level: "Chủ đề 2",
      question: "Sau khi xác định ý tưởng và mục tiêu kinh doanh, chủ thể cần thực hiện bước nào tiếp theo trong quy trình lập kế hoạch kinh doanh?",
      options: [
        "Xác định định hướng, ý tưởng kinh doanh.",
        "Phân tích các điều kiện thực hiện ý tưởng kinh doanh.",
        "Xác định mục tiêu kinh doanh.",
        "Xác định chiến lược kinh doanh, chi tiết các hoạt động và kế hoạch thực hiện các hoạt động kinh doanh."
      ],
      answer: 1,
      explanation: "Quy trình chuẩn: Xác định ý tưởng → Xác định mục tiêu → Phân tích các điều kiện thực hiện ý tưởng kinh doanh → Xây dựng chiến lược và kế hoạch thực hiện → Xác định rủi ro và biện pháp xử lí."
    },
    {
      id: 43,
      section: "s2",
      level: "Chủ đề 2",
      question: "Dự định mở cửa hàng bán đồ ăn sáng gần trường học, H xác định khách hàng mục tiêu là học sinh, sinh viên; lựa chọn mức giá, phương thức bán hàng và cách quảng bá sản phẩm phù hợp. Việc làm của H thể hiện nội dung nào trong lập kế hoạch kinh doanh?",
      options: [
        "Xác định trách nhiệm pháp lí của chủ thể kinh doanh.",
        "Xây dựng phương án nhân sự và phân công lao động.",
        "Đánh giá kết quả kinh doanh và điều chỉnh hoạt động.",
        "Xác định chiến lược kinh doanh và thị trường mục tiêu."
      ],
      answer: 3,
      explanation: "Xác định khách hàng mục tiêu, định giá, kênh bán hàng và tiếp thị thuộc xác định chiến lược kinh doanh và thị trường mục tiêu."
    },
    {
      id: 44,
      section: "s2",
      level: "Chủ đề 2",
      question: "M có 20 triệu đồng và dự định kinh doanh phụ kiện điện thoại trực tuyến. Sau khi tính toán chi phí nhập hàng, đóng gói, quảng cáo và vận chuyển, M nhận thấy số vốn hiện có chưa đủ để triển khai kế hoạch. M nên lựa chọn phương án nào?",
      options: [
        "Vay vốn để có tiền nhập hàng mà không cần dự báo doanh thu.",
        "Điều chỉnh quy mô kinh doanh và cân đối lại các khoản chi phí phù hợp với nguồn vốn.",
        "Tăng giá bán sản phẩm để bù đắp toàn bộ chi phí phát sinh.",
        "Tiếp tục triển khai kế hoạch vì kinh doanh trực tuyến không cần nhiều vốn."
      ],
      answer: 1,
      explanation: "Khi nguồn vốn chưa đáp ứng, phương án an toàn và khả thi là điều chỉnh quy mô và cân đối lại chi phí cho phù hợp năng lực tài chính."
    },
    {
      id: 45,
      section: "s2",
      level: "Chủ đề 2",
      question: "P xây dựng kế hoạch kinh doanh trà sữa với số vốn 50 triệu đồng. Khi trình bày kế hoạch, P giới thiệu sản phẩm, khách hàng mục tiêu, địa điểm kinh doanh, nguồn vốn, dự kiến doanh thu, chi phí và biện pháp xử lí rủi ro. Đây là biểu hiện của việc nào sau đây?",
      options: [
        "Mô tả tương đối đầy đủ kế hoạch kinh doanh của bản thân dựa trên các nội dung đã xác định.",
        "Thực hiện hoạt động kinh doanh mà không cần đánh giá tính khả thi của kế hoạch.",
        "Xác định mục tiêu kinh doanh nhưng chưa xây dựng phương án triển khai cụ thể.",
        "Đánh giá kết quả kinh doanh sau khi đã hoàn thành hoạt động sản xuất."
      ],
      answer: 0,
      explanation: "Bản trình bày của P đã bao quát đầy đủ các thành phần cốt lõi của một kế hoạch kinh doanh."
    },

    // 3. Trách nhiệm xã hội của doanh nghiệp (Câu 46 - 73)
    {
      id: 46,
      section: "s3",
      level: "Chủ đề 3",
      question: "Nội dung nào dưới đây thể hiện trách nhiệm kinh tế của doanh nghiệp?",
      options: [
        "Sản xuất hàng hóa với giá cả hợp lý.",
        "Khuyến mại hàng kém chất lượng.",
        "Sản xuất hàng giả để thu lợi bất chính.",
        "Giới thiệu sai chất lượng sản phẩm."
      ],
      answer: 0,
      explanation: "Trách nhiệm kinh tế là sản xuất, cung ứng hàng hóa, dịch vụ đáp ứng nhu cầu xã hội với chất lượng và giá cả hợp lý, tạo lợi nhuận và việc làm."
    },
    {
      id: 47,
      section: "s3",
      level: "Chủ đề 3",
      question: "Nội dung nào dưới đây không thể hiện ý nghĩa của việc thực hiện trách nhiệm xã hội của doanh nghiệp?",
      options: [
        "Bảo vệ môi trường sống.",
        "Tránh rủi ro và khủng hoảng.",
        "Gây thiệt hại cho người tiêu dùng.",
        "Tăng năng suất lao động."
      ],
      answer: 2,
      explanation: "Thực hiện trách nhiệm xã hội giúp bảo vệ người tiêu dùng và môi trường, không gây thiệt hại cho người tiêu dùng."
    },
    {
      id: 48,
      section: "s3",
      level: "Chủ đề 3",
      question: "Doanh nghiệp hoạt động hiệu quả, có lợi nhuận, tạo ra việc làm có mức lương tương xứng là thể hiện hình thức trách nhiệm xã hội nào của doanh nghiệp?",
      options: [
        "Nhân văn.",
        "Đạo đức.",
        "Pháp lý.",
        "Kinh tế."
      ],
      answer: 3,
      explanation: "Hoạt động hiệu quả, có lợi nhuận và tạo việc làm với thu nhập tương xứng là nội dung của trách nhiệm kinh tế."
    },
    {
      id: 49,
      section: "s3",
      level: "Chủ đề 3",
      question: "Công ty K thực hiện đầy đủ nghĩa vụ đóng thuế hằng tháng. Vào đầu tháng Chín hằng năm, công ty tự nguyện trao học bổng cho học sinh có hoàn cảnh khó khăn. Ngoài ra, công ty còn chủ động công bố trung thực những hạn chế của sản phẩm ngay cả khi pháp luật không bắt buộc. Theo thứ tự, các hoạt động trên thể hiện những hình thức thực hiện trách nhiệm xã hội nào của doanh nghiệp?",
      options: [
        "Kinh tế – đạo đức – pháp lí.",
        "Pháp lý – đạo đức – nhân văn.",
        "Pháp lý – nhân văn – đạo đức.",
        "Kinh tế – nhân văn – đạo đức."
      ],
      answer: 2,
      explanation: "Đóng thuế đúng luật là trách nhiệm pháp lý; tự nguyện trao học bổng là trách nhiệm nhân văn; trung thực vượt trên yêu cầu pháp luật là trách nhiệm đạo đức."
    },
    {
      id: 50,
      section: "s3",
      level: "Chủ đề 3",
      question: "Một doanh nghiệp lựa chọn giữa hai nhà cung cấp. Nhà cung cấp thứ nhất có giá thấp hơn 12% nhưng đã được xác minh đang vi phạm nghiêm trọng quy định lao động. Nhà cung cấp thứ hai có giá cao hơn nhưng đáp ứng yêu cầu chất lượng, lao động và môi trường. Khi các điều kiện khác phù hợp, lựa chọn nào thể hiện trách nhiệm xã hội tốt hơn?",
      options: [
        "Chọn nhà cung cấp thứ nhất để tiết kiệm chi phí, nâng cao lợi nhuận và tăng khả năng cạnh tranh.",
        "Chọn nhà cung cấp thứ hai để bảo đảm trách nhiệm pháp lí, kinh tế và đạo đức.",
        "Chọn nhà cung cấp thứ nhất nhưng yêu cầu cam kết khắc phục vi phạm sau khi ký hợp đồng.",
        "Chọn nhà cung cấp thứ hai nhưng yêu cầu họ cắt giảm chi phí bằng cách bỏ qua các tiêu chuẩn môi trường."
      ],
      answer: 1,
      explanation: "Hợp tác với nhà cung cấp tuân thủ pháp luật lao động, bảo vệ môi trường và đảm bảo chất lượng thể hiện đầy đủ trách nhiệm pháp lí, kinh tế và đạo đức."
    },
    {
      id: 51,
      section: "s3",
      level: "Chủ đề 3",
      question: "Trách nhiệm xã hội của doanh nghiệp về mặt đạo đức không thể hiện ở việc mọi doanh nghiệp khi tiến hành kinh doanh đều phải",
      options: [
        "giữ chữ tín với đối tác và khách hàng.",
        "đối xử công bằng với các nhân viên.",
        "chăm lo đời sống người lao động.",
        "khai thác và tàn phá tài nguyên."
      ],
      answer: 3,
      explanation: "Khai thác và tàn phá tài nguyên là hành vi vô trách nhiệm, vi phạm cả pháp luật lẫn đạo đức kinh doanh."
    },
    {
      id: 52,
      section: "s3",
      level: "Chủ đề 3",
      question: "Doanh nghiệp sản xuất hàng giả, vi phạm các quy định của pháp luật về sản xuất và kinh doanh, là trực tiếp không thực hiện hình thức trách nhiệm xã hội nào sau đây?",
      options: [
        "Pháp lý.",
        "Kinh tế.",
        "Đạo đức.",
        "Nhân văn."
      ],
      answer: 0,
      explanation: "Sản xuất hàng giả là hành vi vi phạm trực tiếp các quy định của pháp luật nên vi phạm trách nhiệm pháp lý."
    },
    {
      id: 53,
      section: "s3",
      level: "Chủ đề 3",
      question: "Toàn bộ trách nhiệm bắt buộc và tự nguyện mà một doanh nghiệp thực hiện đối với xã hội bằng những chính sách và việc làm cụ thể nhằm mang lại ảnh hưởng tích cực đến xã hội được gọi là",
      options: [
        "trách nhiệm xã hội của doanh nghiệp.",
        "nghĩa vụ nộp thuế của doanh nghiệp.",
        "văn hóa tiêu dùng của doanh nghiệp.",
        "chiến lược độc quyền của doanh nghiệp."
      ],
      answer: 0,
      explanation: "Đây là khái niệm trách nhiệm xã hội của doanh nghiệp."
    },
    {
      id: 54,
      section: "s3",
      level: "Chủ đề 3",
      question: "Việc doanh nghiệp tuân thủ đầy đủ các quy định của pháp luật về thuế, môi trường, lao động và an toàn vệ sinh thực phẩm là biểu hiện của hình thức trách nhiệm xã hội nào?",
      options: [
        "Trách nhiệm nhân văn.",
        "Trách nhiệm pháp lí.",
        "Trách nhiệm từ thiện.",
        "Trách nhiệm đạo đức tự nguyện."
      ],
      answer: 1,
      explanation: "Tuân thủ các quy định bắt buộc của Nhà nước về thuế, lao động, môi trường, an toàn thực phẩm là trách nhiệm pháp lí."
    },
    {
      id: 55,
      section: "s3",
      level: "Chủ đề 3",
      question: "Việc doanh nghiệp thực hiện tốt trách nhiệm xã hội sẽ mang lại lợi ích trực tiếp nào sau đây cho chính doanh nghiệp đó?",
      options: [
        "Được miễn toàn bộ các loại thuế thu nhập doanh nghiệp trong suốt quá trình hoạt động.",
        "Nâng cao uy tín, thương hiệu, tạo niềm tin với khách hàng và tăng năng lực cạnh tranh.",
        "Loại bỏ hoàn toàn mọi rủi ro biến động giá cả nguyên vật liệu trên thị trường.",
        "Được quyền tự ý điều chỉnh các quy định của Bộ luật Lao động theo ý muốn."
      ],
      answer: 1,
      explanation: "Thực hiện tốt trách nhiệm xã hội giúp doanh nghiệp nâng cao uy tín, thương hiệu, giữ chân nhân tài và tăng sức cạnh tranh."
    },
    {
      id: 56,
      section: "s3",
      level: "Chủ đề 3",
      question: "Doanh nghiệp Y thường xuyên trích một phần lợi nhuận để xây dựng nhà tình nghĩa, trao học bổng cho học sinh nghèo hiếu học. Việc làm này thể hiện ý nghĩa xã hội nào của trách nhiệm doanh nghiệp?",
      options: [
        "Góp phần giải quyết các vấn đề xã hội, lan tỏa giá trị nhân văn và thúc đẩy phát triển bền vững.",
        "Giúp doanh nghiệp trốn tránh nghĩa vụ đóng bảo hiểm xã hội cho người lao động.",
        "Làm giảm chất lượng sản phẩm để tiết kiệm chi phí dành cho hoạt động từ thiện.",
        "Tạo ra sự cạnh tranh không lành mạnh đối với các doanh nghiệp quy mô nhỏ."
      ],
      answer: 0,
      explanation: "Hoạt động thiện nguyện góp phần giải quyết khó khăn cộng đồng, lan tỏa giá trị nhân văn và phát triển bền vững."
    },
    {
      id: 57,
      section: "s3",
      level: "Chủ đề 3",
      question: "Tại sao trách nhiệm pháp lí được coi là nền tảng bắt buộc trong việc thực hiện trách nhiệm xã hội của mọi doanh nghiệp?",
      options: [
        "Vì doanh nghiệp chỉ cần làm từ thiện là có thể bỏ qua các quy định của pháp luật.",
        "Vì mọi doanh nghiệp khi tiến hành kinh doanh đều phải tuân thủ quy định của pháp luật.",
        "Vì trách nhiệm pháp lí mang lại lợi nhuận cao hơn trách nhiệm kinh tế.",
        "Vì pháp luật quy định doanh nghiệp phải dành 50% lợi nhuận cho hoạt động cộng đồng."
      ],
      answer: 1,
      explanation: "Tuân thủ pháp luật là yêu cầu bắt buộc tối thiểu đối với mọi doanh nghiệp khi tham gia sản xuất, kinh doanh."
    },
    {
      id: 58,
      section: "s3",
      level: "Chủ đề 3",
      question: "Một doanh nghiệp sản xuất thực phẩm chủ động không sử dụng một loại phụ gia được phép sử dụng nhưng có nguy cơ ảnh hưởng lâu dài đến sức khỏe, nhằm bảo vệ sức khỏe lâu dài cho người tiêu dùng. Hành động này thể hiện sự gắn kết giữa trách nhiệm kinh tế với trách nhiệm nào?",
      options: [
        "Trách nhiệm đạo đức.",
        "Trách nhiệm hình sự.",
        "Trách nhiệm hành chính.",
        "Trách nhiệm bồi thường thiệt hại."
      ],
      answer: 0,
      explanation: "Chủ động làm điều đúng đắn vì sức khỏe người tiêu dùng ngay cả khi pháp luật chưa cấm là biểu hiện của trách nhiệm đạo đức."
    },
    {
      id: 59,
      section: "s3",
      level: "Chủ đề 3",
      question: "Hoạt động nào sau đây của doanh nghiệp thể hiện trách nhiệm nhân văn?",
      options: [
        "Trả lương đúng hạn và đóng bảo hiểm y tế đầy đủ cho công nhân.",
        "Sản xuất hàng hóa đúng tiêu chuẩn chất lượng đã công bố.",
        "Tài trợ xây dựng thư viện sách miễn phí cho học sinh vùng cao.",
        "Kê khai trung thực doanh thu và nộp thuế đúng thời hạn."
      ],
      answer: 2,
      explanation: "Tài trợ xây dựng thư viện cho học sinh vùng cao là hoạt động từ thiện, đóng góp tự nguyện cho cộng đồng (trách nhiệm nhân văn)."
    },
    {
      id: 60,
      section: "s3",
      level: "Chủ đề 3",
      question: "Công ty dệt may P luôn chú trọng cải tiến dây chuyền sản xuất để nâng cao năng suất, tạo ra sản phẩm chất lượng với giá cạnh tranh và mang lại lợi nhuận ổn định cho cổ đông. Công ty P đã thực hiện tốt trách nhiệm nào?",
      options: [
        "Trách nhiệm nhân văn.",
        "Trách nhiệm pháp lí.",
        "Trách nhiệm kinh tế.",
        "Trách nhiệm môi trường."
      ],
      answer: 2,
      explanation: "Tối ưu hóa sản xuất, tạo ra sản phẩm chất lượng, giá cạnh tranh và mang lại lợi nhuận cho cổ đông là trách nhiệm kinh tế."
    },
    {
      id: 61,
      section: "s3",
      level: "Chủ đề 3",
      question: "Nhận định nào sau đây phản ánh đúng mối quan hệ giữa các hình thức trách nhiệm xã hội của doanh nghiệp?",
      options: [
        "Trách nhiệm nhân văn là yêu cầu bắt buộc về mặt pháp luật đối với mọi doanh nghiệp.",
        "Trách nhiệm kinh tế và pháp lí là nền tảng; trách nhiệm đạo đức thể hiện việc tuân thủ các chuẩn mực đạo đức; trách nhiệm nhân văn thể hiện sự tự nguyện đóng góp cho cộng đồng.",
        "Doanh nghiệp chỉ cần làm từ thiện thì được miễn trừ nghĩa vụ nộp thuế và bảo vệ môi trường.",
        "Thực hiện trách nhiệm đạo đức luôn làm triệt tiêu lợi nhuận và phá sản doanh nghiệp."
      ],
      answer: 1,
      explanation: "Bốn hình thức trách nhiệm (kinh tế, pháp lí, đạo đức, nhân văn) bổ trợ cho nhau, trong đó kinh tế và pháp lí là nền tảng bắt buộc, đạo đức và nhân văn thể hiện mức độ tự giác cao hơn."
    },
    {
      id: 62,
      section: "s3",
      level: "Chủ đề 3",
      question: "Trong tình huống giả định pháp luật không bắt buộc các quán cà phê ngừng sử dụng ly nhựa dùng một lần, chuỗi cửa hàng V chủ động chuyển sang sử dụng vật dụng có thể tái sử dụng nhằm giảm rác thải nhựa. Hành động của chuỗi V thể hiện rõ nhất trách nhiệm nào?",
      options: [
        "Trách nhiệm pháp lí.",
        "Trách nhiệm kinh tế.",
        "Trách nhiệm đạo đức.",
        "Trách nhiệm nhân văn."
      ],
      answer: 2,
      explanation: "Thực hiện các hành động bảo vệ môi trường và cộng đồng vượt trên mức pháp luật yêu cầu thể hiện trách nhiệm đạo đức trong kinh doanh."
    },
    {
      id: 63,
      section: "s3",
      level: "Chủ đề 3",
      question: "Công ty Hóa chất Z đầu tư hệ thống xử lí nước thải đạt quy chuẩn kĩ thuật bắt buộc theo quy định pháp luật trước khi xả ra sông dù chi phí vận hành tăng cao, đồng thời trích 1,5 tỉ đồng lợi nhuận để xây dựng nhà tình nghĩa cho các gia đình chính sách. Việc làm của Công ty Z thể hiện sự kết hợp giữa các trách nhiệm xã hội nào?",
      options: [
        "Trách nhiệm kinh tế và trách nhiệm đạo đức.",
        "Trách nhiệm nhân văn và trách nhiệm kinh tế.",
        "Trách nhiệm pháp lí và trách nhiệm kinh tế.",
        "Trách nhiệm pháp lí và trách nhiệm nhân văn."
      ],
      answer: 3,
      explanation: "Xử lí nước thải đạt quy chuẩn bắt buộc theo luật là trách nhiệm pháp lí; trích lợi nhuận xây nhà tình nghĩa là trách nhiệm nhân văn."
    },
    {
      id: 64,
      section: "s3",
      level: "Chủ đề 3",
      question: "Trách nhiệm đạo đức của doanh nghiệp là gì?",
      options: [
        "Thực hiện đầy đủ nghĩa vụ kê khai và nộp thuế theo quy định.",
        "Bảo đảm lợi nhuận cao nhất cho cổ đông.",
        "Tuân thủ các chuẩn mực đạo đức trong kinh doanh, đối xử công bằng với người lao động, khách hàng và không gây tổn hại đến cộng đồng, môi trường.",
        "Bảo đảm giá thành sản phẩm thấp nhất."
      ],
      answer: 2,
      explanation: "Trách nhiệm đạo đức yêu cầu doanh nghiệp thực hiện chuẩn mực đạo đức kinh doanh, công bằng với người lao động, khách hàng và tôn trọng môi trường, cộng đồng."
    },
    {
      id: 65,
      section: "s3",
      level: "Chủ đề 3",
      question: "Doanh nghiệp G hoạt động trong ngành sản xuất phân bón hoá học luôn tuân thủ mọi quy định về an toàn trong sản xuất. Việc làm này là thực hiện trách nhiệm nào sau đây?",
      options: [
        "Kinh tế.",
        "Pháp lí.",
        "Đạo đức.",
        "Nhân văn."
      ],
      answer: 1,
      explanation: "Tuân thủ các quy định bắt buộc về an toàn lao động và an toàn sản xuất là trách nhiệm pháp lí."
    },
    {
      id: 66,
      section: "s3",
      level: "Chủ đề 3",
      question: "Doanh nghiệp G luôn quan tâm tạo việc làm, trả lương, thưởng xứng đáng cho người lao động là đã thực hiện tốt trách nhiệm xã hội trong kinh doanh ở nội dung nào sau đây?",
      options: [
        "Làm tăng năng suất lao động xã hội.",
        "Xoá đói giảm nghèo cho người lao động.",
        "Bảo đảm quyền lợi người lao động.",
        "Tạo uy tín của doanh nghiệp với xã hội."
      ],
      answer: 2,
      explanation: "Tạo việc làm, trả lương thưởng xứng đáng trực tiếp bảo đảm quyền lợi chính đáng của người lao động."
    },
    {
      id: 67,
      section: "s3",
      level: "Chủ đề 3",
      question: "Doanh nghiệp G (sản xuất phân bón hóa học) bảo đảm sản phẩm có chất lượng kèm hướng dẫn sử dụng, đồng thời cử kỹ sư đến các vùng trồng lúa và cây ăn quả để tư vấn, hướng dẫn nông dân sử dụng phân bón an toàn và đạt hiệu quả cao là đã thực hiện tốt trách nhiệm xã hội ở nội dung nào sau đây?",
      options: [
        "Bảo vệ quyền lợi người tiêu dùng.",
        "Mở rộng thị trường.",
        "Bảo đảm quyền lợi người lao động.",
        "Tìm kiếm khách hàng."
      ],
      answer: 0,
      explanation: "Hướng dẫn sử dụng an toàn, hiệu quả cho người nông dân (người mua phân bón) là thực hiện tốt trách nhiệm bảo vệ quyền lợi người tiêu dùng."
    },
    {
      id: 68,
      section: "s3",
      level: "Chủ đề 3",
      question: "Trách nhiệm pháp lí của doanh nghiệp có thể giúp gì cho người tiêu dùng?",
      options: [
        "Bảo đảm sản phẩm an toàn và chất lượng, bảo vệ quyền lợi người tiêu dùng.",
        "Tạo ra sản phẩm giá rẻ nhưng không quan tâm đến chất lượng.",
        "Tăng trưởng lợi nhuận mà không quan tâm đến quyền lợi người tiêu dùng.",
        "Sản xuất sản phẩm độc hại mà không tuân thủ quy định pháp luật."
      ],
      answer: 0,
      explanation: "Khi tuân thủ quy định pháp luật về tiêu chuẩn chất lượng, an toàn và ghi nhãn, quyền lợi và sức khỏe người tiêu dùng được bảo vệ."
    },
    {
      id: 69,
      section: "s3",
      level: "Chủ đề 3",
      question: "Trách nhiệm xã hội có ảnh hưởng gì đến mối quan hệ giữa doanh nghiệp và người lao động?",
      options: [
        "Tăng lợi nhuận nhưng không quan tâm đến quyền lợi người lao động.",
        "Cắt giảm chi phí sản xuất mà không quan tâm đến quyền lợi người lao động.",
        "Tạo môi trường làm việc an toàn, bảo vệ quyền lợi người lao động và giúp phát triển nghề nghiệp.",
        "Không ảnh hưởng đến người lao động."
      ],
      answer: 2,
      explanation: "Thực hiện trách nhiệm xã hội tạo môi trường làm việc an toàn, công bằng, giúp người lao động gắn bó và phát triển nghề nghiệp."
    },
    {
      id: 70,
      section: "s3",
      level: "Chủ đề 3",
      question: "Hoạt động nào dưới đây thể hiện rõ trách nhiệm đạo đức của doanh nghiệp?",
      options: [
        "Tuân thủ nghiêm quy định về bảo vệ môi trường, nộp thuế đầy đủ và bảo đảm an toàn lao động.",
        "Tài trợ học bổng toàn phần cho học sinh nghèo vượt khó tại các tỉnh miền núi biên giới hoặc tại địa phương.",
        "Ban lãnh đạo doanh nghiệp chủ động đối xử công bằng, tôn trọng người lao động và thực hiện các chuẩn mực đạo đức vượt trên yêu cầu bắt buộc của pháp luật.",
        "Tổ chức các giải chạy bộ cộng đồng nhằm nâng cao nhận thức về lối sống lành mạnh."
      ],
      answer: 2,
      explanation: "Phương án A là trách nhiệm pháp lí; B và D là trách nhiệm nhân văn; C thể hiện rõ trách nhiệm đạo đức."
    },
    {
      id: 71,
      section: "s3",
      level: "Chủ đề 3",
      question: "Nội dung nào dưới đây không phải là hình thức thực hiện trách nhiệm xã hội của doanh nghiệp?",
      options: [
        "Kinh tế",
        "Chính trị",
        "Nhân văn",
        "Pháp lí"
      ],
      answer: 1,
      explanation: "Bốn hình thức thực hiện trách nhiệm xã hội của doanh nghiệp gồm: kinh tế, pháp lí, đạo đức và nhân văn (không có chính trị)."
    },
    {
      id: 72,
      section: "s3",
      level: "Chủ đề 3",
      question: "Một doanh nghiệp chủ động công khai báo cáo tài chính, thực hiện nghĩa vụ thuế đầy đủ và không tham gia các hành vi gian lận thương mại. Việc làm này có ý nghĩa như thế nào?",
      options: [
        "Góp phần xây dựng môi trường kinh doanh minh bạch, lành mạnh và nâng cao uy tín doanh nghiệp.",
        "Giúp doanh nghiệp được Nhà nước miễn trừ tất cả trách nhiệm khi xảy ra tranh chấp kinh tế.",
        "Tạo điều kiện để doanh nghiệp tự quyết định các nghĩa vụ tài chính với Nhà nước.",
        "Giúp doanh nghiệp không cần thực hiện trách nhiệm đối với người tiêu dùng."
      ],
      answer: 0,
      explanation: "Minh bạch tài chính, nộp thuế đầy đủ và nói không với gian lận góp phần lành mạnh hóa thị trường và củng cố uy tín doanh nghiệp."
    },
    {
      id: 73,
      section: "s3",
      level: "Chủ đề 3",
      question: "Hai doanh nghiệp cùng kinh doanh một mặt hàng, trong đó doanh nghiệp A chỉ quan tâm đến lợi nhuận, còn doanh nghiệp B vừa chú trọng hiệu quả kinh doanh vừa quan tâm đến quyền lợi người lao động và bảo vệ môi trường. Ý nghĩa nổi bật của việc thực hiện trách nhiệm xã hội ở doanh nghiệp B là gì?",
      options: [
        "Tạo sự hài hòa giữa mục tiêu lợi nhuận với lợi ích của các bên liên quan, góp phần phát triển bền vững.",
        "Giúp doanh nghiệp B không phải chịu những biến động, thay đổi bất ngờ của thị trường.",
        "Bảo đảm doanh nghiệp B có mức lợi nhuận cao hơn và được Nhà nước ưu tiên hơn doanh nghiệp A trong mọi trường hợp.",
        "Giúp doanh nghiệp B chuyển trách nhiệm bảo vệ môi trường cho cộng đồng."
      ],
      answer: 0,
      explanation: "Trách nhiệm xã hội giúp dung hòa lợi ích kinh tế của doanh nghiệp với lợi ích của người lao động, cộng đồng và môi trường để phát triển bền vững."
    },

    // 4. Quản lí thu, chi trong gia đình (Câu 74 - 101)
    {
      id: 74,
      section: "s4",
      level: "Chủ đề 4",
      question: "Nội dung nào dưới đây không thể hiện sự cần thiết phải quản lí thu, chi trong gia đình?",
      options: [
        "Điều chỉnh hành vi tiêu dùng.",
        "Thiết lập mục tiêu tài chính.",
        "Chi tiêu tự do mất kiểm soát.",
        "Kiểm soát các nguồn thu nhập."
      ],
      answer: 2,
      explanation: "Quản lí thu, chi nhằm tránh chi tiêu tự do mất kiểm soát."
    },
    {
      id: 75,
      section: "s4",
      level: "Chủ đề 4",
      question: "Nội dung nào dưới đây không phải là căn cứ để xây dựng kế hoạch quản lí thu, chi trong gia đình?",
      options: [
        "Các khoản chi tiêu trong gia đình.",
        "Các mối quan hệ trong gia đình.",
        "Mục tiêu tài chính trong gia đình.",
        "Các nguồn thu nhập trong gia đình."
      ],
      answer: 1,
      explanation: "Kế hoạch quản lí thu, chi căn cứ vào các nguồn thu nhập, các khoản chi tiêu và mục tiêu tài chính của gia đình."
    },
    {
      id: 76,
      section: "s4",
      level: "Chủ đề 4",
      question: "Những khoản chi tiêu nào dưới đây trong gia đình là khoản chi tiêu không thiết yếu?",
      options: [
        "Chi phí điện nước.",
        "Chi phí học tập.",
        "Chi phí xem phim.",
        "Chi phí ăn, mặc."
      ],
      answer: 2,
      explanation: "Chi phí xem phim thuộc nhu cầu giải trí, linh hoạt (không thiết yếu); điện nước, học tập, ăn mặc cơ bản là chi tiêu thiết yếu."
    },
    {
      id: 77,
      section: "s4",
      level: "Chủ đề 4",
      question: "Khi lập kế hoạch quản lí thu, chi trong gia đình, việc thống nhất các khoản chi thiết yếu và không thiết yếu cần đảm bảo nguyên tắc nào dưới đây?",
      options: [
        "Ưu tiên cho khoản không thiết yếu.",
        "Dành toàn bộ cho khoản không thiết yếu.",
        "Dành toàn bộ cho khoản thiết yếu.",
        "Ưu tiên cho khoản chi tiêu thiết yếu."
      ],
      answer: 3,
      explanation: "Nguyên tắc lập kế hoạch thu, chi là luôn ưu tiên bảo đảm các khoản chi tiêu thiết yếu trước."
    },
    {
      id: 78,
      section: "s4",
      level: "Chủ đề 4",
      question: "Để biết được tình hình tài chính hiện tại từ đó có cơ sở để xây dựng kế hoạch tài chính, mỗi gia đình cần xác định được",
      options: [
        "các nguồn thu nhập trong gia đình.",
        "các vấn đề sẽ phát sinh sau hôn nhân.",
        "các biện pháp thúc đẩy bình đẳng giới.",
        "các mối quan hệ trong và ngoài gia đình."
      ],
      answer: 0,
      explanation: "Xác định các nguồn thu nhập hiện có giúp nắm rõ khả năng tài chính làm cơ sở phân bổ chi tiêu và tiết kiệm."
    },
    {
      id: 79,
      section: "s4",
      level: "Chủ đề 4",
      question: "Gia đình bạn B (có 4 thành viên) đặt ra mục tiêu sau 3 tháng mua một chiếc xe đạp điện chuẩn bị cho em gái vào học trung học phổ thông, sau 3 năm tích luỹ được một khoản tiền cho anh trai vào học đại học, sau 10 năm sẽ mua được một căn chung cư. Mục tiêu tài chính nào dưới đây không được gia đình bạn B xác định?",
      options: [
        "Trung hạn.",
        "Dài hạn.",
        "Không thời hạn.",
        "Ngắn hạn."
      ],
      answer: 2,
      explanation: "3 tháng là ngắn hạn, 3 năm là trung hạn, 10 năm là dài hạn; gia đình không đặt mục tiêu không thời hạn."
    },
    {
      id: 80,
      section: "s4",
      level: "Chủ đề 4",
      question: "Sau khi kết hôn, vợ chồng anh D bàn bạc thống nhất mục tiêu sau 1 năm sẽ mua sắm được những đồ dùng thiết yếu trong gia đình và tiết kiệm được khoảng 100 triệu đồng. Vợ chồng anh D đã thực hiện bước nào dưới đây của quá trình lập kế hoạch thu, chi trong gia đình?",
      options: [
        "Xác định nguồn thu thiết yếu.",
        "Xác định mục tiêu tài chính.",
        "Xác định khoản chi thiết yếu.",
        "Xác định các nguồn thu nhập."
      ],
      answer: 1,
      explanation: "Việc thống nhất số tiền tiết kiệm và món đồ cần mua sau 1 năm là bước xác định mục tiêu tài chính."
    },
    {
      id: 81,
      section: "s4",
      level: "Chủ đề 4",
      question: "Hoạt động sử dụng các khoản thu và chi nhằm đáp ứng nhu cầu vật chất, tinh thần của các thành viên sao cho phù hợp với các nguồn thu nhập của gia đình được gọi là",
      options: [
        "quản lí thu, chi trong gia đình.",
        "kế hoạch đầu tư tài chính quốc gia.",
        "chiến lược kinh doanh hộ gia đình.",
        "phân phối lợi nhuận doanh nghiệp."
      ],
      answer: 0,
      explanation: "Đây là khái niệm về quản lí thu, chi trong gia đình."
    },
    {
      id: 82,
      section: "s4",
      level: "Chủ đề 4",
      question: "Nội dung nào sau đây thuộc về nguồn thu trong gia đình?",
      options: [
        "Tiền đóng học phí cho con cái.",
        "Tiền lương, tiền thưởng từ công việc của các thành viên.",
        "Tiền thanh toán hóa đơn điện, nước hằng tháng.",
        "Tiền mua sắm lương thực, thực phẩm thiết yếu."
      ],
      answer: 1,
      explanation: "Tiền lương, tiền thưởng là nguồn thu nhập của gia đình; các phương án còn lại đều là khoản chi."
    },
    {
      id: 83,
      section: "s4",
      level: "Chủ đề 4",
      question: "Khoản chi nào dưới đây được xếp vào nhóm chi thiết yếu trong gia đình?",
      options: [
        "Chi mua sắm trang sức cao cấp theo trào lưu.",
        "Chi đi du lịch nghỉ dưỡng nước ngoài định kì.",
        "Chi cho ăn uống, nhà ở, điện nước, y tế và giáo dục cơ bản.",
        "Chi tổ chức tiệc tùng xa hoa vượt quá thu nhập."
      ],
      answer: 2,
      explanation: "Ăn uống, nhà ở, điện nước, y tế và giáo dục cơ bản là các nhu cầu thiết yếu để duy trì cuộc sống."
    },
    {
      id: 84,
      section: "s4",
      level: "Chủ đề 4",
      question: "Gia đình anh H và chị T có tổng thu nhập cố định hằng tháng là 30 triệu đồng, áp dụng quy tắc 50/30/20 (50% thiết yếu, 30% linh hoạt, 20% gửi tiết kiệm lập quỹ dự phòng khẩn cấp; quỹ ban đầu bằng 0, không tính lãi). Mục tiêu quỹ dự phòng tối thiểu bằng 5 tháng chi tiêu thiết yếu. Hạn mức chi tiêu thiết yếu tối đa 1 tháng và mục tiêu quỹ dự phòng khẩn cấp lần lượt là bao nhiêu?",
      options: [
        "15 triệu đồng và 75 triệu đồng.",
        "15 triệu đồng và 90 triệu đồng.",
        "9 triệu đồng và 45 triệu đồng.",
        "6 triệu đồng và 30 triệu đồng."
      ],
      answer: 0,
      explanation: "Chi thiết yếu = 50% × 30 = 15 triệu đồng/tháng. Quỹ dự phòng mục tiêu = 5 × 15 = 75 triệu đồng."
    },
    {
      id: 85,
      section: "s4",
      level: "Chủ đề 4",
      question: "Gia đình anh H và chị T có tổng thu nhập cố định hằng tháng là 30 triệu đồng, dành 50% (15 triệu) cho nhu cầu thiết yếu, 30% cho nhu cầu linh hoạt và 20% (6 triệu) gửi tiết kiệm vào cuối mỗi tháng để lập quỹ dự phòng khẩn cấp (ban đầu bằng 0, không tính lãi). Mục tiêu quỹ dự phòng khẩn cấp bằng 5 tháng chi tiêu thiết yếu (75 triệu đồng). Với mức tiết kiệm đều đặn trên, gia đình anh H cần tối thiểu bao nhiêu tháng để tích lũy đủ quỹ dự phòng mục tiêu?",
      options: [
        "10 tháng.",
        "12 tháng.",
        "13 tháng.",
        "15 tháng."
      ],
      answer: 2,
      explanation: "Mỗi tháng tiết kiệm 20% × 30 = 6 triệu đồng. Sau 12 tháng tích lũy được 72 triệu (< 75 triệu), nên phải đến hết tháng thứ 13 (78 triệu ≥ 75 triệu) mới đủ mục tiêu."
    },
    {
      id: 86,
      section: "s4",
      level: "Chủ đề 4",
      question: "Gia đình anh H áp dụng quy tắc 50/30/20 với thu nhập 30 triệu đồng/tháng (tiết kiệm 6 triệu đồng/tháng vào quỹ dự phòng, mục tiêu 75 triệu đồng). Sau khi thực hiện kế hoạch được 5 tháng, gia đình rút 12 triệu đồng từ quỹ dự phòng để sửa nhà. Ngay sau tháng đó, thu nhập tăng thêm 5 triệu đồng/tháng (lên 35 triệu đồng/tháng). Nếu giữ nguyên chi thiết yếu (15 triệu) và chi linh hoạt (9 triệu), dồn toàn bộ phần thu nhập còn lại để bù đắp và hoàn thành mục tiêu quỹ dự phòng 75 triệu đồng, gia đình cần thêm ít nhất bao nhiêu tháng nhận lương nữa?",
      options: [
        "5 tháng.",
        "6 tháng.",
        "7 tháng.",
        "8 tháng."
      ],
      answer: 1,
      explanation: "Sau 5 tháng quỹ có 5 × 6 = 30 triệu; rút 12 triệu còn 18 triệu (còn thiếu 75 − 18 = 57 triệu). Mỗi tháng mới tiết kiệm được 35 − 15 − 9 = 11 triệu. Sau 5 tháng mới chỉ thêm 55 triệu (chưa đủ 57 triệu), nên cần ít nhất 6 tháng (66 triệu ≥ 57 triệu)."
    },
    {
      id: 87,
      section: "s4",
      level: "Chủ đề 4",
      question: "Theo quy tắc quản lí tài chính 50/30/20, tỉ lệ 20% thu nhập hằng tháng nên được ưu tiên phân bổ cho mục đích nào?",
      options: [
        "Nhu cầu thiết yếu (ăn uống, nhà ở, điện nước).",
        "Nhu cầu mong muốn (du lịch, giải trí, mua sắm cá nhân).",
        "Tiết kiệm, tích lũy quỹ dự phòng và đầu tư.",
        "Thanh toán các khoản chi phí sinh hoạt định kì."
      ],
      answer: 2,
      explanation: "Trong quy tắc 50/30/20: 50% cho thiết yếu, 30% cho linh hoạt/mong muốn và 20% cho tiết kiệm, dự phòng, đầu tư."
    },
    {
      id: 88,
      section: "s4",
      level: "Chủ đề 4",
      question: "Gia đình anh T đang xây dựng quỹ dự phòng khẩn cấp để ứng phó với rủi ro mất việc hoặc ốm đau. Nguyên tắc quan trọng nhất của kênh lưu giữ quỹ này là gì?",
      options: [
        "Tính thanh khoản cao, an toàn vốn và tách biệt với chi tiêu hằng ngày.",
        "Rủi ro cao nhưng cam kết sinh lời đột biến trong thời gian ngắn.",
        "Khóa vốn dài hạn từ 5 đến 10 năm và không được rút trước hạn.",
        "Trộn lẫn vào tài khoản thanh toán mua sắm trực tuyến hằng ngày."
      ],
      answer: 0,
      explanation: "Quỹ dự phòng khẩn cấp phải an toàn, dễ rút nhanh khi có sự cố (thanh khoản cao) và tách riêng khỏi tài khoản chi tiêu hằng ngày."
    },
    {
      id: 89,
      section: "s4",
      level: "Chủ đề 4",
      question: "Gia đình chị L thường xuyên rơi vào cảnh thâm hụt chi tiêu vào cuối tháng do mua sắm ngẫu hứng qua các phiên phát sóng trực tiếp (livestream). Biện pháp nào giúp chị L khắc phục hiệu quả tình trạng này?",
      options: [
        "Đăng kí mở thêm nhiều thẻ tín dụng để thanh toán trả sau.",
        "Lập kế hoạch thu chi, ghi chép hằng ngày và thiết lập hạn mức cho nhóm chi mong muốn.",
        "Cắt giảm toàn bộ chi phí dinh dưỡng và y tế của các thành viên.",
        "Vay mượn bạn bè vào cuối mỗi tháng để duy trì mức chi tiêu cũ."
      ],
      answer: 1,
      explanation: "Ghi chép thu chi và đặt trần hạn mức cho khoản chi mong muốn giúp kiểm soát thói quen mua sắm ngẫu hứng."
    },
    {
      id: 90,
      section: "s4",
      level: "Chủ đề 4",
      question: "Gia đình anh Đ và chị M có tổng thu nhập ròng hằng tháng là 35.000.000 đồng, dành 50% cho nhu cầu thiết yếu, 30% cho dự phòng, tiết kiệm và đầu tư, 20% cho vui chơi, giải trí. Hạn mức chi tiêu tối đa hằng tháng cho nhóm nhu cầu thiết yếu của gia đình anh Đ là bao nhiêu?",
      options: [
        "10.500.000 đồng.",
        "17.500.000 đồng.",
        "7.000.000 đồng.",
        "14.000.000 đồng."
      ],
      answer: 1,
      explanation: "50% × 35.000.000 = 17.500.000 đồng."
    },
    {
      id: 91,
      section: "s4",
      level: "Chủ đề 4",
      question: "Gia đình anh Đ và chị M có tổng thu nhập ròng hằng tháng là 35.000.000 đồng, thống nhất dành 50% cho nhu cầu thiết yếu, 30% cho dự phòng, tiết kiệm và đầu tư, 20% cho vui chơi, giải trí. Hiện tại, gia đình đã có sẵn 28.000.000 đồng trong tài khoản tiết kiệm. Nếu thực hiện đúng kế hoạch (không tính lãi và không phát sinh khoản rút tiền), sau 3 tháng tổng số tiền trong tài khoản tiết kiệm là bao nhiêu?",
      options: [
        "38.500.000 đồng.",
        "49.000.000 đồng.",
        "59.500.000 đồng.",
        "63.000.000 đồng."
      ],
      answer: 2,
      explanation: "Mỗi tháng tích lũy 30% × 35.000.000 = 10.500.000 đồng. Sau 3 tháng tích lũy thêm 3 × 10.500.000 = 31.500.000 đồng. Tổng = 28.000.000 + 31.500.000 = 59.500.000 đồng."
    },
    {
      id: 92,
      section: "s4",
      level: "Chủ đề 4",
      question: "Trong quá trình thực hiện kế hoạch tài chính, gia đình anh Đ phát sinh một khoản chi phí khám chữa bệnh ngoài dự kiến. Để bảo đảm thực hiện mục tiêu tài chính đã đề ra, cách xử lí nào sau đây là phù hợp nhất?",
      options: [
        "Sử dụng khoản tiền dự phòng phù hợp với mức chi phí phát sinh và điều chỉnh kế hoạch thu, chi khi cần thiết.",
        "Sử dụng toàn bộ khoản tiền tiết kiệm để giải quyết chi phí phát sinh mà không cần xem xét các mục tiêu tài chính khác.",
        "Vay tiền bên ngoài để thanh toán chi phí, đồng thời tiếp tục giữ nguyên khoản dự phòng.",
        "Cắt giảm toàn bộ các khoản chi thiết yếu để bù đắp khoản chi phí phát sinh."
      ],
      answer: 0,
      explanation: "Quỹ dự phòng sinh ra để xử lí các tình huống khẩn cấp như ốm đau, kết hợp điều chỉnh kế hoạch thu chi cho phù hợp."
    },
    {
      id: 93,
      section: "s4",
      level: "Chủ đề 4",
      question: "Mục tiêu tài chính ngắn hạn của gia đình có thể là gì?",
      options: [
        "Tiết kiệm mua nhà trong 10 năm tới.",
        "Tiết kiệm mua ô tô trong 3 năm tới.",
        "Tiết kiệm tiền mua sắm đồ dùng trong gia đình trong 3 tháng tới.",
        "Tích lũy cho quỹ hưu trí trong 20 năm tới."
      ],
      answer: 2,
      explanation: "Mục tiêu ngắn hạn thường có thời gian dưới 1 năm (như 3 tháng tới)."
    },
    {
      id: 94,
      section: "s4",
      level: "Chủ đề 4",
      question: "Khoản nào sau đây là một nguồn thu nhập thụ động?",
      options: [
        "Tiền lương từ công việc chính.",
        "Tiền thưởng từ công ty.",
        "Tiền làm thêm ngoài giờ.",
        "Tiền lãi từ gửi tiết kiệm."
      ],
      answer: 3,
      explanation: "Tiền lãi gửi tiết kiệm là thu nhập có được từ tài sản/vốn đầu tư mà không phải trực tiếp bỏ sức lao động thường xuyên (thu nhập thụ động)."
    },
    {
      id: 95,
      section: "s4",
      level: "Chủ đề 4",
      question: "Làm thế nào để bảo đảm việc quản lí thu, chi trong gia đình có hiệu quả?",
      options: [
        "Chỉ chi tiêu cho các mục tiêu thiết yếu.",
        "Không cần kiểm soát chi tiêu.",
        "Lập kế hoạch chi tiêu và theo dõi thường xuyên.",
        "Tiết kiệm hết tất cả thu nhập."
      ],
      answer: 2,
      explanation: "Cần lập kế hoạch thu, chi cụ thể và ghi chép, theo dõi, điều chỉnh thường xuyên."
    },
    {
      id: 96,
      section: "s4",
      level: "Chủ đề 4",
      question: "Khi tham gia lập kế hoạch thu, chi, vai trò của mỗi thành viên trong gia đình là gì?",
      options: [
        "Chỉ có người thu nhập chính tham gia.",
        "Mọi thành viên cùng tham gia và đóng góp ý kiến.",
        "Các thành viên không cần tham gia.",
        "Chỉ người tiết kiệm tham gia."
      ],
      answer: 1,
      explanation: "Mọi thành viên đều có trách nhiệm bàn bạc, đóng góp ý kiến và thực hiện theo kế hoạch chung của gia đình."
    },
    {
      id: 97,
      section: "s4",
      level: "Chủ đề 4",
      question: "Kế hoạch quản lí thu, chi cần được điều chỉnh khi nào?",
      options: [
        "Khi thu nhập của gia đình thay đổi.",
        "Khi gia đình không có kế hoạch gì.",
        "Khi tất cả các khoản chi tiêu đã được cắt giảm.",
        "Khi không còn cần thiết phải theo dõi thu, chi."
      ],
      answer: 0,
      explanation: "Khi nguồn thu nhập hoặc nhu cầu chi tiêu biến động đáng kể, gia đình cần điều chỉnh kế hoạch cho sát thực tế."
    },
    {
      id: 98,
      section: "s4",
      level: "Chủ đề 4",
      question: "Nhân vật nào dưới đây đã chi tiêu, sử dụng tiền chưa hợp lí?",
      options: [
        "Mỗi tháng, chị V tiết kiệm 1 triệu đồng để dự phòng rủi ro phát sinh.",
        "Bạn T chia số tiền mình có thành nhiều khoản với mục đích khác nhau.",
        "Anh K dùng 40% số tiền hiện có để chi tiêu cho các nhu cầu thiết yếu.",
        "Chị X dùng hết tiền lương và vay thêm tiền để mua túi xách hàng hiệu, dù chưa đủ tiền chi cho nhu cầu thiết yếu."
      ],
      answer: 3,
      explanation: "Vay nợ để chi cho nhu cầu xa xỉ không thiết yếu khi chưa bảo đảm chi tiêu thiết yếu là hành vi chi tiêu mất kiểm soát."
    },
    {
      id: 99,
      section: "s4",
      level: "Chủ đề 4",
      question: "Việc quản lí thu, chi trong gia đình nhằm:",
      options: [
        "Nâng cao chất lượng cuộc sống xã hội.",
        "Kiểm soát được các nguồn thu, chi trong gia đình.",
        "Nâng cao ý thức, kiến thức của xã hội.",
        "Giúp các thành viên tự do chi tiêu mà không cần theo dõi."
      ],
      answer: 1,
      explanation: "Mục đích trực tiếp của quản lí thu, chi là kiểm soát các nguồn thu, chi và cân đối tài chính trong gia đình."
    },
    {
      id: 100,
      section: "s4",
      level: "Chủ đề 4",
      question: "Do hoạt động kinh doanh gặp khó khăn, thu nhập từ cửa hàng của gia đình anh H giảm, làm tổng thu nhập hằng tháng thấp hơn mức dự kiến. Tuy nhiên, gia đình vẫn duy trì mức chi cho mua sắm và giải trí như trước. Cuối tháng, số tiền còn lại không đủ trang trải các khoản chi thiết yếu nên gia đình phải vay để bù phần thiếu hụt. Nhận định nào sau đây phù hợp khi đánh giá thói quen chi tiêu của gia đình anh H?",
      options: [
        "Chưa hợp lí vì vẫn duy trì khoản chi không thiết yếu khi thu nhập giảm.",
        "Chưa hợp lí vì cần ưu tiên giảm các khoản chi thiết yếu.",
        "Phù hợp vì các mức chi đã được xác định trong kế hoạch từ trước.",
        "Phù hợp vì khoản vay có thể bù chênh lệch giữa thu nhập và chi tiêu."
      ],
      answer: 0,
      explanation: "Khi thu nhập giảm mà vẫn giữ nguyên chi tiêu không thiết yếu (mua sắm, giải trí) dẫn tới thiếu tiền chi thiết yếu là chưa hợp lí."
    },
    {
      id: 101,
      section: "s4",
      level: "Chủ đề 4",
      question: "Do hoạt động kinh doanh gặp khó khăn, thu nhập từ cửa hàng của gia đình anh H giảm, làm tổng thu nhập hằng tháng thấp hơn mức dự kiến, nhưng gia đình vẫn duy trì mức chi cho mua sắm và giải trí như trước dẫn tới cuối tháng phải vay bù vào khoản chi thiết yếu. Với mức thu nhập đã giảm như trên, gia đình anh H nên điều chỉnh kế hoạch thu, chi theo phương án nào sau đây?",
      options: [
        "Giảm khoản tiết kiệm để duy trì các mức chi như kế hoạch ban đầu.",
        "Giảm đồng đều các khoản chi để giữ tỉ lệ phân chia đã xác định.",
        "Giảm khoản chi không thiết yếu, ưu tiên bảo đảm khoản chi thiết yếu.",
        "Sử dụng khoản tích lũy để duy trì cơ cấu chi tiêu như trước."
      ],
      answer: 2,
      explanation: "Khi thu nhập giảm, nguyên tắc đúng là cắt giảm các khoản chi không thiết yếu trước để ưu tiên bảo đảm các khoản chi thiết yếu."
    }
  ],

  part2: [
    // 1. An sinh xã hội (Câu 1 - 5)
    {
      id: 1,
      section: "s1",
      stem: "Đảng và Nhà nước xác định vấn đề bảo đảm nhà ở ổn định cho người dân là một nhiệm vụ xã hội quan trọng. Chính vì vậy, để bảo đảm điều kiện sinh sống tối thiểu cho người dân, theo Luật Nhà ở năm 2014 (tư liệu lịch sử), Nhà nước quy định các chính sách hỗ trợ về nhà ở cho một số đối tượng: hộ gia đình nghèo và cận nghèo tại khu vực nông thôn; hộ gia đình tại khu vực thường xuyên bị ảnh hưởng nặng bởi thiên tai, biến đổi khí hậu; người thu nhập thấp, hộ nghèo, cận nghèo tại khu vực đô thị; người lao động đang làm việc tại các doanh nghiệp trong và ngoài khu công nghiệp; học sinh, sinh viên các học viện, trường đại học, cao đẳng, dạy nghề; học sinh trường dân tộc nội trú công lập được sử dụng nhà ở trong thời gian học tập. Nhà nước đã ban hành một số chính sách về đất đai, huy động vốn, vay vốn ưu đãi và loại hình phát triển nhà ở xã hội. Đồng thời, Nhà nước cũng đã ban hành các cơ chế, chính sách khuyến khích các tổ chức chính trị - xã hội, cộng đồng doanh nghiệp, các tổ chức xã hội và người dân tích cực tham gia xây dựng nhà ở xã hội, nhất là cho các đối tượng nghèo, khó khăn.",
      items: [
        {
          label: "a",
          text: "Vấn đề bảo đảm nhà ở ổn định cho người dân là nội dung cơ bản của chính sách trợ giúp xã hội.",
          answer: false,
          explain: "Bảo đảm nhà ở tối thiểu thuộc chính sách bảo đảm các dịch vụ xã hội cơ bản (gồm giáo dục, y tế, nhà ở, nước sạch, thông tin), không phải chính sách trợ giúp xã hội."
        },
        {
          label: "b",
          text: "Việt Nam cần có chính sách bảo hiểm về nhà ở để hỗ trợ người có thu nhập thấp vay vốn mua nhà ổn định cuộc sống.",
          answer: false,
          explain: "Hỗ trợ người thu nhập thấp vay vốn mua nhà thuộc chính sách tín dụng ưu đãi / phát triển nhà ở xã hội trong dịch vụ xã hội cơ bản, không phải chính sách bảo hiểm."
        },
        {
          label: "c",
          text: "Thực hiện chính sách về nhà ở cho người dân góp phần thúc đẩy tiến bộ xã hội trong quá trình phát triển kinh tế.",
          answer: true,
          explain: "Bảo đảm chỗ ở ổn định cho người thu nhập thấp, công nhân, học sinh sinh viên giúp nâng cao chất lượng sống và thúc đẩy công bằng, tiến bộ xã hội."
        },
        {
          label: "d",
          text: "Giải quyết vấn đề nhà ở xã hội là trách nhiệm của toàn xã hội.",
          answer: true,
          explain: "Đoạn tư liệu nêu rõ Nhà nước khuyến khích các tổ chức chính trị - xã hội, doanh nghiệp, tổ chức xã hội và người dân cùng tham gia xây dựng nhà ở xã hội."
        }
      ]
    },
    {
      id: 2,
      section: "s1",
      stem: "Đọc đoạn thông tin sau: \"Hệ thống an sinh xã hội ở nước ta hiện nay được cấu thành từ nhiều trụ cột chính sách đồng bộ nhằm bảo vệ người dân trước những biến cố trong cuộc sống. Trong đó, bảo hiểm xã hội và bảo hiểm y tế đóng vai trò trụ cột cốt lõi giúp bù đắp thu nhập và chi phí khám chữa bệnh; chính sách việc làm, giảm nghèo giúp người dân nâng cao năng lực tự bảo đảm cuộc sống; trợ giúp xã hội hỗ trợ kịp thời cho người cao tuổi cô đơn, trẻ em mồ côi, người khuyết tật nặng và người dân vùng thiên tai; đồng thời hệ thống dịch vụ xã hội cơ bản bảo đảm mức tối thiểu về giáo dục, y tế, nhà ở, nước sạch và thông tin cho người dân.\"",
      items: [
        {
          label: "a",
          text: "An sinh xã hội là hệ thống các chính sách can thiệp của Nhà nước và các lực lượng xã hội thực hiện nhằm giảm mức độ nghèo đói, nâng cao năng lực tự bảo vệ của người dân và xã hội trước những rủi ro hay nguy cơ giảm hoặc mất thu nhập.",
          answer: true,
          explain: "Phát biểu nêu đúng bản chất và mục tiêu của hệ thống an sinh xã hội."
        },
        {
          label: "b",
          text: "Bảo hiểm xã hội và bảo hiểm thất nghiệp là hai chính sách thuộc nhóm trợ giúp xã hội khẩn cấp dành riêng cho người bị ảnh hưởng bởi thiên tai, lũ lụt.",
          answer: false,
          explain: "BHXH và BHTN thuộc chính sách bảo hiểm (hoạt động theo nguyên tắc đóng – hưởng), không phải nhóm trợ giúp xã hội khẩn cấp."
        },
        {
          label: "c",
          text: "Một trong những vai trò quan trọng của an sinh xã hội là góp phần bảo đảm công bằng xã hội, ổn định chính trị - xã hội và thúc đẩy phát triển kinh tế bền vững.",
          answer: true,
          explain: "An sinh xã hội vừa bảo đảm công bằng, ổn định chính trị - xã hội, vừa tạo động lực cho phát triển kinh tế bền vững."
        },
        {
          label: "d",
          text: "Bảo đảm dịch vụ xã hội cơ bản tối thiểu (như giáo dục, y tế, nhà ở, nước sạch) là một trong những chính sách thuộc hệ thống an sinh xã hội ở Việt Nam.",
          answer: true,
          explain: "Đây là một trong bốn trụ cột chính sách của hệ thống an sinh xã hội ở Việt Nam."
        }
      ]
    },
    {
      id: 3,
      section: "s1",
      stem: "Tại tỉnh H, chính quyền địa phương triển khai đồng bộ các chính sách an sinh xã hội nhằm nâng cao đời sống nhân dân. Đối với người lao động làm việc tại các khu công nghiệp, cơ quan chức năng tăng cường kiểm tra việc tham gia bảo hiểm xã hội, bảo hiểm y tế và bảo hiểm thất nghiệp. Đối với người khuyết tật nặng và người cao tuổi cô đơn không nơi nương tựa, tỉnh thực hiện chi trả trợ cấp xã hội hằng tháng tại cộng đồng. Đối với các hộ nghèo ở vùng sâu, vùng xa, Nhà nước hỗ trợ vay vốn ưu đãi để phát triển sản xuất, đồng thời đầu tư xây dựng trường học, trạm y tế và hệ thống nước sạch đạt chuẩn.",
      items: [
        {
          label: "a",
          text: "Việc chi trả trợ cấp hằng tháng cho người khuyết tật nặng và người cao tuổi cô đơn không nơi nương tựa thuộc chính sách trợ giúp xã hội.",
          answer: true,
          explain: "Đây là hình thức trợ giúp xã hội thường xuyên tại cộng đồng."
        },
        {
          label: "b",
          text: "Hỗ trợ hộ nghèo vay vốn ưu đãi để phát triển sản xuất là biện pháp thuộc chính sách việc làm, thu nhập và giảm nghèo.",
          answer: true,
          explain: "Vay vốn ưu đãi phát triển sản xuất giúp tạo việc làm và thu nhập cho hộ nghèo."
        },
        {
          label: "c",
          text: "Đầu tư xây dựng trường học, trạm y tế và hệ thống nước sạch cho vùng sâu, vùng xa thuộc chính sách bảo hiểm xã hội.",
          answer: false,
          explain: "Xây dựng trường học, trạm y tế, nước sạch thuộc chính sách bảo đảm các dịch vụ xã hội cơ bản, không phải bảo hiểm xã hội."
        },
        {
          label: "d",
          text: "Hệ thống an sinh xã hội ở nước ta chỉ bao gồm ba nhóm chính sách: bảo hiểm; việc làm, thu nhập và giảm nghèo; trợ giúp xã hội.",
          answer: false,
          explain: "Hệ thống an sinh xã hội ở nước ta gồm 4 nhóm chính sách (còn có chính sách bảo đảm các dịch vụ xã hội cơ bản)."
        }
      ]
    },
    {
      id: 4,
      section: "s1",
      stem: "Quốc hội và Chính phủ Việt Nam đã thông qua, phê duyệt 03 Chương trình mục tiêu quốc gia: Chương trình mục tiêu quốc gia giảm nghèo bền vững giai đoạn 2021-2025, Chương trình mục tiêu quốc gia xây dựng nông thôn mới giai đoạn 2021-2025 và Chương trình mục tiêu quốc gia phát triển kinh tế - xã hội vùng đồng bào dân tộc thiểu số và miền núi giai đoạn 2021-2030. Nhằm cụ thể hóa 3 chương trình trên, Thủ tướng Chính phủ đã ban hành một số quyết định quan trọng.",
      items: [
        {
          label: "a",
          text: "Chương trình mục tiêu quốc gia giảm nghèo bền vững đóng vai trò quan trọng trong việc bảo đảm an sinh xã hội cho những người có hoàn cảnh khó khăn.",
          answer: true,
          explain: "Chương trình giúp hỗ trợ sinh kế, đào tạo nghề và nâng cao thu nhập bền vững cho người nghèo."
        },
        {
          label: "b",
          text: "Chương trình xây dựng nông thôn mới giai đoạn 2021-2025 không liên quan đến việc cải thiện đời sống của người dân.",
          answer: false,
          explain: "Xây dựng nông thôn mới trực tiếp nâng cấp hạ tầng, thu nhập và chất lượng sống cho người dân nông thôn."
        },
        {
          label: "c",
          text: "Các chương trình mục tiêu quốc gia chỉ tập trung vào phát triển kinh tế mà không chú trọng đến các yếu tố xã hội.",
          answer: false,
          explain: "Cả 3 chương trình đều kết hợp hài hòa giữa mục tiêu phát triển kinh tế và giải quyết các vấn đề xã hội, an sinh."
        },
        {
          label: "d",
          text: "Chương trình phát triển kinh tế - xã hội vùng đồng bào dân tộc thiểu số góp phần nâng cao chất lượng cuộc sống cho các đối tượng dễ bị tổn thương.",
          answer: true,
          explain: "Chương trình ưu tiên vùng khó khăn và đồng bào dân tộc thiểu số nhằm thu hẹp khoảng cách phát triển và nâng cao chất lượng sống."
        }
      ]
    },
    {
      id: 5,
      section: "s1",
      stem: "Gia đình ông H có hoàn cảnh khó khăn do người lao động chính bị mất việc làm. Gia đình được địa phương hướng dẫn tiếp cận chính sách hỗ trợ việc làm, bảo hiểm y tế và trợ giúp xã hội. Nhờ đó, các thành viên có thêm điều kiện ổn định cuộc sống và từng bước vượt qua khó khăn.",
      items: [
        {
          label: "a",
          text: "An sinh xã hội là hệ thống chính sách và chương trình do Nhà nước cùng các chủ thể xã hội thực hiện nhằm bảo đảm đời sống cho người dân.",
          answer: true,
          explain: "Phát biểu phản ánh đúng khái niệm an sinh xã hội."
        },
        {
          label: "b",
          text: "An sinh xã hội chỉ có vai trò hỗ trợ những người thuộc diện hộ nghèo, không hướng đến các nhóm đối tượng khác.",
          answer: false,
          explain: "An sinh xã hội hướng đến mọi người dân khi gặp rủi ro (ốm đau, thất nghiệp, tuổi già, thiên tai...), không chỉ riêng hộ nghèo."
        },
        {
          label: "c",
          text: "Bảo hiểm xã hội, bảo hiểm y tế và trợ giúp xã hội là những chính sách thuộc hệ thống an sinh xã hội.",
          answer: true,
          explain: "Đây đều là các chính sách trụ cột trong hệ thống an sinh xã hội nước ta."
        },
        {
          label: "d",
          text: "Chính sách an sinh xã hội chỉ tập trung hỗ trợ người dân khi gặp thiên tai, dịch bệnh, không bao gồm hỗ trợ việc làm.",
          answer: false,
          explain: "Chính sách việc làm, thu nhập và giảm nghèo là một trụ cột quan trọng của an sinh xã hội."
        }
      ]
    },

    // 2. Lập kế hoạch kinh doanh (Câu 6 - 10)
    {
      id: 6,
      section: "s2",
      stem: "Sau khi tốt nghiệp đại học ngành công nghệ sinh học, với lợi thế là nhà gần các trường đại học, lại có diện tích đất lớn, chị D quyết định lập nghiệp bằng con đường kinh doanh sản phẩm cây cảnh mini với mong muốn sau hai năm sẽ thành lập một doanh nghiệp phân phối các sản phẩm này. Chị xác định đây là lĩnh vực kinh doanh không đòi hỏi vốn lớn, trong khi thị trường là các bạn sinh viên có nhu cầu khá cao về loại sản phẩm này, lại không đòi hỏi phải thuê nhiều lao động. Khi bắt tay vào thực hiện công việc kinh doanh, chị đã tìm các nguồn hàng ở nhiều nơi có truyền thống kinh doanh cây cảnh để nhập về bán. Ngoài việc thuê một cửa hàng gần trường đại học để bán và giới thiệu sản phẩm, chị D còn ứng dụng các nền tảng mạng xã hội để đăng và quảng bá sản phẩm. Do thời gian đầu chưa có nhiều kinh nghiệm, nên nhiều cây cảnh chị cung cấp bị sâu bệnh và chết, đối tượng khách hàng chưa thực sự nhiều, vốn bỏ ra tuy được bảo toàn nhưng lợi nhuận không cao. Từ thực tế kinh doanh, chị quyết định mở rộng sản xuất và lên kế hoạch đầu tư thêm nhiều cửa hàng mới cũng như phát triển kênh truyền thông nhằm mở rộng thị trường.",
      items: [
        {
          label: "a",
          text: "Chị D đã biết dựa vào lợi thế nội tại của mình để xác định ý tưởng kinh doanh.",
          answer: true,
          explain: "Chị D tận dụng chuyên môn công nghệ sinh học, đất rộng và vị trí gần các trường đại học để chọn kinh doanh cây cảnh mini."
        },
        {
          label: "b",
          text: "Việc đặt mục tiêu sau hai năm sẽ thành lập doanh nghiệp là không hợp lý.",
          answer: false,
          explain: "Mục tiêu sau 2 năm thành lập doanh nghiệp là mục tiêu rõ ràng, có thời hạn cụ thể và phù hợp với định hướng phát triển."
        },
        {
          label: "c",
          text: "Chị D chưa biết phân tích các điều kiện về thị trường và tài chính khi thực hiện ý tưởng kinh doanh.",
          answer: false,
          explain: "Chị D đã phân tích rõ vốn không đòi hỏi lớn (tài chính), sinh viên có nhu cầu cao (thị trường) và không cần nhiều lao động (nhân sự)."
        },
        {
          label: "d",
          text: "Việc lập kế hoạch kinh doanh đã giúp chị D phát huy tốt được các lợi thế của mình.",
          answer: true,
          explain: "Nhờ xác định đúng lợi thế và lập kế hoạch kênh bán, chị D bảo toàn được vốn và từng bước điều chỉnh kế hoạch mở rộng."
        }
      ]
    },
    {
      id: 7,
      section: "s2",
      stem: "Đọc đoạn thông tin sau: \"Trước khi khởi nghiệp mở xưởng sản xuất đồ gỗ nội thất thông minh, anh D đã dành 3 tháng để lập bản kế hoạch kinh doanh chi tiết. Anh tiến hành khảo sát nhu cầu của các hộ gia đình trẻ sống tại chung cư, đánh giá điểm mạnh – điểm yếu của các xưởng mộc truyền thống lân cận, dự toán chi phí máy móc, nguồn nguyên liệu gỗ đạt chuẩn, cơ cấu nhân sự thợ lành nghề và kịch bản xử lí khi giá nguyên liệu đầu vào tăng cao. Nhờ bản kế hoạch này, anh D đã thuyết phục thành công ngân hàng giải ngân gói vay ưu đãi và vận hành xưởng đi vào ổn định chỉ sau 4 tháng.\"",
      items: [
        {
          label: "a",
          text: "Việc lập kế hoạch kinh doanh giúp chủ thể kinh doanh xác định rõ mục tiêu, chiến lược, thị trường, khách hàng và chủ động ứng phó với các rủi ro có thể phát sinh.",
          answer: true,
          explain: "Đây là vai trò cốt lõi của việc lập kế hoạch kinh doanh."
        },
        {
          label: "b",
          text: "Trong quy trình lập kế hoạch kinh doanh, bước phân tích các điều kiện thực hiện ý tưởng kinh doanh (vốn, nhân sự, thị trường) được tiến hành trước khi xác định ý tưởng kinh doanh.",
          answer: false,
          explain: "Phải xác định định hướng, ý tưởng kinh doanh trước rồi mới tiến hành phân tích các điều kiện thực hiện ý tưởng đó."
        },
        {
          label: "c",
          text: "Bản kế hoạch kinh doanh bài bản và khả thi là cơ sở quan trọng để nhà khởi nghiệp huy động vốn từ các nhà đầu tư hoặc tổ chức tín dụng.",
          answer: true,
          explain: "Như trường hợp anh D, bản kế hoạch chi tiết giúp thuyết phục ngân hàng giải ngân gói vay ưu đãi."
        },
        {
          label: "d",
          text: "Khi lập kế hoạch kinh doanh, chủ thể chỉ cần tập trung xây dựng mục tiêu lợi nhuận mà không cần đánh giá điểm mạnh, điểm yếu của đối thủ cạnh tranh.",
          answer: false,
          explain: "Phân tích đối thủ cạnh tranh là nội dung thiết yếu giúp nhận diện cơ hội, thách thức và lợi thế cạnh tranh."
        }
      ]
    },
    {
      id: 8,
      section: "s2",
      stem: "Sau khi tốt nghiệp trung cấp nghề chế biến món ăn, bạn K dự định mở một quán ăn vặt phục vụ học sinh, sinh viên gần cổng trường đại học với số vốn tiết kiệm 60 triệu đồng. Ban đầu, K định dùng toàn bộ số tiền này để thuê mặt bằng rộng và mua sắm bàn ghế sang trọng ngay lập tức. Tuy nhiên, sau khi tham khảo ý kiến thầy giáo, K quyết định dành 1 tuần để khảo sát khẩu vị, mức chi tiêu trung bình của sinh viên và giá bán của các quán xung quanh. Trên cơ sở đó, K lập bản kế hoạch kinh doanh chi tiết, lựa chọn thuê mặt bằng nhỏ gọn gần khu trọ, tập trung vào chất lượng món ăn sạch, giá bình dân và trích lại 15 triệu đồng làm vốn dự phòng cho 2 tháng đầu hoạt động.",
      items: [
        {
          label: "a",
          text: "Việc bạn K khảo sát khẩu vị, mức chi tiêu của sinh viên và giá bán của các quán xung quanh thể hiện bước phân tích thị trường và đối thủ cạnh tranh.",
          answer: true,
          explain: "Khảo sát nhu cầu khách hàng (khẩu vị, chi tiêu) và giá bán của đối thủ chính là phân tích thị trường và đối thủ cạnh tranh."
        },
        {
          label: "b",
          text: "Quyết định trích lại 15 triệu đồng làm vốn dự phòng trong 2 tháng đầu của K cho thấy sự thiếu quyết đoán, làm giảm quy mô và lợi nhuận của quán ăn.",
          answer: false,
          explain: "Giữ lại vốn dự phòng là cách quản trị tài chính và phòng ngừa rủi ro thông minh cho giai đoạn đầu mới mở quán."
        },
        {
          label: "c",
          text: "Bản kế hoạch kinh doanh chi tiết giúp K phân bổ nguồn vốn hợp lí, hạn chế rủi ro thua lỗ trong giai đoạn đầu khởi nghiệp.",
          answer: true,
          explain: "Nhờ lập kế hoạch dựa trên khảo sát, K tránh dồn hết vốn vào mặt bằng đắt đỏ và có quỹ dự phòng."
        },
        {
          label: "d",
          text: "Lập kế hoạch kinh doanh chỉ cần thiết đối với các doanh nghiệp có quy mô lớn, không có ý nghĩa đối với những mô hình kinh doanh nhỏ như quán ăn của bạn K.",
          answer: false,
          explain: "Mô hình kinh doanh nhỏ vốn ít càng cần lập kế hoạch chặt chẽ để tránh thua lỗ."
        }
      ]
    },
    {
      id: 9,
      section: "s2",
      stem: "Trong bối cảnh thị trường hiện nay, sự phát triển của công nghệ đã mở ra nhiều cơ hội mới cho doanh nghiệp. Anh T đã xây dựng ý tưởng kinh doanh trên cơ sở tạo ra một nền tảng trực tuyến kết nối các nhà sản xuất địa phương với người tiêu dùng. Bằng cách này, anh T đã có nguồn khách hàng lớn là người tiêu dùng trong và ngoài nước có thể mua các sản phẩm chất lượng tốt. Đồng thời, doanh nghiệp có thể hỗ trợ các nhà sản xuất nhỏ và phát triển nền kinh tế địa phương. Hoạt động kinh doanh của anh T đã góp phần giải quyết được công ăn việc làm cho nhiều lao động ở địa phương, phát triển kinh tế cho bà con nơi anh sinh sống.",
      items: [
        {
          label: "a",
          text: "Anh T đã tập trung vào việc xây dựng thương hiệu cho sản phẩm mà không chú trọng đến kênh phân phối.",
          answer: false,
          explain: "Xây dựng nền tảng trực tuyến kết nối nhà sản xuất với người tiêu dùng chính là chú trọng phát triển kênh phân phối hiện đại."
        },
        {
          label: "b",
          text: "Việc kết nối các nhà sản xuất địa phương với người tiêu dùng không ảnh hưởng đến sự phát triển kinh tế địa phương.",
          answer: false,
          explain: "Đoạn văn nêu rõ hoạt động của anh T giúp giải quyết việc làm và phát triển kinh tế cho bà con địa phương."
        },
        {
          label: "c",
          text: "Anh T đã sử dụng công nghệ để mở rộng mạng lưới khách hàng và tăng cường hiệu quả kinh doanh.",
          answer: true,
          explain: "Nhờ nền tảng trực tuyến, anh T tiếp cận được khách hàng lớn cả trong và ngoài nước."
        },
        {
          label: "d",
          text: "Nền tảng trực tuyến mà anh T xây dựng chỉ phục vụ cho một nhóm khách hàng nhất định và không có tiềm năng phát triển.",
          answer: false,
          explain: "Nền tảng có nguồn khách hàng lớn trong và ngoài nước, mang lại tiềm năng phát triển rộng mở."
        }
      ]
    },
    {
      id: 10,
      section: "s2",
      stem: "Nhận thấy nhu cầu sử dụng đồ uống lành mạnh của nhân viên văn phòng ngày càng tăng, chị M dự định mở cửa hàng nước ép trái cây. Trước khi triển khai, chị khảo sát khách hàng, phân tích đối thủ cạnh tranh, xác định số vốn cần thiết, dự kiến doanh thu và xây dựng phương án quảng bá sản phẩm. Sau đó, chị đánh giá những rủi ro có thể phát sinh để điều chỉnh kế hoạch phù hợp.",
      items: [
        {
          label: "a",
          text: "Việc xác định nhu cầu thị trường đã đủ cơ sở để chị M quyết định đầu tư, không cần xem xét thêm khả năng huy động vốn và nguồn lực thực hiện.",
          answer: false,
          explain: "Ngoài nhu cầu thị trường, chủ thể bắt buộc phải phân tích tài chính, nhân sự, nguồn cung và rủi ro trước khi đầu tư."
        },
        {
          label: "b",
          text: "Chị M cần xác định mục tiêu kinh doanh trước khi phân tích các điều kiện và xây dựng phương án triển khai nhằm bảo đảm sự thống nhất trong kế hoạch.",
          answer: true,
          explain: "Xác định mục tiêu rõ ràng ngay sau ý tưởng giúp định hướng thống nhất cho các bước phân tích điều kiện và lập chiến lược."
        },
        {
          label: "c",
          text: "Việc dự kiến doanh thu và lợi nhuận có thể thay thế cho hoạt động phân tích rủi ro vì các chỉ tiêu tài chính đã phản ánh hiệu quả kinh doanh.",
          answer: false,
          explain: "Dự kiến doanh thu là kịch bản kỳ vọng, không thể thay thế việc nhận diện rủi ro và xây dựng biện pháp phòng ngừa."
        },
        {
          label: "d",
          text: "Chị M nên lựa chọn phương án kinh doanh có doanh thu dự kiến cao nhất, ngay cả khi phương án đó vượt quá khả năng tài chính hiện có.",
          answer: false,
          explain: "Phương án kinh doanh phải khả thi và phù hợp với nguồn lực tài chính hiện có."
        }
      ]
    },

    // 3. Trách nhiệm xã hội của doanh nghiệp (Câu 11 - 15)
    {
      id: 11,
      section: "s3",
      stem: "Ông S là giám đốc công ty cổ phần sản xuất hàng công nghiệp. Trong quá trình sản xuất, ông đã chỉ đạo công ty làm mọi cách để giảm chi phí sản xuất nhằm tăng lợi nhuận cho công ty, kể cả việc bỏ qua trách nhiệm của công ty về bảo vệ môi trường như phát thải khí vượt quá mức quy định và xả nước thải chưa qua xử lí vào nguồn nước, gây ảnh hưởng nghiêm trọng đến sức khoẻ và đời sống của người dân khu vực xung quanh. Đối với sản phẩm của công ty, khi sản phẩm có chỗ đứng trên thị trường, ông S chỉ đạo công ty thay đổi một số linh kiện có giá rẻ hơn để lắp ráp vào sản phẩm, làm giảm chi phí sản xuất, tăng lợi nhuận cho công ty. Đối với người lao động, công ty đã cố tình né tránh nghĩa vụ đóng bảo hiểm xã hội bắt buộc đối với một số lao động thuộc diện phải tham gia đồng thời tạo điều kiện để họ được tự do di chuyển sang công ty khác nếu cần.",
      items: [
        {
          label: "a",
          text: "Giám đốc S chưa thực hiện tốt trách nhiệm pháp lí và trách nhiệm đạo đức trong quá trình hoạt động sản xuất kinh doanh.",
          answer: true,
          explain: "Xả thải gây ô nhiễm, né tránh BHXH bắt buộc là vi phạm trách nhiệm pháp lí; đánh tráo linh kiện rẻ hơn lừa dối khách hàng là vi phạm trách nhiệm đạo đức."
        },
        {
          label: "b",
          text: "Việc bỏ qua yếu tố về môi trường cũng như lắp ráp sản phẩm có giá rẻ hơn để tối ưu hóa lợi nhuận là phù hợp với trách nhiệm kinh tế của doanh nghiệp.",
          answer: false,
          explain: "Trách nhiệm kinh tế không tách rời nghĩa vụ tuân thủ pháp luật và bảo đảm chất lượng cam kết với người tiêu dùng."
        },
        {
          label: "c",
          text: "Việc công ty cố tình né tránh nghĩa vụ đóng bảo hiểm xã hội bắt buộc cho người lao động là biểu hiện của trách nhiệm đạo đức.",
          answer: false,
          explain: "Đây là hành vi vi phạm trực tiếp quy định pháp luật về lao động và bảo hiểm xã hội."
        },
        {
          label: "d",
          text: "Bên cạnh việc khắc phục các vi phạm và thực hiện đầy đủ nghĩa vụ pháp lí, công ty của ông S có thể tham gia các hoạt động từ thiện, nhân đạo để góp phần xây dựng uy tín và thương hiệu.",
          answer: true,
          explain: "Thực hiện đầy đủ pháp lí kết hợp tham gia hoạt động nhân văn sẽ giúp doanh nghiệp phát triển bền vững và tạo dựng lại uy tín."
        }
      ]
    },
    {
      id: 12,
      section: "s3",
      stem: "Đọc đoạn thông tin sau: \"Công ty cổ phần chế biến thủy sản M hoạt động trong lĩnh vực xuất khẩu tôm đông lạnh. Trong quá trình sản xuất, ban giám đốc công ty luôn chú trọng cải tiến quy trình để tạo ra sản phẩm chất lượng cao, trả lương và đóng bảo hiểm đầy đủ cho 400 công nhân. Tuy nhiên, để tiết kiệm chi phí vận hành trong giai đoạn đơn hàng sụt giảm, giám đốc công ty đã chỉ đạo bộ phận kỹ thuật lén xả trực tiếp nước thải chưa qua xử lí ra sông vào ban đêm, gây ô nhiễm nguồn nước và làm cá nuôi của người dân quanh vùng chết hàng loạt.\"",
      items: [
        {
          label: "a",
          text: "Công ty M đã thực hiện một số nội dung của trách nhiệm kinh tế nhưng vi phạm nghiêm trọng trách nhiệm pháp lí và trách nhiệm đạo đức đối với cộng đồng.",
          answer: true,
          explain: "Công ty chú trọng chất lượng sản phẩm và trả lương nhưng xả trộm nước thải gây ô nhiễm và thiệt hại cho người dân."
        },
        {
          label: "b",
          text: "Hành vi xả nước thải chưa qua xử lí ra môi trường của công ty M là biểu hiện thiếu trách nhiệm xã hội, cần bị lên án và xử lí nghiêm theo quy định của pháp luật.",
          answer: true,
          explain: "Xả thải chưa qua xử lí vi phạm Luật Bảo vệ môi trường và gây thiệt hại kinh tế cho người dân."
        },
        {
          label: "c",
          text: "Khi tham gia điều hành doanh nghiệp, người quản lí có quyền cắt giảm chi phí bảo vệ môi trường bằng cách xả nước thải chưa qua xử lí để duy trì lợi nhuận cho doanh nghiệp trong giai đoạn khó khăn.",
          answer: false,
          explain: "Doanh nghiệp không được phép vi phạm pháp luật bảo vệ môi trường vì mục tiêu cắt giảm chi phí hay duy trì lợi nhuận."
        },
        {
          label: "d",
          text: "Nếu là nhân viên kỹ thuật của công ty M, công dân có trách nhiệm góp ý với ban lãnh đạo chấm dứt hành vi gây ô nhiễm hoặc báo cáo với cơ quan chức năng có thẩm quyền để bảo vệ môi trường.",
          answer: true,
          explain: "Công dân có quyền và trách nhiệm phản ánh, tố giác các hành vi vi phạm pháp luật về môi trường."
        }
      ]
    },
    {
      id: 13,
      section: "s3",
      stem: "Công ty Y hoạt động trong lĩnh vực truyền thông. Trong nhiều năm qua, công ty thường xuyên thực hiện hoạt động quyên góp từ thiện giúp đỡ nhân dân các vùng gặp khó khăn, hoạn nạn. Công ty còn xây dựng nhà tình nghĩa cho những gia đình có công với đất nước, tặng sách giáo khoa cho hàng chục thư viện ở các trường phổ thông. Bên cạnh đó, công ty còn thực hiện đầy đủ các chế độ bảo đảm quyền lợi người lao động theo quy định của pháp luật, tạo mối quan hệ gắn bó giữa cán bộ, công nhân viên và công ty.",
      items: [
        {
          label: "a",
          text: "Công ty Y thường xuyên thực hiện hoạt động quyên góp từ thiện giúp đỡ nhân dân các vùng gặp khó khăn, hoạn nạn là thực hiện trách nhiệm đạo đức.",
          answer: false,
          explain: "Hoạt động quyên góp từ thiện, cứu trợ đồng bào gặp khó khăn là trách nhiệm nhân văn (tự nguyện vì cộng đồng)."
        },
        {
          label: "b",
          text: "Công ty Y đã tặng sách giáo khoa cho hàng chục thư viện ở các trường phổ thông là thực hiện trách nhiệm nhân văn.",
          answer: true,
          explain: "Tặng sách giáo khoa cho thư viện trường học là đóng góp tự nguyện vì sự phát triển giáo dục và cộng đồng (trách nhiệm nhân văn)."
        },
        {
          label: "c",
          text: "Công ty Y thực hiện đầy đủ các chế độ bảo đảm quyền lợi của người lao động theo quy định của pháp luật là thực hiện trách nhiệm nhân văn.",
          answer: false,
          explain: "Bảo đảm quyền lợi người lao động theo quy định của pháp luật là thực hiện trách nhiệm pháp lí."
        },
        {
          label: "d",
          text: "Công ty Y xây dựng nhà tình nghĩa cho những gia đình có công với đất nước là thực hiện trách nhiệm pháp lí.",
          answer: false,
          explain: "Xây dựng nhà tình nghĩa là hoạt động đền ơn đáp nghĩa mang tính tự nguyện, thuộc trách nhiệm nhân văn."
        }
      ]
    },
    {
      id: 14,
      section: "s3",
      stem: "Công ty Z hoạt động trong lĩnh vực công nghệ thông tin. Công ty thường xuyên phát triển các phần mềm có chất lượng, đáp ứng nhu cầu sử dụng của doanh nghiệp và cộng đồng. Ngoài ra, công ty còn tổ chức các khóa đào tạo miễn phí về kỹ năng công nghệ cho người lao động và sinh viên. Công ty Z cam kết thực hiện các tiêu chuẩn bảo mật thông tin để bảo đảm quyền lợi cho nhân viên.",
      items: [
        {
          label: "a",
          text: "Việc phát triển các phần mềm có chất lượng, đáp ứng nhu cầu sử dụng của doanh nghiệp và cộng đồng là biểu hiện của trách nhiệm kinh tế của công ty Z.",
          answer: true,
          explain: "Cung cấp sản phẩm, dịch vụ chất lượng đáp ứng nhu cầu thị trường là nội dung của trách nhiệm kinh tế."
        },
        {
          label: "b",
          text: "Tổ chức các khóa đào tạo miễn phí cho người lao động là hành vi vi phạm trách nhiệm nhân văn của công ty.",
          answer: false,
          explain: "Đào tạo miễn phí nâng cao kỹ năng cho người lao động và sinh viên là thực hiện tốt trách nhiệm nhân văn."
        },
        {
          label: "c",
          text: "Cam kết bảo mật thông tin không liên quan đến trách nhiệm đạo đức của công ty.",
          answer: false,
          explain: "Tôn trọng và bảo mật thông tin cá nhân của nhân viên, khách hàng gắn liền với chuẩn mực đạo đức và pháp lí."
        },
        {
          label: "d",
          text: "Công ty Z không có trách nhiệm xã hội nào đối với cộng đồng.",
          answer: false,
          explain: "Công ty Z đã thực hiện tích cực trách nhiệm với cộng đồng qua việc cung cấp phần mềm hữu ích và đào tạo miễn phí."
        }
      ]
    },
    {
      id: 15,
      section: "s3",
      stem: "Công ty K chuyên sản xuất và kinh doanh thực phẩm. Trong quá trình điều hành doanh nghiệp, anh H luôn yêu cầu kiểm soát chất lượng nguyên liệu, bảo đảm quyền lợi của người lao động và thực hiện đầy đủ nghĩa vụ thuế. Tuy nhiên, một số doanh nghiệp cùng ngành lại sử dụng nguyên liệu không rõ nguồn gốc, xả nước thải chưa qua xử lí ra môi trường nhằm giảm chi phí sản xuất.",
      items: [
        {
          label: "a",
          text: "Khi tham gia điều hành doanh nghiệp, anh H có trách nhiệm bảo đảm chất lượng sản phẩm, bảo vệ quyền lợi người tiêu dùng và người lao động.",
          answer: true,
          explain: "Đây là trách nhiệm cơ bản về kinh tế, pháp lí và đạo đức của người quản lí doanh nghiệp."
        },
        {
          label: "b",
          text: "Việc doanh nghiệp thực hiện đầy đủ nghĩa vụ thuế và bảo vệ môi trường là biểu hiện của trách nhiệm xã hội đối với cộng đồng.",
          answer: true,
          explain: "Nộp thuế đầy đủ đóng góp ngân sách và bảo vệ môi trường sống thể hiện trách nhiệm pháp lí và trách nhiệm với cộng đồng."
        },
        {
          label: "c",
          text: "Doanh nghiệp có thể sử dụng nguyên liệu không rõ nguồn gốc nếu việc đó giúp giảm chi phí và tăng lợi nhuận kinh doanh.",
          answer: false,
          explain: "Sử dụng nguyên liệu không rõ nguồn gốc trong thực phẩm vi phạm an toàn thực phẩm, gây hại sức khỏe người tiêu dùng."
        },
        {
          label: "d",
          text: "Việc xử lí chất thải là trách nhiệm riêng của cơ quan nhà nước, doanh nghiệp không cần chủ động thực hiện.",
          answer: false,
          explain: "Doanh nghiệp phát sinh chất thải phải có trách nhiệm trực tiếp xử lí đạt quy chuẩn trước khi thải ra môi trường."
        }
      ]
    },

    // 4. Quản lí thu, chi trong gia đình (Câu 16 - 20)
    {
      id: 16,
      section: "s4",
      stem: "Gia đình anh A có tổng thu nhập hằng tháng là 30.000.000 đồng. Gia đình anh đã dự kiến phân bổ nguồn thu nhập gồm: chi tiêu thiết yếu là 15.000.000 đồng, chi tiêu không thiết yếu là 5.000.000 đồng. Anh A gửi tiết kiệm 6.000.000 đồng và chi cho quỹ dự phòng là 2.000.000 đồng. Cuối tháng, gia đình anh A lại phát sinh thêm khoản chi sửa chữa đồ gia dụng là 1.500.000 đồng.",
      items: [
        {
          label: "a",
          text: "Lập kế hoạch thu, chi giúp gia đình anh A sử dụng nguồn thu nhập hợp lý và góp phần thực hiện các mục tiêu tài chính.",
          answer: true,
          explain: "Nhờ phân bổ thu nhập rõ ràng, gia đình cân đối được chi tiêu, tiết kiệm và dự phòng phát sinh."
        },
        {
          label: "b",
          text: "Tổng số tiền gia đình dự kiến phân bổ là 28.000.000 đồng, chiếm khoảng 93,3% tổng thu nhập.",
          answer: true,
          explain: "Tổng dự kiến phân bổ = 15 + 5 + 6 + 2 = 28.000.000 đồng; tỉ lệ = 28 / 30 ≈ 93,33%."
        },
        {
          label: "c",
          text: "Sau khi phát sinh khoản chi sửa chữa đồ gia dụng, gia đình vẫn còn dư 500.000 đồng nếu giữ nguyên các khoản phân bổ ban đầu.",
          answer: true,
          explain: "Số tiền còn lại = 30.000.000 − 28.000.000 − 1.500.000 = 500.000 đồng."
        },
        {
          label: "d",
          text: "Việc gia đình anh A dành một khoản tiền cho tiết kiệm và quỹ dự phòng thể hiện sự chủ động trong quản lí tài chính, góp phần ứng phó với những tình huống phát sinh.",
          answer: true,
          explain: "Lập khoản tiết kiệm và quỹ dự phòng giúp gia đình chủ động ứng phó với các chi phí bất ngờ."
        }
      ]
    },
    {
      id: 17,
      section: "s4",
      stem: "Đọc đoạn thông tin sau: \"Gia đình anh P và chị L có hai con đang học THPT, tổng thu nhập hằng tháng của hai vợ chồng là 24 triệu đồng. Thời gian gần đây, do thường xuyên mua sắm quần áo, đồ công nghệ theo các chương trình khuyến mãi trên mạng xã hội và ăn uống ngoài hàng vào cuối tuần nên cuối tháng gia đình thường xuyên rơi vào tình trạng thiếu hụt tiền bạc, không có khoản tiết kiệm dự phòng. Trước tình hình đó, hai vợ chồng đã họp gia đình cùng hai con để thống nhất lập lại kế hoạch thu, chi theo quy tắc: 50% cho chi tiêu thiết yếu, 30% cho các nhu cầu linh hoạt và 20% tiết kiệm bắt buộc.\"",
      items: [
        {
          label: "a",
          text: "Nguyên nhân chính khiến gia đình anh P rơi vào tình trạng thiếu hụt tài chính là do chi tiêu thiếu kế hoạch, chưa phân biệt rõ giữa nhu cầu thiết yếu và mong muốn nhất thời.",
          answer: true,
          explain: "Mua sắm ngẫu hứng theo khuyến mãi và ăn ngoài thường xuyên khiến chi tiêu vượt thu nhập."
        },
        {
          label: "b",
          text: "Việc anh P và chị L tổ chức họp bàn công khai với các con để thống nhất kế hoạch chi tiêu giúp nâng cao ý thức tiết kiệm và trách nhiệm của từng thành viên trong gia đình.",
          answer: true,
          explain: "Sự tham gia đồng thuận của cả cha mẹ và con cái giúp kế hoạch thu, chi dễ thực hiện hiệu quả hơn."
        },
        {
          label: "c",
          text: "Với mức thu nhập 24 triệu đồng/tháng, nếu thực hiện đúng kế hoạch mới, mỗi tháng gia đình anh P sẽ tích lũy được khoản tiết kiệm là 4,8 triệu đồng để dự phòng rủi ro.",
          answer: true,
          explain: "Khoản tiết kiệm 20% × 24.000.000 = 4.800.000 đồng/tháng."
        },
        {
          label: "d",
          text: "Là học sinh THPT chưa tạo ra thu nhập, hai người con của anh P không có trách nhiệm gì trong việc quản lí thu, chi của gia đình.",
          answer: false,
          explain: "Dù chưa tạo ra thu nhập, con cái vẫn có trách nhiệm chi tiêu tiết kiệm, hợp lí và tham gia góp ý thực hiện kế hoạch tài chính chung."
        }
      ]
    },
    {
      id: 18,
      section: "s4",
      stem: "Tổng kết kinh doanh cuối năm, anh N được thưởng 50 triệu đồng do vượt chỉ tiêu doanh thu bán hàng. Với số tiền này, anh N quyết định mua cho con gái một chiếc xe đạp để đáp ứng nhu cầu đi lại cần thiết khi đến trường; anh đưa tiền cho vợ mua một chiếc nhẫn hai chỉ vàng để làm trang sức. Số tiền còn lại, anh đưa vợ con đi du lịch nhằm thư giãn, giải tỏa căng thẳng, mệt mỏi sau một năm làm việc và học tập vất vả. Theo anh N, việc phân bổ khoản tiền thưởng hợp lí không chỉ đáp ứng nhu cầu của các thành viên mà còn góp phần nâng cao chất lượng cuộc sống gia đình.",
      items: [
        {
          label: "a",
          text: "Khoản tiền thưởng 50 triệu đồng của anh N thuộc loại thu nhập thụ động.",
          answer: false,
          explain: "Tiền thưởng do vượt chỉ tiêu doanh thu bán hàng là thu nhập chủ động từ công sức lao động."
        },
        {
          label: "b",
          text: "Tiền anh N mua xe đạp để đáp ứng nhu cầu đi lại cần thiết của con gái khi đến trường thuộc khoản chi thiết yếu.",
          answer: true,
          explain: "Mua phương tiện cần thiết phục vụ việc đi học của con thuộc nhóm nhu cầu thiết yếu."
        },
        {
          label: "c",
          text: "Chiếc nhẫn vàng vợ anh N mua để làm trang sức thuộc khoản chi không thiết yếu.",
          answer: true,
          explain: "Mua vàng làm trang sức thuộc nhóm chi tiêu linh hoạt/không thiết yếu."
        },
        {
          label: "d",
          text: "Tiền anh N đưa vợ con đi du lịch nhằm tái tạo sức lao động nên thuộc khoản chi thiết yếu.",
          answer: false,
          explain: "Chi phí du lịch giải trí thuộc nhóm chi tiêu không thiết yếu (linh hoạt/mong muốn)."
        }
      ]
    },
    {
      id: 19,
      section: "s4",
      stem: "Gia đình chị H có 6 người, sống ở thành phố. Bố chồng công tác tại một cơ quan Nhà nước có mức lương tháng là 7,5 triệu đồng, mẹ chồng đã nghỉ hưu với mức lương hưu 5,5 triệu đồng/tháng. Chồng là công nhân ở một nhà máy với mức lương tháng là 15 triệu đồng, chị có mức lương tháng là 12 triệu đồng, con trai lớn học năm nhất đại học và một con học lớp 12. Đầu năm, cả gia đình thống nhất sử dụng tổng thu nhập hằng tháng của các thành viên để dành 60% cho chi tiêu thiết yếu, 20% cho chi tiêu không thiết yếu và 20% tiết kiệm mua xe máy trị giá 56 triệu đồng. Giả sử số tiền tiết kiệm ban đầu bằng 0, thu nhập không thay đổi và không tính lãi.",
      items: [
        {
          label: "a",
          text: "Chi tiêu thiết yếu mỗi tháng của gia đình chị H là 24 triệu đồng; sau 7 tháng, gia đình tiết kiệm đủ tiền mua xe máy.",
          answer: true,
          explain: "Tổng thu nhập = 7,5 + 5,5 + 15 + 12 = 40 triệu. Chi thiết yếu = 60% × 40 = 24 triệu/tháng; tiết kiệm = 20% × 40 = 8 triệu/tháng ⇒ mua xe 56 triệu sau 56 / 8 = 7 tháng."
        },
        {
          label: "b",
          text: "Tổng chi tiêu mỗi tháng của gia đình chị H là 32 triệu đồng; sau 7 tháng, gia đình tiết kiệm đủ tiền mua xe máy.",
          answer: true,
          explain: "Tổng chi tiêu (60% thiết yếu + 20% không thiết yếu) = 80% × 40 = 32 triệu đồng/tháng; sau 7 tháng tiết kiệm đủ 56 triệu."
        },
        {
          label: "c",
          text: "Chi tiêu thiết yếu nhà chị H là 20 triệu, sau 6 tháng anh chị mua xe máy.",
          answer: false,
          explain: "Chi tiêu thiết yếu là 24 triệu đồng/tháng và cần 7 tháng mới đủ tiền mua xe máy."
        },
        {
          label: "d",
          text: "Chi tiêu thiết yếu nhà chị H là 22 triệu, sau 8 tháng anh chị mua xe máy.",
          answer: false,
          explain: "Chi tiêu thiết yếu là 24 triệu đồng/tháng và sau 7 tháng đã đủ 56 triệu đồng."
        }
      ]
    },
    {
      id: 20,
      section: "s4",
      stem: "Gia đình bạn N thống nhất lập kế hoạch thu, chi hằng tháng để bảo đảm các nhu cầu thiết yếu và tiết kiệm. Bạn N chưa có thu nhập riêng, chủ động theo dõi chi tiêu cá nhân, sử dụng tiền sinh hoạt phí hợp lí và trao đổi với bố mẹ khi có khoản chi lớn phát sinh.",
      items: [
        {
          label: "a",
          text: "Bạn N cần theo dõi chi tiêu cá nhân để điều chỉnh thói quen mua sắm, tránh chi vượt quá khả năng tài chính.",
          answer: true,
          explain: "Theo dõi chi tiêu cá nhân giúp kiểm soát thói quen mua sắm và tránh lãng phí."
        },
        {
          label: "b",
          text: "Bạn N có trách nhiệm sử dụng tiết kiệm, hợp lí các nguồn tài chính được gia đình phân bổ.",
          answer: true,
          explain: "Mọi thành viên đều có trách nhiệm sử dụng tiết kiệm, hợp lí phần tiền được phân bổ."
        },
        {
          label: "c",
          text: "Khi phát sinh khoản chi ngoài dự kiến, bạn N nên trao đổi với gia đình để cân nhắc mức độ cần thiết và khả năng đáp ứng.",
          answer: true,
          explain: "Trao đổi với gia đình giúp cân đối ngân sách chung và xác định mức độ ưu tiên của khoản chi."
        },
        {
          label: "d",
          text: "Vì chưa trực tiếp tạo ra thu nhập, bạn N không cần tham gia quản lí thu, chi và chỉ cần sử dụng tiền theo nhu cầu cá nhân.",
          answer: false,
          explain: "Dù chưa tạo ra thu nhập, bạn N vẫn cần tham gia quản lí thu, chi và không được chi tiêu tùy tiện vượt kế hoạch gia đình."
        }
      ]
    }
  ]
};
