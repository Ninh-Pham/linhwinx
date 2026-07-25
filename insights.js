(() => {
  'use strict';

  const numberDeep = {
    1: {
      mission: 'Học cách tự chủ, khai mở hướng đi và chịu trách nhiệm cho lựa chọn của mình.',
      gifts: ['khởi xướng', 'quyết đoán', 'tư duy độc lập', 'lãnh đạo bằng hành động'],
      love: 'Cần một mối quan hệ tôn trọng khoảng riêng và không biến tình yêu thành cuộc đấu quyền lực. Khi trưởng thành, bạn yêu rõ ràng, bảo vệ người mình chọn và tạo động lực cho đối phương.',
      marriage: 'Hôn nhân bền khi hai người thống nhất quyền quyết định, tiền bạc và thời gian riêng. Bài học lớn là biết hỏi ý kiến mà không cảm thấy mình mất quyền chủ động.',
      family: 'Trong gia đình bạn thường là người mở đường hoặc gánh quyết định. Cần tránh làm thay tất cả rồi âm thầm thất vọng vì người khác không theo kịp.',
      children: 'Phong cách nuôi dạy thiên về khuyến khích tự lập. Hợp với việc giao trách nhiệm theo tuổi, nhưng cần thêm sự lắng nghe và công nhận cảm xúc.',
      money: 'Có xu hướng kiếm tiền tốt khi tự chủ, bán ý tưởng hoặc nắm quyền quyết định. Rủi ro đến từ quyết định quá nhanh, tự tin quá mức hoặc đầu tư vì muốn chứng minh bản thân.',
      shadow: 'Cô lập, nóng vội, khó nhận góp ý hoặc đồng nhất giá trị bản thân với việc phải chiến thắng.',
      turning: 'Những bước ngoặt thường xuất hiện khi bạn buộc phải chọn giữa an toàn cũ và con đường tự mình chịu trách nhiệm.'
    },
    2: {
      mission: 'Học nghệ thuật hợp tác, kiên nhẫn, ngoại giao và cảm nhận những điều chưa được nói thành lời.',
      gifts: ['lắng nghe', 'hòa giải', 'tinh tế', 'kết nối con người'],
      love: 'Tình cảm là khu vực rất quan trọng. Bạn cần sự an toàn, nhịp giao tiếp dịu và cảm giác được cùng nhau xây dựng. Dễ bị ảnh hưởng bởi im lặng hoặc thái độ mơ hồ.',
      marriage: 'Hôn nhân bền khi ranh giới rõ, không đoán ý thay cho đối thoại. Bạn hợp với người ổn định, biết trấn an nhưng vẫn khuyến khích bạn tự quyết.',
      family: 'Thường là người giữ hòa khí. Bài học là không nhận trách nhiệm cho mọi cảm xúc trong nhà và không hy sinh nhu cầu cá nhân để tránh xung đột.',
      children: 'Nuôi dạy bằng sự dịu dàng, quan sát và đồng hành. Nên tránh bảo bọc quá mức hoặc can thiệp vì lo lắng.',
      money: 'Tài chính phát triển qua hợp tác, dịch vụ, quan hệ khách hàng và công việc cần độ tinh tế. Cần có nguyên tắc để không chi tiêu vì cảm xúc hoặc vì muốn làm hài lòng người khác.',
      shadow: 'Do dự, phụ thuộc sự công nhận, giữ bực trong lòng hoặc quá nhạy với phản ứng của người khác.',
      turning: 'Bước ngoặt thường đến qua một mối quan hệ, một liên minh hoặc thời điểm bạn phải nói ra điều mình thực sự cần.'
    },
    3: {
      mission: 'Biến cảm xúc, ý tưởng và trải nghiệm thành ngôn ngữ, sáng tạo và niềm vui có thể chia sẻ.',
      gifts: ['giao tiếp', 'sáng tạo', 'hài hước', 'truyền cảm hứng'],
      love: 'Bạn cần sự vui vẻ, giao tiếp và cảm giác được nhìn thấy. Dễ rung động với người có trí tưởng tượng, biết trò chuyện và không làm mối quan hệ trở nên quá nặng nề.',
      marriage: 'Hôn nhân cần không gian cho sáng tạo và bạn bè, đồng thời phải có lịch trao đổi nghiêm túc về trách nhiệm. Đừng dùng hài hước để né chủ đề khó.',
      family: 'Mang không khí vui vẻ và sự kết nối vào gia đình. Cần chú ý hoàn tất lời hứa, không chỉ tạo không khí tốt.',
      children: 'Khuyến khích biểu đạt, nghệ thuật và sự tự tin. Nên bổ sung nề nếp để trẻ không thiếu cấu trúc.',
      money: 'Có duyên với thu nhập từ truyền thông, bán hàng, nội dung, nghệ thuật hoặc thương hiệu. Rủi ro là chi tiêu theo hứng và phân tán quá nhiều dự án.',
      shadow: 'Dễ chán, né chiều sâu, nói nhiều hơn làm hoặc để cảm xúc quyết định nhịp công việc.',
      turning: 'Những giai đoạn đáng nhớ thường gắn với việc công khai tiếng nói, ra mắt sản phẩm hoặc thay đổi môi trường sáng tạo.'
    },
    4: {
      mission: 'Xây nền tảng bền vững bằng kỷ luật, kỹ năng, hệ thống và sự đáng tin cậy.',
      gifts: ['tổ chức', 'kiên trì', 'thực tế', 'quản trị quy trình'],
      love: 'Bạn thể hiện tình yêu qua trách nhiệm và hành động cụ thể. Cần người tôn trọng cam kết, nhưng cũng cần học cách nói cảm xúc thay vì chỉ làm việc cho gia đình.',
      marriage: 'Hôn nhân bền nhờ kế hoạch tiền bạc, phân công rõ và thói quen ổn định. Rủi ro là biến quan hệ thành danh sách nghĩa vụ hoặc quá cứng với thay đổi.',
      family: 'Thường là trụ cột, người sửa sai và giữ nề nếp. Cần tránh kiểm soát quá sâu vì sợ mọi thứ lệch kế hoạch.',
      children: 'Tốt trong việc dạy kỷ luật và kỹ năng sống. Nên để trẻ thử nghiệm, sai và giải thích lý do thay vì chỉ đặt luật.',
      money: 'Phù hợp tích lũy dài hạn, tài sản hữu hình, vận hành và nghề có quy trình. Rủi ro là quá thận trọng, bỏ lỡ cơ hội hoặc làm việc quá sức.',
      shadow: 'Cứng nhắc, bi quan khi kế hoạch đổi, ôm việc và đánh giá bản thân bằng năng suất.',
      turning: 'Bước ngoặt xuất hiện khi nền tảng cũ không còn đủ sức chứa mục tiêu mới và bạn phải tái cấu trúc.'
    },
    5: {
      mission: 'Học tự do có trách nhiệm, thích nghi, trải nghiệm và biến thay đổi thành hiểu biết.',
      gifts: ['linh hoạt', 'thuyết phục', 'nhạy cơ hội', 'học nhanh qua trải nghiệm'],
      love: 'Cần sự mới mẻ, giao tiếp mở và một người không dùng kiểm soát để tạo an toàn. Cam kết tốt nhất khi bạn tự nguyện lựa chọn chứ không cảm thấy bị giữ lại.',
      marriage: 'Hôn nhân cần thỏa thuận về tự do, bạn bè, du lịch và ranh giới. Rủi ro là bỏ cuộc khi hết hứng hoặc tìm kích thích thay vì xử lý vấn đề.',
      family: 'Mang thay đổi và trải nghiệm mới cho gia đình. Cần xây một vài nghi thức ổn định để người thân cảm thấy an tâm.',
      children: 'Khuyến khích khám phá, giao tiếp và tự tin. Nên bảo đảm an toàn, lịch sinh hoạt và hậu quả nhất quán.',
      money: 'Có thể kiếm tiền tốt từ bán hàng, thị trường, du lịch, truyền thông hoặc môi trường biến động. Cần quỹ dự phòng vì thu nhập và quyết định dễ dao động.',
      shadow: 'Bốc đồng, quá tải kích thích, khó hoàn tất hoặc nhầm tự do với việc không chịu hậu quả.',
      turning: 'Các mốc lớn thường đi cùng chuyển chỗ ở, đổi nghề, đi xa, mở rộng mạng lưới hoặc một quyết định phá khuôn.'
    },
    6: {
      mission: 'Xây dựng tình yêu có trách nhiệm, vẻ đẹp, sự chăm sóc và cộng đồng bền vững.',
      gifts: ['chăm sóc', 'thẩm mỹ', 'trách nhiệm', 'xây cảm giác thuộc về'],
      love: 'Bạn yêu sâu và dễ coi tình cảm là trách nhiệm. Cần phân biệt hỗ trợ với cứu hộ, đồng thời cho đối phương cơ hội tự chịu trách nhiệm.',
      marriage: 'Hôn nhân, gia đình và tổ ấm thường là chủ đề lớn. Quan hệ bền khi tiêu chuẩn được nói rõ, không dùng hy sinh để tạo món nợ cảm xúc.',
      family: 'Có xu hướng làm người gắn kết hoặc trụ cột tinh thần. Cần tránh ôm vai trò hoàn hảo và phán xét khi người khác làm khác cách mình.',
      children: 'Phong cách nuôi dạy tận tâm, chú ý giáo dục và môi trường sống. Nên để trẻ tự định nghĩa con đường thay vì sống theo kỳ vọng của gia đình.',
      money: 'Thuận với dịch vụ, giáo dục, thẩm mỹ, nhà ở, chăm sóc và công việc tạo chất lượng sống. Rủi ro là chi quá nhiều cho gia đình hoặc gánh nghĩa vụ tài chính của người khác.',
      shadow: 'Cầu toàn, kiểm soát bằng sự chăm sóc, lo xa và quên nhu cầu riêng.',
      turning: 'Bước ngoặt thường đến qua quyết định về gia đình, nhà cửa, cam kết hoặc trách nhiệm cộng đồng.'
    },
    7: {
      mission: 'Tìm chiều sâu, sự thật và trí tuệ nội tâm qua quan sát, nghiên cứu và trải nghiệm riêng.',
      gifts: ['phân tích', 'trực giác', 'nghiên cứu', 'độc lập tư duy'],
      love: 'Bạn cần kết nối trí tuệ và không gian riêng. Khi chưa tin tưởng, bạn có thể kín đáo hoặc phân tích cảm xúc thay vì sống trong nó.',
      marriage: 'Hôn nhân bền khi đối phương tôn trọng sự yên tĩnh và hai người có những cuộc trò chuyện sâu. Cần nói rõ nhu cầu khoảng riêng để không bị hiểu là lạnh nhạt.',
      family: 'Thường quan sát nhiều hơn thể hiện. Cần tạo thói quen chia sẻ để người thân không phải đoán.',
      children: 'Khuyến khích học hỏi, tư duy phản biện và tự khám phá. Nên thể hiện tình cảm bằng lời và thời gian, không chỉ bằng hướng dẫn.',
      money: 'Phù hợp chuyên môn sâu, nghiên cứu, công nghệ, tư vấn hoặc lĩnh vực cần bảo mật. Rủi ro là trì hoãn vì muốn chắc chắn tuyệt đối hoặc xem nhẹ kỹ năng thương mại.',
      shadow: 'Thu mình, nghi ngờ, cầu toàn trí tuệ hoặc dùng lý trí để tránh tổn thương.',
      turning: 'Các mốc lớn thường đến sau một giai đoạn tách khỏi ồn ào, học chuyên sâu hoặc thay đổi niềm tin nền tảng.'
    },
    8: {
      mission: 'Học cách sử dụng quyền lực, tiền bạc và năng lực tổ chức một cách công bằng và có trách nhiệm.',
      gifts: ['chiến lược', 'quản trị nguồn lực', 'tham vọng', 'khả năng tạo kết quả'],
      love: 'Bạn cần sự tôn trọng, trung thành và một người có năng lực tự đứng vững. Dễ mang logic công việc vào tình cảm hoặc cố kiểm soát để tránh bất an.',
      marriage: 'Hôn nhân cần minh bạch về tiền, quyền quyết định và mục tiêu dài hạn. Quan hệ bền khi thành công của một người không làm người kia bị thu nhỏ.',
      family: 'Thường có vai trò bảo vệ hoặc gánh tài chính. Cần tránh dùng tiền như ngôn ngữ duy nhất của tình yêu.',
      children: 'Dạy tốt về mục tiêu, trách nhiệm và giá trị lao động. Nên cân bằng kỳ vọng thành tích với sự an toàn cảm xúc.',
      money: 'Có tiềm năng mạnh trong kinh doanh, tài chính, đầu tư, quản trị hoặc tài sản. Rủi ro là đòn bẩy quá mức, theo đuổi vị thế hoặc bỏ qua yếu tố con người.',
      shadow: 'Ám ảnh thành tích, kiểm soát, làm việc quá sức hoặc đánh giá con người bằng kết quả.',
      turning: 'Bước ngoặt thường đi cùng quyền hạn lớn hơn, biến động tài chính, thay đổi vị thế hoặc bài kiểm tra đạo đức trong sử dụng quyền lực.'
    },
    9: {
      mission: 'Hoàn tất, phục hồi và đóng góp cho điều lớn hơn bản thân bằng lòng trắc ẩn có ranh giới.',
      gifts: ['nhân văn', 'tầm nhìn rộng', 'nghệ thuật', 'khả năng kết thúc và chuyển hóa'],
      love: 'Bạn yêu sâu, dễ lý tưởng hóa và có xu hướng nhìn thấy tiềm năng của người khác. Cần yêu con người thật thay vì phiên bản mình muốn cứu.',
      marriage: 'Hôn nhân bền khi cả hai có lý tưởng chung nhưng vẫn giữ ranh giới. Cần tránh kéo dài quan hệ đã hết vì thương, tội lỗi hoặc ký ức.',
      family: 'Có thể là người hòa giải hoặc người gánh những câu chuyện cũ của gia đình. Bài học là chấm dứt khuôn mẫu cũ thay vì tiếp tục lặp lại.',
      children: 'Khuyến khích lòng trắc ẩn, nghệ thuật và ý thức cộng đồng. Nên dạy cả ranh giới, trách nhiệm cá nhân và khả năng nói không.',
      money: 'Thuận với nghệ thuật, giáo dục, cộng đồng, quốc tế và công việc có ý nghĩa. Rủi ro là thiếu ranh giới tài chính hoặc cho đi quá mức.',
      shadow: 'Cứu hộ, tiếc quá khứ, kiệt sức vì lý tưởng hoặc khó hoàn tất một chương đã hết.',
      turning: 'Các mốc đáng nhớ thường là kết thúc lớn, chuyển hướng vì ý nghĩa sống hoặc bước ra khỏi một vai trò đã hoàn thành.'
    },
    11: {
      mission: 'Biến độ nhạy cảm và trực giác thành sự dẫn dắt, sáng tạo hoặc truyền cảm hứng có nền tảng.',
      gifts: ['trực giác', 'truyền cảm hứng', 'nhìn xu hướng', 'kết nối ý nghĩa'],
      love: 'Cần một mối quan hệ sâu, trung thực và có khả năng chứa cảm xúc mạnh. Dễ lý tưởng hóa hoặc bị quá tải bởi tín hiệu nhỏ.',
      marriage: 'Hôn nhân cần nhịp sống ổn định, giao tiếp rõ và không biến trực giác thành kết luận khi chưa kiểm chứng.',
      family: 'Thường nhạy với bầu không khí gia đình. Cần học cách phân biệt cảm xúc của mình và cảm xúc mình đang hấp thụ.',
      children: 'Khuyến khích sự khác biệt, trí tưởng tượng và lòng tin. Cần tạo cấu trúc đều đặn để độ nhạy không biến thành lo âu.',
      money: 'Thu nhập tốt khi tầm nhìn được chuyển thành sản phẩm, phương pháp hoặc dịch vụ cụ thể. Rủi ro là bay quá xa khỏi thực tế hoặc dao động niềm tin.',
      shadow: 'Căng thẳng thần kinh, lý tưởng hóa, tự nghi ngờ hoặc sống trong cảm hứng mà thiếu hệ thống.',
      turning: 'Bước ngoặt thường đến qua một nhận thức mạnh, người dẫn đường, khủng hoảng ý nghĩa hoặc cơ hội truyền cảm hứng cho nhiều người.'
    },
    22: {
      mission: 'Xây một tầm nhìn lớn thành cấu trúc có ích, bền vững và ảnh hưởng đến nhiều người.',
      gifts: ['kiến tạo quy mô', 'chiến lược dài hạn', 'tổ chức hệ thống', 'kết hợp lý tưởng và thực tế'],
      love: 'Cần người hiểu trách nhiệm lớn của bạn nhưng không để mối quan hệ chỉ xoay quanh công việc. Tình yêu cần lịch hiện diện thật, không chỉ kế hoạch tương lai.',
      marriage: 'Hôn nhân bền khi mục tiêu lớn được chia nhỏ và vai trò gia đình không bị hi sinh hoàn toàn cho sứ mệnh.',
      family: 'Có xu hướng xây nền tảng vật chất và di sản. Cần để người thân được tham gia thay vì chỉ nhận kết quả cuối cùng.',
      children: 'Dạy tốt về tầm nhìn, trách nhiệm và năng lực biến ý tưởng thành thực tế. Nên tránh đặt tiêu chuẩn người lớn lên trẻ quá sớm.',
      money: 'Có tiềm năng với dự án lớn, cơ sở hạ tầng, doanh nghiệp, đầu tư dài hạn hoặc tổ chức. Rủi ro là gánh quá lớn, đòn bẩy cao và bỏ qua tín hiệu kiệt sức.',
      shadow: 'Áp lực hoàn hảo, cứng nhắc, kiểm soát hoặc sợ tầm nhìn lớn đến mức trì hoãn.',
      turning: 'Mốc quan trọng thường là lúc một dự án nhỏ trở thành trách nhiệm quy mô lớn hoặc khi bạn phải chọn giữa quyền lực và giá trị.'
    },
    33: {
      mission: 'Dẫn dắt bằng lòng trắc ẩn, giáo dục, hỗ trợ tinh thần theo hướng biểu tượng và trách nhiệm với cộng đồng.',
      gifts: ['giảng dạy', 'nâng đỡ', 'sáng tạo vì cộng đồng', 'tầm ảnh hưởng cảm xúc'],
      love: 'Yêu sâu, rộng và dễ gánh quá nhiều. Cần một người biết tự chịu trách nhiệm để tình yêu không biến thành vai trò cứu hộ.',
      marriage: 'Hôn nhân bền khi cả hai tôn trọng sứ mệnh nhưng bảo vệ đời sống riêng. Cần nói rõ giới hạn của việc chăm sóc người khác.',
      family: 'Thường là trung tâm cảm xúc hoặc người giúp gia đình thay đổi những khuôn mẫu cũ. Bài học là không phải ai cũng cần được sửa chữa.',
      children: 'Nuôi dạy giàu tình thương và giá trị. Nên tránh kỳ vọng con phải đại diện cho lý tưởng của cha mẹ.',
      money: 'Thuận với giáo dục, chăm sóc, nghệ thuật, cộng đồng và thương hiệu mang giá trị. Rủi ro là cho đi miễn phí quá nhiều hoặc xem tiền là điều không tinh thần.',
      shadow: 'Kiệt sức vì trách nhiệm, tự hy sinh, kỳ vọng đạo đức quá cao hoặc cảm thấy tội lỗi khi ưu tiên bản thân.',
      turning: 'Bước ngoặt thường đến khi bạn học cách phục vụ mà không đánh mất mình, hoặc khi tiếng nói cá nhân trở thành ảnh hưởng cộng đồng.'
    }
  };

  const careerCatalog = [
    { id: 'leadership', title: 'Lãnh đạo, kinh doanh & khởi nghiệp', roles: ['quản lý', 'chủ doanh nghiệp', 'product lead', 'phát triển kinh doanh', 'quản trị dự án'], numbers: [1, 8, 22], elements: ['Lửa', 'Đất'], houses: [1, 10], description: 'Phù hợp khi bạn được quyền ra quyết định, chịu trách nhiệm kết quả và xây đội ngũ.', caution: 'Cần học ủy quyền, lắng nghe và quản trị rủi ro thay vì chỉ dựa vào ý chí.' },
    { id: 'analysis', title: 'Công nghệ, dữ liệu & phân tích', roles: ['phân tích dữ liệu', 'lập trình', 'an ninh thông tin', 'nghiên cứu hệ thống', 'kiểm toán công nghệ'], numbers: [4, 7, 11, 22], elements: ['Khí', 'Đất'], houses: [3, 6, 8, 11], description: 'Hợp với tư duy logic, khả năng tìm mẫu và giải quyết vấn đề khó trong thời gian dài.', caution: 'Cần phát triển giao tiếp, hiểu người dùng và tránh cầu toàn làm chậm tiến độ.' },
    { id: 'finance', title: 'Tài chính, đầu tư & vận hành', roles: ['tài chính doanh nghiệp', 'ngân hàng', 'kế toán', 'đầu tư', 'chuỗi cung ứng', 'vận hành'], numbers: [4, 8, 22], elements: ['Đất'], houses: [2, 6, 8, 10], description: 'Phù hợp với quản trị nguồn lực, số liệu, quy trình và quyết định có trách nhiệm.', caution: 'Không nên để mục tiêu tài chính lấn át đạo đức, sức khỏe hoặc quan hệ.' },
    { id: 'communication', title: 'Truyền thông, tiếp thị & bán hàng', roles: ['tiếp thị', 'sales', 'quan hệ công chúng', 'sáng tạo nội dung', 'MC', 'thương hiệu'], numbers: [3, 5, 6], elements: ['Khí', 'Lửa'], houses: [3, 5, 7, 11], description: 'Hợp với khả năng kể chuyện, thuyết phục, đọc bối cảnh và tạo kết nối nhanh.', caution: 'Cần kỷ luật đo lường, tránh hứa quá mức hoặc chạy theo phản hồi tức thời.' },
    { id: 'creative', title: 'Thiết kế, nghệ thuật & sản phẩm sáng tạo', roles: ['thiết kế', 'nhiếp ảnh', 'âm nhạc', 'phim ảnh', 'thời trang', 'UX/UI'], numbers: [3, 6, 9, 11, 33], elements: ['Nước', 'Lửa'], houses: [5, 12], description: 'Phù hợp khi cảm xúc và ý tưởng được chuyển thành trải nghiệm, hình ảnh hoặc sản phẩm.', caution: 'Cần quy trình, định giá và khả năng hoàn tất để tài năng trở thành nghề bền vững.' },
    { id: 'education', title: 'Giáo dục, nghiên cứu & tư vấn', roles: ['giảng dạy', 'nghiên cứu', 'đào tạo', 'tư vấn chiến lược', 'xuất bản', 'phân tích chính sách'], numbers: [2, 7, 9, 11, 33], elements: ['Khí', 'Nước'], houses: [3, 9, 10], description: 'Hợp với việc làm rõ kiến thức, dẫn dắt tư duy và giúp người khác phát triển.', caution: 'Cần biến kiến thức thành phương pháp dễ hiểu và tránh sống quá lâu trong lý thuyết.' },
    { id: 'care', title: 'Chăm sóc, tâm lý & dịch vụ con người', roles: ['tâm lý học', 'công tác xã hội', 'nhân sự', 'chăm sóc khách hàng', 'điều dưỡng', 'dịch vụ cộng đồng'], numbers: [2, 6, 9, 11, 33], elements: ['Nước'], houses: [4, 6, 7, 12], description: 'Phù hợp với sự thấu cảm, khả năng tạo an toàn và hỗ trợ thay đổi.', caution: 'Cần ranh giới nghề nghiệp và không nhận trách nhiệm thay cho người được hỗ trợ.' },
    { id: 'law', title: 'Luật, quản trị & chính sách', roles: ['luật', 'tuân thủ', 'quản trị rủi ro', 'hành chính công', 'ngoại giao', 'chính sách'], numbers: [2, 4, 8, 9], elements: ['Khí', 'Đất'], houses: [7, 9, 10], description: 'Hợp với tiêu chuẩn, lập luận, công bằng và quản lý lợi ích nhiều bên.', caution: 'Cần giữ tính người trong hệ thống và tránh cứng nhắc vì thủ tục.' },
    { id: 'engineering', title: 'Kỹ thuật, xây dựng & sản xuất', roles: ['kỹ sư', 'xây dựng', 'sản xuất', 'chất lượng', 'nghiên cứu và phát triển (R&D)', 'quản lý nhà máy'], numbers: [1, 4, 8, 22], elements: ['Đất', 'Lửa'], houses: [2, 6, 10], description: 'Phù hợp với khả năng biến bản vẽ thành vật thể, chuẩn hóa và tối ưu nguồn lực.', caution: 'Cần cập nhật công nghệ và không đánh giá thấp yếu tố con người.' },
    { id: 'international', title: 'Quốc tế, du lịch & thị trường mới', roles: ['xuất nhập khẩu', 'du lịch', 'ngôn ngữ', 'phát triển thị trường', 'quan hệ quốc tế', 'hậu cần và chuỗi cung ứng'], numbers: [3, 5, 9], elements: ['Lửa', 'Khí'], houses: [3, 9, 11], description: 'Hợp với môi trường đa văn hóa, di chuyển, thương lượng và thay đổi nhanh.', caution: 'Cần nền tảng pháp lý, tài chính và khả năng duy trì quan hệ dài hạn.' },
    { id: 'community', title: 'Cộng đồng, xã hội & phát triển bền vững', roles: ['tổ chức phi chính phủ', 'môi trường, xã hội và quản trị (ESG)', 'phát triển cộng đồng', 'môi trường', 'gây quỹ', 'tổ chức sự kiện xã hội'], numbers: [6, 9, 11, 22, 33], elements: ['Nước', 'Đất'], houses: [6, 9, 11], description: 'Phù hợp khi công việc gắn với giá trị, tác động xã hội và kết nối nhiều nhóm.', caution: 'Cần mô hình tài chính bền vững và tránh kiệt sức vì lý tưởng.' },
    { id: 'independent', title: 'Chuyên gia độc lập & nghề tự do', roles: ['chuyên gia tư vấn', 'người làm nghề tự do', 'người hướng dẫn', 'chuyên gia kỹ thuật', 'người sáng tạo', 'dịch vụ chuyên môn'], numbers: [1, 3, 5, 7, 11], elements: ['Lửa', 'Khí'], houses: [1, 3, 5, 9], description: 'Hợp khi bạn có chuyên môn riêng, thương hiệu cá nhân và quyền tự quản thời gian.', caution: 'Cần hệ thống bán hàng, hợp đồng, dự phòng tài chính và lịch làm việc ổn định.' }
  ];

  const periodNames = {
    1: 'Tự lập và khai mở', 2: 'Hợp tác và cảm xúc', 3: 'Biểu đạt và sáng tạo', 4: 'Xây nền và kỷ luật', 5: 'Thay đổi và trải nghiệm', 6: 'Gia đình và trách nhiệm', 7: 'Nội tâm và chuyên môn', 8: 'Quyền lực và thành tựu', 9: 'Hoàn tất và đóng góp', 11: 'Trực giác và truyền cảm hứng', 22: 'Kiến tạo quy mô', 33: 'Phụng sự và giáo dục'
  };

  const personalYearActions = {
    1: { joy: 'cơ hội khởi đầu, đổi vai trò hoặc mở dự án', avoid: 'vội cam kết khi chưa có nền', love: 'định nghĩa lại nhu cầu và cách chủ động', career: 'ứng tuyển, khởi nghiệp, nhận trách nhiệm mới', family: 'đặt ranh giới và khởi tạo nếp mới' },
    2: { joy: 'quan hệ hỗ trợ, hợp tác và tiến triển âm thầm', avoid: 'ép tốc độ hoặc để im lặng kéo dài', love: 'xây niềm tin, lắng nghe, chữa hiểu lầm', career: 'đàm phán, phối hợp, nuôi dự án', family: 'hòa giải và dành thời gian cho người thân' },
    3: { joy: 'giao tiếp, sáng tạo, gặp gỡ và sự công nhận', avoid: 'phân tán, tiêu tiền theo hứng', love: 'hẹn hò, chia sẻ, làm mới cảm xúc', career: 'trình bày, tiếp thị, ra mắt nội dung', family: 'tạo kỷ niệm và không khí vui' },
    4: { joy: 'xây nền, ổn định, hoàn thiện kỹ năng và tài sản', avoid: 'làm quá sức hoặc chống thay đổi', love: 'chứng minh bằng hành động và kế hoạch', career: 'chuẩn hóa, học chứng chỉ, xây quy trình', family: 'sửa sang nhà cửa, phân công trách nhiệm' },
    5: { joy: 'đổi mới, di chuyển, cơ hội bất ngờ và mở rộng mạng lưới', avoid: 'bốc đồng, rủi ro thiếu kiểm chứng', love: 'làm mới quan hệ nhưng giữ cam kết rõ', career: 'thử thị trường, chuyển việc, mở kênh mới', family: 'đổi không gian hoặc lịch sống có kế hoạch' },
    6: { joy: 'cam kết, gia đình, tình yêu và cảm giác thuộc về', avoid: 'gánh quá nhiều hoặc kiểm soát vì lo', love: 'xác lập quan hệ, cải thiện quan hệ, bàn chuyện lâu dài', career: 'lãnh đạo bằng trách nhiệm, dịch vụ và chất lượng', family: 'nhà cửa, chăm sóc, giáo dục con cái' },
    7: { joy: 'hiểu sâu, học chuyên môn, nghỉ và điều chỉnh hướng', avoid: 'cô lập, nghi ngờ quá mức, quyết định vì lo', love: 'cần chiều sâu và khoảng riêng lành mạnh', career: 'nghiên cứu, chiến lược, rà soát', family: 'lắng nghe và xử lý những khuôn mẫu cũ' },
    8: { joy: 'thành tựu, tiền bạc, quyền hạn và kết quả hữu hình', avoid: 'đòn bẩy cao, tranh quyền hoặc đánh đổi sức khỏe', love: 'minh bạch tiền và quyền quyết định', career: 'thăng tiến, thương lượng, mở quy mô', family: 'xây tài sản và an toàn dài hạn' },
    9: { joy: 'hoàn tất, giải phóng, tha thứ và chuyển sang chương mới', avoid: 'níu kéo, cứu hộ hoặc quyết định khi quá cảm xúc', love: 'khép lại khuôn mẫu cũ, tha thứ hoặc quyết định dứt khoát', career: 'đóng dự án, chuyển hướng theo ý nghĩa', family: 'giải quyết câu chuyện cũ và buông nghĩa vụ không còn phù hợp' }
  };

  const transitThemes = {
    Venus: { opportunity: 'tình yêu, kết nối, thẩm mỹ, hòa giải và dòng tiền mềm', caution: 'chi tiêu cảm xúc, lý tưởng hóa hoặc chiều lòng quá mức' },
    Mars: { opportunity: 'động lực, cạnh tranh, hành động và sức bật', caution: 'nóng vội, xung đột, làm quá sức hoặc quyết định trong tức giận' },
    Jupiter: { opportunity: 'mở rộng, học hỏi, du lịch, cơ hội và niềm tin', caution: 'hứa quá nhiều, mở rộng quá nhanh hoặc đánh giá thấp chi phí' },
    Saturn: { opportunity: 'kỷ luật, trưởng thành, củng cố nền tảng và thành quả bền', caution: 'áp lực, trì hoãn, giới hạn và trách nhiệm nặng' },
    Uranus: { opportunity: 'đột phá, tự do, công nghệ và hướng đi mới', caution: 'biến động, phản ứng cực đoan hoặc phá bỏ khi chưa có phương án' }
  };

  const lifeCycleMilestones = [
    { age: 12, label: 'Chu kỳ Sao Mộc lần 1', domain: 'học hỏi', text: 'Truyền thống chiêm tinh xem đây là giai đoạn mở rộng thế giới, niềm tin và khả năng tự khám phá.' },
    { age: 18, label: 'Ngưỡng trưởng thành', domain: 'định hướng', text: 'Giai đoạn tách dần khỏi khuôn gia đình, thử vai trò xã hội và chịu trách nhiệm nhiều hơn.' },
    { age: 24, label: 'Chu kỳ Sao Mộc lần 2', domain: 'cơ hội', text: 'Thường được dùng như mốc mở rộng nghề nghiệp, học cao, đi xa hoặc xác lập tầm nhìn trưởng thành.' },
    { age: 29, label: 'Sao Thổ trở về lần 1', domain: 'trách nhiệm', text: 'Khoảng 29–30 tuổi thường được chiêm tinh truyền thống gắn với kiểm tra cấu trúc sống, nghề nghiệp và cam kết.' },
    { age: 36, label: 'Chu kỳ Sao Mộc lần 3', domain: 'mở rộng', text: 'Một vòng phát triển mới có thể nhấn mạnh kinh nghiệm, vị thế và điều bạn muốn đóng góp.' },
    { age: 42, label: 'Đối đỉnh Thiên Vương', domain: 'thay đổi', text: 'Khoảng 40–44 tuổi thường được dùng như biểu tượng của nhu cầu tự do, đổi mới và xem lại con đường đã chọn.' },
    { age: 48, label: 'Chu kỳ Sao Mộc lần 4', domain: 'tái định nghĩa', text: 'Mốc mở rộng dựa trên kinh nghiệm; phù hợp chọn điều có ý nghĩa hơn thay vì chỉ nhiều hơn.' },
    { age: 59, label: 'Sao Thổ trở về lần 2', domain: 'di sản', text: 'Khoảng 58–60 tuổi thường nhấn mạnh trách nhiệm, sự tinh giản và câu hỏi về di sản cá nhân.' },
    { age: 60, label: 'Chu kỳ Sao Mộc lần 5', domain: 'truyền lại', text: 'Mở một vòng học hỏi mới, thường chú trọng tự do thời gian, cố vấn và truyền kinh nghiệm.' },
    { age: 72, label: 'Chu kỳ Sao Mộc lần 6', domain: 'trí tuệ', text: 'Biểu tượng của mở rộng tinh thần, gia đình, cộng đồng và cách chia sẻ điều đã tích lũy.' }
  ];

  const sourceNotes = [
    { name: 'World Numerology — Hans Decoz', scope: 'Đường đời, Đỉnh cao, Thử thách, Chu kỳ Giai đoạn, Năm/Tháng cá nhân và cách phân biệt chu kỳ dài hạn với nhịp dự báo.' },
    { name: 'Numerology.com', scope: 'Cấu trúc các chỉ số cốt lõi như Đường đời, Biểu đạt, Linh hồn, Nhân cách, Ngày sinh và Trưởng thành.' },
    { name: 'Astrodienst / AstroWiki', scope: 'Ngày giờ nơi sinh, Cung Mọc, Nhà 2/4/5/7/10, Thiên đỉnh, Điểm Lặn và vai trò của transit trong các chủ đề đang hoạt động.' },
    { name: 'Robert Hand / Astrodienst transit texts', scope: 'Khung đọc transit như chủ đề và giai đoạn phát triển, không coi một góc hợp là sự kiện chắc chắn.' },
    { name: 'Astronomy Engine', scope: 'Tính vị trí địa tâm của Mặt Trời, Mặt Trăng và các hành tinh ngay trong trình duyệt để tạo lớp thiên văn cho lịch năm/tháng.' },
    { name: 'Waite · Biddy Tarot · Labyrinthos · Joan Bunning', scope: 'Cấu trúc 78 lá, câu hỏi mở, vị trí trải bài và cách tổng hợp Tarot thành hướng hành động.' },
    { name: 'Nature — Carlson (1985)', scope: 'Nguồn đối chiếu giới hạn khoa học: bản đồ sao và bói toán không được trình bày như công cụ dự đoán chắc chắn tính cách hay tương lai.' }
  ];

  window.LW_INSIGHTS = {
    numberDeep,
    careerCatalog,
    periodNames,
    personalYearActions,
    transitThemes,
    lifeCycleMilestones,
    sourceNotes
  };
})();
