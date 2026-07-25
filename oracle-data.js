(() => {
  'use strict';

  const categories = {
    overview: {
      label: 'Tổng quan cuộc đời', icon: '☀', route: 'birth',
      keywords: ['tong quan', 'cuoc doi', 'van menh', 'tuong lai', 'so phan', 'doi toi', 'sap toi', 'toan bo', 'cac giai doan'],
      prompts: [
        'Hãy tổng hợp tình yêu, công việc và tài chính của tôi trong 5 năm tới.',
        'Giai đoạn nào trong đời tôi có nhiều thay đổi nhất?',
        'Năm nay điều gì là trọng tâm và tôi nên chuẩn bị gì?'
      ]
    },
    love: {
      label: 'Tình yêu', icon: '♡', route: 'birth', domain: 'love',
      keywords: ['tinh yeu', 'tinh cam', 'yeu duong', 'nguoi yeu', 'duyen', 'gap nguoi', 'doc than', 'chia tay', 'quay lai', 'nguoi cu', 'lam quen'],
      prompts: [
        'Trong 5 năm tới, năm nào thuận lợi để tôi bắt đầu một mối quan hệ?',
        'Tình cảm năm nay của tôi cần chú ý điều gì?',
        'Tôi thường gặp khó khăn gì trong tình yêu?'
      ]
    },
    marriage: {
      label: 'Hôn nhân', icon: '⚭', route: 'birth', domain: 'marriage',
      keywords: ['ket hon', 'lay chong', 'lay vo', 'cuoi', 'hon nhan', 'dinh hon', 'cam ket', 'vo chong', 'gia dinh rieng'],
      prompts: [
        'Trong 10 năm tới, năm nào thuận lợi để bàn chuyện kết hôn?',
        'Tôi cần chuẩn bị gì trước khi kết hôn?',
        'Năm nào không nên vội quyết định chuyện cưới xin?'
      ]
    },
    career: {
      label: 'Sự nghiệp', icon: '♜', route: 'birth', domain: 'career',
      keywords: ['su nghiep', 'cong viec', 'nghe nghiep', 'chon nghe', 'nghe nao', 'nghe gi', 'thang tien', 'xin viec', 'di lam', 'quan ly', 'lanh dao'],
      prompts: [
        'Tôi phù hợp với nhóm nghề nào?',
        'Trong 5 năm tới, năm nào thuận lợi để phát triển sự nghiệp?',
        'Tôi hợp công ty lớn, công ty nhỏ hay làm việc độc lập?'
      ]
    },
    changeWork: {
      label: 'Chuyển việc', icon: '⇄', route: 'birth', domain: 'changeWork',
      keywords: ['chuyen viec', 'doi viec', 'nghi viec', 'doi nghe', 'doi vai tro', 'nhay viec', 'viec moi', 'phong van'],
      prompts: [
        'Năm nào thuận lợi để tôi chuyển việc?',
        'Tôi nên ở lại công việc hiện tại hay chuẩn bị chuyển việc?',
        'Tháng nào trong năm nay phù hợp để phỏng vấn và thương lượng?'
      ]
    },
    startup: {
      label: 'Khởi nghiệp', icon: '↗', route: 'birth', domain: 'startup',
      keywords: ['khoi nghiep', 'kinh doanh', 'mo cong ty', 'mo cua hang', 'mo quan', 'lam rieng', 'du an rieng', 'startup', 'buon ban'],
      prompts: [
        'Trong 5 năm tới, năm nào phù hợp để tôi khởi nghiệp?',
        'Năm nay tôi nên thử kinh doanh nhỏ hay tiếp tục chuẩn bị?',
        'Tháng nào thuận lợi để ra mắt sản phẩm hoặc dịch vụ?'
      ]
    },
    money: {
      label: 'Tài chính', icon: '◈', route: 'birth', domain: 'money',
      keywords: ['tai chinh', 'tien bac', 'thu nhap', 'tich luy', 'tai san', 'dau tu', 'vay', 'no', 'mua nha', 'mua xe', 'kinh te'],
      prompts: [
        'Trong 5 năm tới, năm nào thuận lợi để tích lũy tài chính?',
        'Năm nay tôi cần thận trọng điều gì về tiền bạc?',
        'Tháng nào phù hợp để xem xét một cam kết tài chính lớn?'
      ]
    },
    relocation: {
      label: 'Đi xa và nơi ở', icon: '⌂', route: 'birth', domain: 'relocation',
      keywords: ['chuyen nha', 'chuyen noi o', 'di xa', 'dinh cu', 'ra nuoc ngoai', 'du hoc', 'chuyen thanh pho', 'xuat ngoai', 'o dau', 'lam o dau'],
      prompts: [
        'Năm nào thuận lợi để tôi chuyển nơi ở hoặc đi xa?',
        'Tôi hợp môi trường ổn định hay thường xuyên thay đổi?',
        'Trước khi chuyển thành phố, tôi nên kiểm tra những gì?'
      ]
    },
    study: {
      label: 'Học tập', icon: '✎', route: 'birth', domain: 'study',
      keywords: ['hoc tap', 'hoc them', 'chuyen mon', 'bang cap', 'chung chi', 'thi cu', 'hoc nghe', 'nang cao ky nang', 'nghien cuu'],
      prompts: [
        'Năm nào thuận lợi để tôi học thêm hoặc thi chứng chỉ?',
        'Tôi nên ưu tiên kỹ năng nào cho công việc?',
        'Tháng nào phù hợp để bắt đầu một khóa học dài hạn?'
      ]
    },
    family: {
      label: 'Gia đình', icon: '✿', route: 'birth', domain: 'family',
      keywords: ['gia dinh', 'cha me', 'bo me', 'anh chi em', 'nguoi than', 'nha cua', 'trach nhiem gia dinh', 'mau thuan gia dinh'],
      prompts: [
        'Năm nay gia đình của tôi cần chú ý điều gì?',
        'Tôi cần cân bằng công việc và gia đình như thế nào?',
        'Giai đoạn nào phù hợp để ổn định nhà cửa?'
      ]
    },
    children: {
      label: 'Con cái và nuôi dạy', icon: '❀', route: 'birth', domain: 'family',
      keywords: ['con cai', 'sinh con', 'co con', 'nuoi con', 'day con', 'mang thai', 'thai san'],
      prompts: [
        'Phong cách nuôi dạy con nào phù hợp với tôi?',
        'Tôi cần chuẩn bị gì trước khi có kế hoạch sinh con?',
        'Làm sao để cân bằng vai trò làm cha mẹ và công việc?'
      ]
    },
    wellbeing: {
      label: 'Sức khỏe và nhịp sống', icon: '☘', route: 'birth', domain: 'wellbeing',
      keywords: ['suc khoe', 'benh', 'dau', 'thuoc', 'chua tri', 'mat ngu', 'met moi', 'stress', 'cang thang', 'nghi ngoi', 'the luc'],
      prompts: [
        'Năm nay tôi nên chú ý điều gì để giữ cân bằng cuộc sống?',
        'Giai đoạn nào tôi nên giảm tải và nghỉ ngơi nhiều hơn?',
        'Thói quen nào giúp tôi làm việc bền vững hơn?'
      ]
    },
    personality: {
      label: 'Tính cách và điểm mạnh', icon: '✦', route: 'numerology',
      keywords: ['tinh cach', 'diem manh', 'diem yeu', 'so truong', 'han che', 'ban than', 'noi tam', 'tai nang', 'nang luc'],
      prompts: [
        'Điểm mạnh nổi bật của tôi là gì?',
        'Tôi dễ mắc sai lầm nào khi chịu áp lực?',
        'Tôi nên phát triển năng lực nào trong giai đoạn hiện tại?'
      ]
    },
    compatibility: {
      label: 'Tương hợp hai người', icon: '∞', route: 'numerology',
      keywords: ['hop nhau', 'tuong hop', 'co hop', 'hai nguoi', 'nguoi sinh ngay', 'ban doi', 'hop tuoi', 'hop tinh'],
      prompts: [
        'Tôi và người sinh ngày 18/04/1996 có điểm nào hòa hợp và điểm nào dễ mâu thuẫn?',
        'Hai số Đường đời của chúng tôi hỗ trợ nhau như thế nào?',
        'Khi so sánh hai người, LinhWinx dùng những dữ liệu nào?'
      ]
    },
    numerology: {
      label: 'Thần số học', icon: '∞', route: 'numerology',
      keywords: ['than so hoc', 'so chu dao', 'duong doi', 'bieu dat', 'linh hon', 'nhan cach', 'dinh cao', 'thu thach', 'nam ca nhan', 'thang ca nhan', 'bieu do ngay sinh'],
      prompts: [
        'Số Đường đời của tôi nói lên điều gì?',
        'Năm cá nhân hiện tại của tôi là số mấy và có ý nghĩa gì?',
        'Đỉnh cao và Thử thách hiện tại của tôi là gì?'
      ]
    },
    tarot: {
      label: 'Tarot', icon: '🜁', route: 'tarot',
      keywords: ['tarot', 'la bai', 'trai bai', 'rut bai', 'rút bai', 'the fool', 'the sun', 'the moon', 'an chinh', 'an phu'],
      prompts: [
        'Lá Mặt Trời có ý nghĩa gì trong tình yêu?',
        'Tôi nên chọn trải bài nào cho câu hỏi chuyển việc?',
        'Làm sao đặt câu hỏi Tarot rõ ràng và hữu ích?'
      ]
    },
    astrology: {
      label: 'Bản đồ sao', icon: '☾', route: 'chart',
      keywords: ['ban do sao', 'cung moc', 'mat troi', 'mat trang', 'sao kim', 'sao hoa', 'sao moc', 'sao tho', 'nha 7', 'nha 10', 'goc hop', 'hanh tinh'],
      prompts: [
        'Cung Mọc có ý nghĩa gì?',
        'Nhà 7 và Nhà 10 trong bản đồ sao nói về điều gì?',
        'Vì sao giờ sinh chính xác lại quan trọng?'
      ]
    },
    face: {
      label: 'Nhân tướng học', icon: '◉', route: 'face',
      keywords: ['nhan tuong', 'tuong mat', 'khuon mat', 'guong mat', 'trai xoan', 'mat tron', 'mat vuong', 'long may', 'mui', 'cam', 'go ma'],
      prompts: [
        'Nhân tướng học trong LinhWinx hoạt động như thế nào?',
        'AI nhận diện dáng mặt dựa trên những đặc điểm nào?',
        'Tại sao tôi cần xác nhận lại kết quả quét khuôn mặt?'
      ]
    },
    app: {
      label: 'Hướng dẫn ứng dụng', icon: '⌁', route: 'home',
      keywords: ['cach dung', 'huong dan', 'chuc nang', 'muc nao', 'dang nhap', 'tai anh', 'quet mat', 'khong chay', 'loi app', 'xoa du lieu', 'luu du lieu', 'in ket qua'],
      prompts: [
        'Tôi nên dùng mục nào để xem tình yêu và hôn nhân?',
        'Làm sao để tạo hồ sơ cuộc đời đầy đủ?',
        'Dữ liệu của tôi được lưu ở đâu?'
      ]
    }
  };

  const practicalGuides = {
    love: {
      focus: 'Cơ hội gặp gỡ, cách mở lòng, chất lượng giao tiếp và khả năng duy trì mối quan hệ.',
      prepare: ['Xác định rõ điều bạn mong muốn ở một mối quan hệ.', 'Quan sát sự nhất quán giữa lời nói và hành động.', 'Không vội cam kết khi các vấn đề về ranh giới, tiền bạc hoặc tương lai chưa được nói rõ.'],
      avoid: ['Đọc suy nghĩ của người khác thay cho đối thoại.', 'Dùng một năm thuận lợi như bằng chứng rằng người cụ thể chắc chắn phù hợp.', 'Cố giữ một mối quan hệ chỉ vì sợ bắt đầu lại.']
    },
    marriage: {
      focus: 'Mức độ sẵn sàng cam kết, khả năng phối hợp và việc xây dựng đời sống chung.',
      prepare: ['Bàn rõ tài chính, nơi ở, con cái và trách nhiệm với hai bên gia đình.', 'Thống nhất cách xử lý mâu thuẫn và quyền riêng tư.', 'Đánh giá mối quan hệ qua hành vi lâu dài, không chỉ cảm xúc trong một giai đoạn.'],
      avoid: ['Cưới vì áp lực tuổi tác hoặc gia đình.', 'Bỏ qua khác biệt lớn về giá trị sống.', 'Xem kết quả của ứng dụng là bảo đảm hôn nhân sẽ tốt.']
    },
    career: {
      focus: 'Khả năng phát triển chuyên môn, được ghi nhận và nhận thêm trách nhiệm.',
      prepare: ['Chọn một năng lực có thể đo bằng kết quả.', 'Lưu bằng chứng thành tích và cập nhật hồ sơ nghề nghiệp.', 'So sánh cơ hội bằng phạm vi công việc, người quản lý, thu nhập và khả năng học hỏi.'],
      avoid: ['Chọn nghề chỉ vì danh tiếng.', 'Đổi hướng liên tục khi chưa thực hành đủ lâu.', 'Nghỉ việc khi chưa có quỹ dự phòng hoặc phương án tiếp theo.']
    },
    changeWork: {
      focus: 'Mức độ phù hợp để đổi vai trò, đổi công ty hoặc chuyển sang một hướng nghề nghiệp khác.',
      prepare: ['Xác định lý do muốn chuyển việc.', 'Kiểm tra thị trường và mức lương trước khi nghỉ.', 'Chuẩn bị quỹ dự phòng, hồ sơ và danh sách công ty mục tiêu.'],
      avoid: ['Nghỉ việc trong lúc tức giận.', 'Chỉ nhìn vào lương mà bỏ qua phạm vi công việc và người quản lý.', 'Chuyển ngành mà không thử dự án nhỏ hoặc học kỹ năng nền.']
    },
    startup: {
      focus: 'Mức độ phù hợp để thử một mô hình kinh doanh, ra mắt sản phẩm hoặc mở rộng quyền tự chủ.',
      prepare: ['Kiểm chứng nhu cầu bằng khách hàng thật.', 'Bắt đầu ở quy mô nhỏ và theo dõi dòng tiền.', 'Đặt giới hạn vốn, thời gian thử nghiệm và tiêu chí dừng.'],
      avoid: ['Vay lớn trước khi có doanh thu ổn định.', 'Mở rộng chỉ vì hứng thú hoặc lời khen.', 'Nhầm doanh thu với lợi nhuận và dòng tiền.']
    },
    money: {
      focus: 'Khả năng tạo thu nhập, tích lũy và quản lý các cam kết tài chính.',
      prepare: ['Lập quỹ dự phòng trước cam kết lớn.', 'Kiểm tra hợp đồng, lãi suất, phí và tình huống xấu.', 'Tách tiền sinh hoạt, tiền dự phòng và tiền đầu tư.'],
      avoid: ['Đầu tư theo tin đồn hoặc cảm xúc.', 'Dùng bói toán để quyết định mua bán tài sản.', 'Vay vượt khả năng trả trong kịch bản thu nhập giảm.']
    },
    relocation: {
      focus: 'Mức độ phù hợp để thay đổi nơi ở, đi xa hoặc chuyển môi trường làm việc.',
      prepare: ['So sánh thu nhập với chi phí sống.', 'Kiểm tra công việc, giấy tờ, chỗ ở và mạng lưới hỗ trợ.', 'Có phương án quay lại hoặc chuyển hướng nếu kế hoạch không phù hợp.'],
      avoid: ['Chuyển đi chỉ để trốn một vấn đề chưa giải quyết.', 'Đánh giá thấp chi phí ban đầu.', 'Quyết định khi chưa trải nghiệm môi trường thực tế.']
    },
    study: {
      focus: 'Khả năng tập trung, học sâu và biến kiến thức thành năng lực có thể sử dụng.',
      prepare: ['Chọn khóa học có đầu ra rõ.', 'Dành thời gian thực hành cố định mỗi tuần.', 'Đánh giá tiến bộ bằng sản phẩm, bài thi hoặc công việc thực tế.'],
      avoid: ['Học quá nhiều thứ cùng lúc.', 'Mua khóa học nhưng không có lịch thực hành.', 'Chọn bằng cấp không liên quan đến mục tiêu nghề nghiệp.']
    },
    family: {
      focus: 'Nhà cửa, trách nhiệm, quan hệ với người thân và khả năng duy trì sự ổn định.',
      prepare: ['Nói rõ kỳ vọng và giới hạn.', 'Phân chia trách nhiệm bằng việc cụ thể.', 'Dành thời gian trao đổi trước khi vấn đề tích tụ.'],
      avoid: ['Im lặng rồi mong người khác tự hiểu.', 'Làm thay mọi người đến mức kiệt sức.', 'Đưa ra quyết định gia đình chỉ vì áp lực bên ngoài.']
    },
    wellbeing: {
      focus: 'Khả năng duy trì giấc ngủ, nghỉ ngơi, vận động và khối lượng công việc phù hợp.',
      prepare: ['Theo dõi giấc ngủ, mức căng thẳng và thời gian nghỉ.', 'Giảm một việc không cần thiết khi dấu hiệu quá tải kéo dài.', 'Tìm hỗ trợ chuyên môn khi có triệu chứng hoặc lo lắng về sức khỏe.'],
      avoid: ['Dùng ứng dụng để chẩn đoán bệnh.', 'Bỏ qua triệu chứng kéo dài.', 'Làm việc quá sức vì một giai đoạn được đánh giá thuận lợi.']
    }
  };

  const glossary = {
    'duong doi': 'Số Đường đời được tính từ ngày sinh và được dùng để diễn giải chủ đề phát triển dài hạn trong thần số học.',
    'bieu dat': 'Số Biểu đạt được tính từ toàn bộ chữ cái trong họ tên; nội dung nói về cách sử dụng năng lực và đóng góp.',
    'linh hon': 'Số Linh hồn được tính từ nguyên âm trong họ tên; nội dung nói về mong muốn và động lực bên trong.',
    'nhan cach': 'Số Nhân cách được tính từ phụ âm trong họ tên; nội dung nói về ấn tượng bên ngoài mà người khác dễ cảm nhận.',
    'nam ca nhan': 'Năm cá nhân là chu kỳ từ 1 đến 9, được tính từ ngày, tháng sinh và năm đang xem. Nó được dùng để mô tả trọng tâm của một năm.',
    'thang ca nhan': 'Tháng cá nhân được tính từ Năm cá nhân và tháng dương lịch. Nó giúp chia nhỏ trọng tâm của một năm theo từng tháng.',
    'dinh cao': 'Đỉnh cao là bốn giai đoạn dài trong thần số học, mỗi giai đoạn có một chủ đề phát triển chính.',
    'thu thach': 'Thử thách là những vấn đề cần rèn luyện trong từng giai đoạn. Đây không phải hình phạt hoặc lời phán xét.',
    'cung moc': 'Cung Mọc là cung nằm ở chân trời phía đông tại thời điểm sinh. Muốn tính tương đối chính xác cần có giờ và nơi sinh.',
    'nha 7': 'Nhà 7 thường được dùng để diễn giải quan hệ một-một, hôn nhân và cách hợp tác.',
    'nha 10': 'Nhà 10 thường được dùng để diễn giải sự nghiệp, vị thế xã hội và trách nhiệm công khai.',
    'goc hop': 'Góc hợp là khoảng cách góc giữa các hành tinh. Trong chiêm tinh, nó được dùng để diễn giải cách các chủ đề tương tác.',
    'la nguoc': 'Lá Tarot ngược thường được đọc như sự trì hoãn, vấn đề hướng vào bên trong hoặc cách thể hiện chưa cân bằng; không mặc định là xấu.'
  };

  const numberCompatibility = {
    1: { easy: [3, 5, 8], learning: [2, 4, 6] },
    2: { easy: [2, 6, 9], learning: [1, 5, 8] },
    3: { easy: [1, 3, 5, 6, 9], learning: [4, 7, 8] },
    4: { easy: [4, 6, 8], learning: [3, 5, 9] },
    5: { easy: [1, 3, 5, 7], learning: [2, 4, 6] },
    6: { easy: [2, 3, 4, 6, 9], learning: [1, 5, 8] },
    7: { easy: [5, 7, 9], learning: [3, 4, 8] },
    8: { easy: [1, 4, 8], learning: [2, 3, 6, 7] },
    9: { easy: [2, 3, 6, 7, 9], learning: [1, 4, 8] }
  };

  const extraPrompts = {
    overview: [
      'Ba năm tới của tôi có những thay đổi đáng chú ý nào?',
      'Giai đoạn nào tôi nên mở rộng và giai đoạn nào nên chậm lại?',
      'Điểm mạnh nào giúp tôi vượt qua các giai đoạn khó khăn?',
      'Hãy cho tôi biết những chủ đề quan trọng từ nay đến 10 năm tới.'
    ],
    love: [
      'Năm nào tôi dễ gặp một mối quan hệ nghiêm túc?',
      'Tôi nên thay đổi điều gì để tình yêu ổn định hơn?',
      'Ba năm tới chuyện tình cảm của tôi có xu hướng như thế nào?',
      'Tháng nào trong năm nay thuận lợi để mở lòng và làm quen?'
    ],
    marriage: [
      'Năm nào phù hợp để tôi đính hôn hoặc tổ chức đám cưới?',
      'Trong 5 năm tới, năm nào cần thận trọng khi quyết định kết hôn?',
      'Hôn nhân của tôi cần chú ý vấn đề tài chính và gia đình như thế nào?',
      'Tôi có xu hướng gặp khó khăn gì khi sống chung với bạn đời?'
    ],
    career: [
      'Năm nào tôi có cơ hội thăng tiến rõ hơn?',
      'Tôi nên phát triển chuyên môn sâu hay chuyển sang quản lý?',
      'Môi trường công việc nào phù hợp với tính cách của tôi?',
      'Ba kỹ năng nào tôi nên ưu tiên để phát triển sự nghiệp?'
    ],
    changeWork: [
      'Tôi nên chuẩn bị gì trước khi nghỉ việc?',
      'Ba năm tới có năm nào phù hợp để đổi ngành không?',
      'Năm nay nên ở lại hay tìm cơ hội mới?',
      'Tháng nào không nên vội ký hợp đồng công việc mới?'
    ],
    startup: [
      'Tôi có phù hợp với con đường kinh doanh độc lập không?',
      'Năm nào thuận lợi để mở cửa hàng hoặc công ty?',
      'Tôi nên bắt đầu khởi nghiệp ở quy mô nào?',
      'Ba năm tới thời điểm nào phù hợp để thử sản phẩm mới?'
    ],
    money: [
      'Năm nào tôi nên ưu tiên tiết kiệm thay vì mở rộng chi tiêu?',
      'Tôi có xu hướng quản lý tiền bạc như thế nào?',
      'Ba năm tới tài chính của tôi cần chú ý điều gì?',
      'Tháng nào trong năm nay nên kiểm tra kỹ hợp đồng và khoản vay?'
    ],
    relocation: [
      'Tôi có phù hợp làm việc xa nhà không?',
      'Ba năm tới năm nào thuận lợi để chuyển thành phố?',
      'Tôi nên chọn môi trường sống ổn định hay năng động?',
      'Đi xa trong năm nay cần chuẩn bị những gì?'
    ],
    study: [
      'Năm nay tôi có nên học thêm một chuyên môn mới không?',
      'Tôi phù hợp học theo hướng nghiên cứu hay thực hành?',
      'Ba năm tới thời điểm nào tốt để thi cử hoặc lấy chứng chỉ?',
      'Tôi nên học gì để hỗ trợ kế hoạch chuyển việc?'
    ],
    family: [
      'Ba năm tới gia đình tôi có giai đoạn nào cần chú ý hơn?',
      'Tôi dễ gánh quá nhiều trách nhiệm gia đình ở điểm nào?',
      'Năm nào phù hợp để sửa nhà hoặc ổn định nơi ở?',
      'Tôi nên giao tiếp thế nào để giảm mâu thuẫn với người thân?'
    ],
    children: [
      'Tôi có điểm mạnh nào khi chăm sóc và nuôi dạy con?',
      'Tôi dễ tạo áp lực cho con ở điểm nào?',
      'Gia đình nên chuẩn bị tài chính thế nào trước khi có con?',
      'Làm sao phân chia trách nhiệm nuôi con công bằng hơn?'
    ],
    wellbeing: [
      'Năm nào tôi cần chú ý giảm tải công việc?',
      'Tôi dễ mất cân bằng vì thói quen nào?',
      'Tháng nào trong năm nay nên ưu tiên nghỉ ngơi?',
      'Làm sao xây lịch làm việc phù hợp với nhịp sống của tôi?'
    ],
    personality: [
      'Tôi thể hiện ra bên ngoài khác nội tâm như thế nào?',
      'Khi căng thẳng tôi thường phản ứng theo hướng nào?',
      'Điểm yếu nào của tôi có thể trở thành điểm mạnh?',
      'Tôi phù hợp làm việc độc lập hay phối hợp nhóm?'
    ],
    compatibility: [
      'Tôi và người sinh ngày 05/11/1994 có phù hợp để làm việc cùng nhau không?',
      'Hai người có số Đường đời khác nhau thì nên giao tiếp thế nào?',
      'Sự tương hợp trong LinhWinx có phải là kết luận chắc chắn không?',
      'Tôi cần nhập những thông tin gì để so sánh hai người?'
    ],
    numerology: [
      'Số Biểu đạt và Số Linh hồn của tôi khác nhau thế nào?',
      'Thử thách hiện tại ảnh hưởng đến công việc của tôi ra sao?',
      'Biểu đồ ngày sinh của tôi đang thiếu con số nào?',
      'Chu kỳ chín năm của tôi hiện đang ở giai đoạn nào?'
    ],
    tarot: [
      'Lá Mặt Trăng có ý nghĩa gì khi hỏi về công việc?',
      'Lá ngược có luôn mang ý nghĩa xấu không?',
      'Tôi nên dùng trải bài nào để so sánh hai lựa chọn?',
      'Một câu hỏi Tarot tốt nên có cấu trúc như thế nào?'
    ],
    astrology: [
      'Mặt Trăng trong bản đồ sao nói về điều gì?',
      'Sao Kim và Sao Hỏa ảnh hưởng đến cách yêu như thế nào?',
      'Nhà 2 và Nhà 6 thường được dùng để xem vấn đề gì?',
      'Nếu không biết giờ sinh thì phần nào vẫn có thể tham khảo?'
    ],
    face: [
      'Ảnh như thế nào giúp quét khuôn mặt rõ hơn?',
      'Tôi có thể sửa đặc điểm do công cụ nhận diện sai không?',
      'Nhân tướng học có thể xác định sức khỏe hoặc đạo đức không?',
      'Dữ liệu ảnh khuôn mặt có được tải lên máy chủ không?'
    ],
    app: [
      'Làm sao xem lại lịch sử câu hỏi đã hỏi?',
      'Tại sao kết quả trên hai thiết bị không giống nhau?',
      'Tôi nên nhập giờ sinh thế nào nếu không nhớ chính xác?',
      'Làm sao cập nhật lại hồ sơ khi nhập sai ngày sinh?'
    ]
  };

  const extraKeywords = {
    overview: ['van han', 'thoi van', 'han nam', 'bien co', 'buoc ngoat', 'thay doi lon', 'thuan loi', 'xui xeo', 'may rui'],
    love: ['bao gio co nguoi yeu', 'duyen den', 'co bo co gai', 'nguoi phu hop', 'tinh duyen'],
    marriage: ['bao gio lay chong', 'bao gio lay vo', 'nam cuoi', 'thoi diem cuoi', 'lap gia dinh'],
    career: ['cong danh', 'phat trien nghe nghiep', 'vi tri', 'tang luong', 'de bat', 'phu hop nghe'],
    changeWork: ['co nen nghi', 'o lai hay di', 'chuyen cong ty', 'nhan viec moi', 'ky hop dong'],
    startup: ['tu kinh doanh', 'lam chu', 'mo shop', 'mo doanh nghiep', 'ban hang'],
    money: ['giau', 'phat tai', 'tiet kiem', 'chi tieu', 'hop dong tai chinh', 'dong tien'],
    relocation: ['di nuoc ngoai', 'lam xa nha', 'doi cho o', 'noi sinh song', 'moi truong song'],
    study: ['di hoc', 'hoc dai hoc', 'hoc cao hoc', 'ngoai ngu', 'ky nang moi'],
    family: ['vo chong con cai', 'on dinh gia dinh', 'sua nha', 'mua nha o'],
    children: ['lam cha', 'lam me', 'ke hoach co em be', 'cham con', 'giao duc con'],
    wellbeing: ['can bang', 'qua tai', 'kiet suc', 'ngu nghi', 'lo au', 'giam tai', 'nghi ngoi'],
    personality: ['toi la nguoi the nao', 'khi chat', 'uu diem', 'nhuoc diem', 'phong cach'],
    compatibility: ['xem hai nguoi', 'so sanh hai nguoi', 'hop lam an', 'hop ket hon'],
    numerology: ['con so cua toi', 'chi so cua toi', 'chu ky 9 nam', 'bieu do so'],
    tarot: ['y nghia bai', 'bai ngua', 'bai xuoi', 'celtic', 'thap tu'],
    astrology: ['tu vi phuong tay', 'nha sao', 'thien dinh', 'diem moc', 'cung hoang dao'],
    face: ['quet guong mat', 'dac diem mat', 'dang mat', 'phan tich anh'],
    app: ['khong vao duoc', 'quen mat khau', 'cap nhat ho so', 'lich su cau hoi', 'du lieu ca nhan']
  };

  for (const [key, keywords] of Object.entries(extraKeywords)) {
    if (!categories[key]) continue;
    categories[key].keywords = [...new Set([...(categories[key].keywords || []), ...keywords])];
  }

  for (const [key, prompts] of Object.entries(extraPrompts)) {
    if (!categories[key]) continue;
    categories[key].prompts = [...new Set([...(categories[key].prompts || []), ...prompts])];
  }

  window.LW_ORACLE_DATA = Object.freeze({ categories, practicalGuides, glossary, numberCompatibility });
})();
