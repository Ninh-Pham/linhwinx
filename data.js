(() => {
  'use strict';

  const zodiacSigns = [
    {
      name: 'Ma Kết', symbol: '♑', start: [12, 22], end: [1, 19], element: 'Đất', mode: 'Tiên phong', ruler: 'Sao Thổ',
      keywords: ['kỷ luật', 'bền bỉ', 'trách nhiệm'],
      core: 'Bạn thường xây cảm giác an toàn bằng cấu trúc, mục tiêu và việc chứng minh năng lực qua thời gian. Bạn mạnh khi có một con đường rõ ràng để leo từng bậc.',
      love: 'Trong tình cảm, bạn coi trọng sự ổn định, lòng trung thành và người có khả năng cùng xây tương lai. Bạn có thể thể hiện yêu thương bằng trách nhiệm hơn là lời nói.',
      career: 'Hợp với môi trường cần tổ chức, quản trị, hoạch định, kiểm soát chất lượng, tài chính, kỹ thuật hoặc vị trí có lộ trình thăng tiến rõ.',
      money: 'Thiên hướng tích lũy chậm mà chắc. Rủi ro thường đến khi bạn quá thận trọng hoặc gắn giá trị bản thân với thành tích vật chất.',
      wellbeing: 'Dễ mang gánh nặng trong đầu quá lâu. Nhịp nghỉ có lịch, vận động đều và ranh giới công việc giúp bạn bền hơn.',
      shadow: 'Cứng với bản thân, khó nhờ giúp đỡ, trì hoãn niềm vui cho đến khi mọi thứ hoàn hảo.',
      turning: 'Các bước ngoặt thường xuất hiện khi bạn được trao thêm trách nhiệm, đổi vai trò hoặc buộc phải xây lại nền tảng.'
    },
    {
      name: 'Bảo Bình', symbol: '♒', start: [1, 20], end: [2, 18], element: 'Khí', mode: 'Kiên định', ruler: 'Sao Thiên Vương',
      keywords: ['độc lập', 'đổi mới', 'cộng đồng'],
      core: 'Bạn dễ nhìn thấy một cách làm khác với số đông và cần không gian để suy nghĩ bằng hệ quy chiếu riêng.',
      love: 'Bạn cần một mối quan hệ có tình bạn, sự tôn trọng khác biệt và tự do trí tuệ. Sự xa cách có thể xuất hiện khi cảm xúc bị phân tích quá mức.',
      career: 'Phù hợp công nghệ, đổi mới, nghiên cứu, cộng đồng, truyền thông số, hệ thống hoặc công việc giải quyết vấn đề theo cách mới.',
      money: 'Có thể kiếm tốt từ ý tưởng mới hoặc mạng lưới, nhưng cần kế hoạch để tránh quyết định tài chính vì hứng thú nhất thời.',
      wellbeing: 'Nên cân bằng thời gian trên màn hình, hoạt động nhóm và khoảng riêng để hệ thần kinh được hạ nhịp.',
      shadow: 'Cố khác biệt, lý tưởng hóa tập thể, giữ khoảng cách khi sợ bị kiểm soát.',
      turning: 'Bước ngoặt thường đến qua thay đổi cộng đồng, công nghệ, bạn bè hoặc một quyết định sống đúng bản sắc.'
    },
    {
      name: 'Song Ngư', symbol: '♓', start: [2, 19], end: [3, 20], element: 'Nước', mode: 'Linh hoạt', ruler: 'Sao Hải Vương',
      keywords: ['trực giác', 'cảm thông', 'tưởng tượng'],
      core: 'Bạn cảm nhận bầu không khí và sắc thái khó gọi tên, thường tiếp nhận thế giới qua trực giác, hình ảnh và cảm xúc.',
      love: 'Bạn tìm sự đồng điệu sâu và dễ trao nhiều. Tình yêu bền hơn khi ranh giới, kỳ vọng và trách nhiệm được nói rõ.',
      career: 'Có duyên với nghệ thuật, chăm sóc, tâm lý, sáng tạo nội dung, âm nhạc, hình ảnh, dịch vụ hoặc công việc cần thấu cảm.',
      money: 'Tiền bạc cần hệ thống đơn giản, tự động và minh bạch vì bạn dễ quyết định theo cảm xúc hoặc lòng thương.',
      wellbeing: 'Giấc ngủ, môi trường yên tĩnh, sáng tạo và thời gian gần nước có thể giúp bạn tái tạo. Tránh ôm cảm xúc của người khác.',
      shadow: 'Né thực tế, lý tưởng hóa, khó phân biệt trực giác với lo âu.',
      turning: 'Bước ngoặt thường đến khi một giấc mơ cần được biến thành kế hoạch hoặc khi bạn học cách nói “không”.'
    },
    {
      name: 'Bạch Dương', symbol: '♈', start: [3, 21], end: [4, 19], element: 'Lửa', mode: 'Tiên phong', ruler: 'Sao Hỏa',
      keywords: ['khởi đầu', 'dũng khí', 'thẳng thắn'],
      core: 'Bạn mạnh nhất khi được mở đường, hành động nhanh và nhìn thấy kết quả trực tiếp từ nỗ lực của mình.',
      love: 'Bạn yêu rõ ràng, chủ động và cần cảm giác mối quan hệ đang sống động. Học kiên nhẫn giúp đam mê trở thành gắn bó.',
      career: 'Phù hợp khởi nghiệp, bán hàng, lãnh đạo tuyến đầu, thể thao, vận hành nhanh, dự án cạnh tranh hoặc công việc có quyền tự quyết.',
      money: 'Khả năng tạo tiền từ hành động nhanh, nhưng cần quy tắc trước khi mua, đầu tư hoặc chấp nhận rủi ro.',
      wellbeing: 'Vận động giúp giải phóng căng thẳng. Nên lưu ý nhịp nghỉ và tránh biến mọi việc thành cuộc đua.',
      shadow: 'Nóng vội, phản ứng trước khi nghe đủ, dễ chán khi giai đoạn duy trì bắt đầu.',
      turning: 'Bước ngoặt thường đến khi bạn phải tự quyết, cạnh tranh hoặc bắt đầu lại từ con số không.'
    },
    {
      name: 'Kim Ngưu', symbol: '♉', start: [4, 20], end: [5, 20], element: 'Đất', mode: 'Kiên định', ruler: 'Sao Kim',
      keywords: ['ổn định', 'cảm nhận', 'kiên trì'],
      core: 'Bạn phát triển qua sự đều đặn, giá trị hữu hình và khả năng làm một việc đủ lâu để nó trở thành tài sản.',
      love: 'Bạn cần sự tin cậy, gần gũi và nhịp yêu ổn định. Cảm giác an toàn vật chất và cảm xúc có liên hệ chặt.',
      career: 'Hợp tài chính, ẩm thực, thiết kế, sản phẩm, bất động sản, chuỗi cung ứng, thủ công hoặc công việc tạo giá trị bền vững.',
      money: 'Có khả năng tích lũy và giữ tài sản. Điểm cần chú ý là cố chấp với một khoản đầu tư hoặc chi tiêu để tự an ủi.',
      wellbeing: 'Cơ thể phản hồi tốt với nhịp sống đều, ăn ngủ có giờ và hoạt động gần thiên nhiên.',
      shadow: 'Ngại thay đổi, giữ quá lâu điều đã hết giá trị, đồng nhất an toàn với sở hữu.',
      turning: 'Bước ngoặt thường đến qua tiền bạc, chỗ ở, cơ thể hoặc khi một nền tảng quen thuộc buộc phải thay đổi.'
    },
    {
      name: 'Song Tử', symbol: '♊', start: [5, 21], end: [6, 20], element: 'Khí', mode: 'Linh hoạt', ruler: 'Sao Thủy',
      keywords: ['giao tiếp', 'tò mò', 'kết nối'],
      core: 'Bạn học nhanh qua trao đổi, thử nhiều góc nhìn và kết nối thông tin tưởng như không liên quan.',
      love: 'Đối thoại là ngôn ngữ yêu thương quan trọng. Bạn cần người vừa thú vị vừa cho phép thay đổi quan điểm.',
      career: 'Phù hợp truyền thông, bán hàng, giáo dục, ngôn ngữ, dữ liệu, tiếp thị, báo chí, thương mại hoặc công việc nhiều đầu mối.',
      money: 'Có nhiều ý tưởng kiếm tiền nhưng dễ phân tán. Một hệ thống ưu tiên và theo dõi dòng tiền sẽ tạo khác biệt lớn.',
      wellbeing: 'Cần giảm quá tải thông tin, ngủ đủ và cho đầu óc những khoảng không có thông báo.',
      shadow: 'Đổi hướng quá nhanh, nói để tránh cảm xúc, bắt đầu nhiều hơn hoàn thành.',
      turning: 'Bước ngoặt thường đến qua học tập, hợp đồng, chuyến đi, công nghệ hoặc một cuộc trò chuyện quyết định.'
    },
    {
      name: 'Cự Giải', symbol: '♋', start: [6, 21], end: [7, 22], element: 'Nước', mode: 'Tiên phong', ruler: 'Mặt Trăng',
      keywords: ['nuôi dưỡng', 'ký ức', 'an toàn'],
      core: 'Bạn xây đời sống từ cảm giác thuộc về, ký ức và khả năng nhận biết nhu cầu cảm xúc của người khác.',
      love: 'Bạn cần sự an tâm, chân thành và cảm giác được coi là gia đình. Cần phân biệt chăm sóc với làm thay hoặc chịu trách nhiệm thay.',
      career: 'Hợp giáo dục, dịch vụ, nhân sự, ẩm thực, nhà cửa, chăm sóc, cộng đồng hoặc vai trò bảo vệ con người và văn hóa.',
      money: 'Thường ưu tiên an toàn cho gia đình. Cần tránh chi tiêu vì cảm giác tội lỗi hoặc giữ tiền trong nỗi sợ.',
      wellbeing: 'Không gian sống, giấc ngủ và chất lượng quan hệ ảnh hưởng mạnh đến nhịp sống. Viết nhật ký có thể giúp lọc cảm xúc.',
      shadow: 'Phòng thủ, nhớ lâu tổn thương, gián tiếp khi cần nói thẳng.',
      turning: 'Bước ngoặt thường đến qua gia đình, nhà ở, người thân hoặc quyết định nuôi dưỡng một điều dài hạn.'
    },
    {
      name: 'Sư Tử', symbol: '♌', start: [7, 23], end: [8, 22], element: 'Lửa', mode: 'Kiên định', ruler: 'Mặt Trời',
      keywords: ['sáng tạo', 'ấm áp', 'biểu đạt'],
      core: 'Bạn phát triển khi được biểu đạt bản thân, tạo dấu ấn và dùng sự ấm áp để dẫn dắt hoặc khích lệ người khác.',
      love: 'Bạn yêu hào phóng và cần sự trân trọng. Mối quan hệ trưởng thành khi cả hai cùng có sân khấu và tiếng nói.',
      career: 'Hợp lãnh đạo, sáng tạo, giải trí, thương hiệu, giáo dục, sự kiện, bán hàng hoặc vai trò đại diện hình ảnh.',
      money: 'Có khả năng thu hút nguồn lực qua tự tin và thương hiệu cá nhân. Cần tránh chi để giữ hình ảnh hoặc chứng minh giá trị.',
      wellbeing: 'Niềm vui, sáng tạo và vận động giúp bạn hồi phục. Hãy tạo giá trị nội tại ngoài sự công nhận bên ngoài.',
      shadow: 'Tự ái, khó nhận góp ý, diễn mạnh hơn cảm xúc thật.',
      turning: 'Bước ngoặt thường đến khi bạn được nhìn thấy, được trao quyền dẫn dắt hoặc buộc phải định nghĩa lại thành công.'
    },
    {
      name: 'Xử Nữ', symbol: '♍', start: [8, 23], end: [9, 22], element: 'Đất', mode: 'Linh hoạt', ruler: 'Sao Thủy',
      keywords: ['tinh chỉnh', 'phục vụ', 'thực tế'],
      core: 'Bạn nhận ra chi tiết cần cải thiện và có khả năng biến hỗn độn thành quy trình hữu ích.',
      love: 'Bạn thường yêu bằng việc để ý, giúp đỡ và cùng giải quyết vấn đề. Học nhận sự chăm sóc cũng quan trọng như cho đi.',
      career: 'Phù hợp phân tích, chất lượng, sức khỏe không lâm sàng, dữ liệu, quy trình, biên tập, nghiên cứu, vận hành hoặc tư vấn.',
      money: 'Giỏi theo dõi và tối ưu, nhưng có thể lo lắng quá mức. Một mức “đủ tốt” giúp quyết định tài chính không bị trì hoãn.',
      wellbeing: 'Cơ thể dễ phản ứng với căng thẳng kéo dài. Nhịp sinh hoạt đơn giản và nghỉ khỏi việc sửa mọi thứ rất quan trọng.',
      shadow: 'Cầu toàn, tự phê bình, dùng bận rộn để tránh bất định.',
      turning: 'Bước ngoặt thường đến qua công việc hàng ngày, kỹ năng, sức bền hoặc khi bạn buộc phải ưu tiên điều thực sự thiết yếu.'
    },
    {
      name: 'Thiên Bình', symbol: '♎', start: [9, 23], end: [10, 22], element: 'Khí', mode: 'Tiên phong', ruler: 'Sao Kim',
      keywords: ['cân bằng', 'hợp tác', 'thẩm mỹ'],
      core: 'Bạn có năng lực nhìn nhiều phía, tạo không khí hợp tác và nhận biết điều gì làm một hệ thống trở nên hài hòa.',
      love: 'Quan hệ là một phần lớn của hành trình. Bạn cần công bằng, đối thoại đẹp và người tôn trọng lựa chọn cá nhân.',
      career: 'Hợp pháp lý, ngoại giao, thiết kế, tư vấn, nhân sự, quan hệ khách hàng, thương hiệu hoặc vai trò kết nối hai phía.',
      money: 'Có gu và biết giá trị, nhưng dễ chi cho trải nghiệm, hình ảnh hoặc để giữ hòa khí. Quy tắc ra quyết định riêng rất cần thiết.',
      wellbeing: 'Sự mất cân bằng trong quan hệ dễ làm bạn mệt. Học chịu được bất đồng là một hình thức tự chăm sóc.',
      shadow: 'Do dự, làm hài lòng người khác, né xung đột đến khi bất mãn tích tụ.',
      turning: 'Bước ngoặt thường đến qua hợp tác, hôn nhân, hợp đồng hoặc lúc bạn phải chọn thay vì tiếp tục cân đo.'
    },
    {
      name: 'Bọ Cạp', symbol: '♏', start: [10, 23], end: [11, 21], element: 'Nước', mode: 'Kiên định', ruler: 'Sao Diêm Vương',
      keywords: ['chiều sâu', 'chuyển hóa', 'tập trung'],
      core: 'Bạn có xu hướng đi sâu vào động cơ, quyền lực và điều người khác thường né tránh. Bạn mạnh trong các giai đoạn tái cấu trúc.',
      love: 'Bạn tìm sự trung thực và gắn kết sâu. Niềm tin, ranh giới và cách xử lý ghen tuông hoặc kiểm soát là chủ đề lớn.',
      career: 'Phù hợp nghiên cứu, tài chính chuyên sâu, điều tra, chiến lược, quản trị khủng hoảng, tâm lý hoặc công việc bảo mật.',
      money: 'Có khả năng nhìn dòng tiền ẩn và tái cấu trúc nguồn lực. Cần minh bạch trong nợ, đầu tư chung và quyền kiểm soát.',
      wellbeing: 'Cần kênh giải phóng cảm xúc an toàn. Tránh giữ căng thẳng đến mức chỉ còn hai lựa chọn: nén hoặc bùng nổ.',
      shadow: 'Nghi ngờ, cực đoan, thử lòng người khác, khó buông quyền kiểm soát.',
      turning: 'Bước ngoặt thường đến qua mất–được, tài chính chung, bí mật, khủng hoảng hoặc quyết định thay đổi tận gốc.'
    },
    {
      name: 'Nhân Mã', symbol: '♐', start: [11, 22], end: [12, 21], element: 'Lửa', mode: 'Linh hoạt', ruler: 'Sao Mộc',
      keywords: ['khám phá', 'ý nghĩa', 'lạc quan'],
      core: 'Bạn được tiếp sức bởi chân trời mới, câu hỏi lớn và cảm giác đời sống đang mở rộng.',
      love: 'Bạn cần sự thành thật, hài hước và không gian phát triển. Cam kết bền khi nó không đồng nghĩa với đánh mất tự do.',
      career: 'Phù hợp giáo dục, du lịch, luật, truyền thông, quốc tế, huấn luyện, xuất bản hoặc công việc truyền tải tầm nhìn.',
      money: 'Dễ nhìn thấy cơ hội lớn nhưng có thể đánh giá thấp chi tiết. Cần kiểm tra giả định trước khi mở rộng hoặc vay mượn.',
      wellbeing: 'Vận động ngoài trời, học điều mới và thay đổi môi trường giúp bạn hồi phục. Hãy tránh lịch trình quá rộng mà thiếu nhịp nghỉ.',
      shadow: 'Hứa nhiều, bỏ qua chi tiết, dùng lạc quan để né hậu quả.',
      turning: 'Bước ngoặt thường đến qua học tập, du lịch, niềm tin, pháp lý hoặc cơ hội mở rộng khỏi vùng quen thuộc.'
    }
  ];

  const numberProfiles = {
    1: { title: 'Người khởi xướng', core: 'Độc lập, chủ động, cần tự quyết và thích mở đường.', love: 'Cần được tôn trọng cá tính; bài học là hợp tác mà không thấy mình yếu đi.', career: 'Hợp lãnh đạo, kinh doanh, sản phẩm mới, bán hàng hoặc công việc có quyền quyết định.', money: 'Tạo tiền tốt khi dám hành động; cần tránh quyết định chỉ để chứng minh bản thân.', wellbeing: 'Cần vận động và mục tiêu rõ; lưu ý căng thẳng do tự gánh mọi thứ.', shadow: 'Cô lập, nóng vội, khó nhận hỗ trợ.', advice: 'Bắt đầu trước, nhưng xây đội ngũ ngay từ sớm.' },
    2: { title: 'Người kết nối', core: 'Tinh tế, hợp tác, cảm nhận sắc thái và giữ nhịp giữa người với người.', love: 'Giàu khả năng lắng nghe; cần nói rõ nhu cầu thay vì chờ người khác tự hiểu.', career: 'Hợp điều phối, nhân sự, chăm sóc khách hàng, ngoại giao, hỗ trợ chuyên môn.', money: 'Tài chính ổn khi có kế hoạch chung minh bạch; tránh nhường quyền kiểm soát hoàn toàn.', wellbeing: 'Nhạy với bầu không khí; cần khoảng riêng và giới hạn cảm xúc.', shadow: 'Do dự, phụ thuộc phản hồi, ngại xung đột.', advice: 'Sự mềm mại mạnh nhất khi đi cùng ranh giới.' },
    3: { title: 'Người biểu đạt', core: 'Sáng tạo, ngôn ngữ, hài hước và khả năng làm ý tưởng trở nên sống động.', love: 'Cần giao tiếp và niềm vui; nên tránh dùng đùa cợt để né chuyện nghiêm túc.', career: 'Hợp sáng tạo, nội dung, truyền thông, giảng dạy, sự kiện, bán hàng.', money: 'Có nhiều cơ hội từ mạng lưới; cần kỷ luật chi tiêu và hoàn thành dự án.', wellbeing: 'Biểu đạt cảm xúc giúp giải tỏa; cần giảm lịch xã hội quá dày.', shadow: 'Phân tán, trì hoãn, phụ thuộc sự chú ý.', advice: 'Chọn một kênh biểu đạt và theo đến cùng.' },
    4: { title: 'Người kiến tạo', core: 'Thực tế, hệ thống, đáng tin và phát triển qua kỷ luật.', love: 'Yêu bằng sự hiện diện và trách nhiệm; cần linh hoạt với thay đổi của đối phương.', career: 'Hợp vận hành, kỹ thuật, tài chính, quản lý chất lượng, quy trình.', money: 'Tích lũy tốt; tránh nỗi sợ rủi ro khiến cơ hội bị bỏ lỡ.', wellbeing: 'Cơ thể cần thói quen ổn định; lưu ý làm việc kéo dài không nghỉ.', shadow: 'Cứng nhắc, kiểm soát, bi quan khi kế hoạch thay đổi.', advice: 'Xây nền chắc nhưng chừa 20% cho thử nghiệm.' },
    5: { title: 'Người khám phá', core: 'Tự do, trải nghiệm, thích nghi và học qua thay đổi.', love: 'Cần không gian và sự mới mẻ; cam kết cần được hiểu như lựa chọn chủ động.', career: 'Hợp kinh doanh, tiếp thị, du lịch, truyền thông, công việc biến động.', money: 'Có thể kiếm từ nhiều nguồn; cần tránh chi tiêu và đầu tư bốc đồng.', wellbeing: 'Cần vận động, thay đổi môi trường và giới hạn các kích thích quá mức.', shadow: 'Bất ổn, nhanh chán, né trách nhiệm.', advice: 'Tự do bền vững đến từ kỷ luật tối thiểu.' },
    6: { title: 'Người nuôi dưỡng', core: 'Trách nhiệm, thẩm mỹ, gia đình và mong muốn tạo hòa hợp.', love: 'Sâu sắc và chăm sóc; cần tránh làm thay hoặc chịu trách nhiệm thay hoặc cố sửa người mình yêu.', career: 'Hợp giáo dục, dịch vụ, thiết kế, chăm sóc, cộng đồng, quản lý con người.', money: 'Ưu tiên gia đình và chất lượng; cần tách yêu thương khỏi việc chi trả mọi thứ.', wellbeing: 'Cần nhà cửa dễ chịu và quan hệ cân bằng; học nhận hỗ trợ.', shadow: 'Hy sinh quá mức, kiểm soát dưới danh nghĩa chăm sóc.', advice: 'Chăm mình như cách bạn chăm người khác.' },
    7: { title: 'Người tìm hiểu', core: 'Phân tích, trực giác, chiều sâu và nhu cầu hiểu bản chất.', love: 'Cần kết nối trí tuệ và khoảng riêng; nên chia sẻ nội tâm thay vì im lặng kiểm tra lòng nhau.', career: 'Hợp nghiên cứu, dữ liệu, công nghệ, chiến lược, học thuật, tư vấn chuyên sâu.', money: 'Quyết định tốt khi có dữ kiện; tránh chờ chắc chắn tuyệt đối.', wellbeing: 'Cần yên tĩnh, thiên nhiên và giấc ngủ; lưu ý suy nghĩ vòng tròn.', shadow: 'Khép kín, hoài nghi, phân tích quá mức.', advice: 'Đưa điều bạn biết ra thế giới bằng một hình thức cụ thể.' },
    8: { title: 'Người điều hành', core: 'Tổ chức, quyền lực, kết quả, nguồn lực và năng lực mở rộng.', love: 'Cần người trưởng thành và tôn trọng mục tiêu; nên tách kiểm soát khỏi bảo vệ.', career: 'Hợp quản trị, tài chính, bất động sản, kinh doanh, lãnh đạo, pháp lý.', money: 'Có tiềm năng lớn về tài chính; bài học là minh bạch, cân bằng và quản trị rủi ro.', wellbeing: 'Dễ mang áp lực thành tựu; cần thời gian không đo bằng hiệu suất.', shadow: 'Ám ảnh kết quả, quyền lực, tự đánh giá bằng tiền hoặc chức danh.', advice: 'Quyền lực bền khi tạo lợi ích cho nhiều bên.' },
    9: { title: 'Người nhân văn', core: 'Tầm nhìn rộng, cảm thông, kết thúc chu kỳ và giá trị cộng đồng.', love: 'Yêu sâu nhưng dễ lý tưởng hóa; cần phân biệt cứu giúp với đồng hành.', career: 'Hợp nghệ thuật, xã hội, giáo dục, truyền thông, tổ chức cộng đồng, quốc tế.', money: 'Tiền có ý nghĩa khi gắn với mục đích; cần giới hạn cho đi và quản lý thực tế.', wellbeing: 'Dễ mệt vì mang nỗi đau chung; cần học buông điều đã hoàn thành.', shadow: 'Hy sinh, thất vọng vì kỳ vọng lý tưởng, khó kết thúc.', advice: 'Khép lại việc đã kết thúc để lấy lại sự tập trung.' },
    11: { title: 'Người truyền cảm hứng', core: 'Trực giác mạnh, nhạy cảm, tầm nhìn và khả năng đánh thức người khác.', love: 'Cần sự đồng điệu sâu nhưng phải giữ nhịp sống thực tế.', career: 'Hợp sáng tạo, truyền cảm hứng, giáo dục, tư vấn, truyền thông, hỗ trợ tinh thần không mang tính điều trị.', money: 'Ý tưởng có giá trị khi được đóng gói thành sản phẩm hoặc hệ thống.', wellbeing: 'Hệ thần kinh nhạy; cần nghỉ, nền nếp và giảm quá tải cảm xúc.', shadow: 'Lo âu, quá tải, sống trong lý tưởng mà thiếu hành động.', advice: 'Biến trực giác thành một việc nhỏ có lịch hoàn thành.' },
    22: { title: 'Người xây tầm nhìn', core: 'Kết hợp lý tưởng lớn với khả năng dựng hệ thống và ảnh hưởng lâu dài.', love: 'Cần người hiểu trách nhiệm lớn của bạn nhưng cũng kéo bạn về đời sống gần gũi.', career: 'Hợp dự án quy mô, doanh nghiệp, hạ tầng, tổ chức, chiến lược dài hạn.', money: 'Có khả năng tạo tài sản lớn; cần quản trị đạo đức, rủi ro và phân quyền.', wellbeing: 'Dễ ôm trách nhiệm quá sức; cần đội ngũ và nhịp phục hồi bắt buộc.', shadow: 'Sợ thất bại ở quy mô lớn hoặc kiểm soát mọi chi tiết.', advice: 'Chia tầm nhìn thành cột mốc 90 ngày.' },
    33: { title: 'Người phụng sự', core: 'Lòng trắc ẩn, giáo dục, trách nhiệm cộng đồng và khả năng nâng đỡ.', love: 'Tình yêu sâu nhưng cần tránh vai cứu hộ.', career: 'Hợp giáo dục, cộng đồng, nghệ thuật, dịch vụ, cố vấn, lãnh đạo nhân văn.', money: 'Nên định giá công sức rõ để sự cho đi không làm cạn nguồn.', wellbeing: 'Cần thời gian riêng và hỗ trợ cảm xúc; không thể giải quyết mọi vấn đề thay cho người khác.', shadow: 'Tự hy sinh, kỳ vọng đạo đức quá cao, cảm giác tội lỗi.', advice: 'Phục vụ tốt hơn khi bạn không bỏ quên chính mình.' }
  };

  const personalYearProfiles = {
    1: { title: 'Khởi đầu', tone: 'opportunity', summary: 'Mở chu kỳ mới, phù hợp bắt đầu, tự quyết và định hình hướng đi.', love: 'Dễ xuất hiện cách yêu mới hoặc nhu cầu tái định nghĩa bản thân trong quan hệ.', career: 'Tốt cho dự án mới, chuyển việc, thương hiệu cá nhân và quyết định chủ động.', money: 'Đầu tư vào năng lực và công cụ; tránh chi vì muốn chứng minh tốc độ.', wellbeing: 'Tạo thói quen mới từ nhỏ.', caution: 'Nóng vội, làm một mình, bỏ qua chuẩn bị.' },
    2: { title: 'Hợp tác', tone: 'balanced', summary: 'Nhịp chậm hơn để nuôi kế hoạch, xây quan hệ và học kiên nhẫn.', love: 'Thuận cho gắn kết, hòa giải và lắng nghe; cảm xúc cũng nhạy hơn.', career: 'Tập trung đối tác, đội nhóm, đàm phán và hậu trường.', money: 'Tốt cho kế hoạch chung và tích lũy đều.', wellbeing: 'Giảm kích thích, chú ý giấc ngủ và ranh giới.', caution: 'Phụ thuộc phản hồi hoặc trì hoãn vì do dự.' },
    3: { title: 'Biểu đạt', tone: 'opportunity', summary: 'Năm của sáng tạo, giao tiếp, mở rộng mạng lưới và niềm vui.', love: 'Dễ gặp gỡ, hẹn hò hoặc làm mới mối quan hệ qua trải nghiệm chung.', career: 'Thuận cho truyền thông, bán hàng, nội dung, thuyết trình.', money: 'Cơ hội từ quan hệ; cần kiểm soát chi tiêu xã hội.', wellbeing: 'Biểu đạt cảm xúc, vui chơi có giới hạn.', caution: 'Phân tán, hứa nhiều, hoàn thành ít.' },
    4: { title: 'Xây nền', tone: 'caution', summary: 'Năm của cấu trúc, trách nhiệm, kỷ luật và tiến bộ chậm mà chắc.', love: 'Quan hệ được thử bằng việc chia trách nhiệm thực tế.', career: 'Khối lượng việc tăng; tốt cho bằng cấp, hệ thống và nền móng dài hạn.', money: 'Phù hợp ngân sách, trả nợ, tích lũy và giảm rủi ro.', wellbeing: 'Cần lịch nghỉ; dễ mệt vì làm đều mà thiếu hồi phục.', caution: 'Áp lực, trì trệ, cứng nhắc hoặc quá tải.' },
    5: { title: 'Thay đổi', tone: 'opportunity', summary: 'Biến động, tự do, trải nghiệm và cơ hội ngoài dự kiến.', love: 'Dễ có sự mới mẻ, khoảng cách, chuyến đi hoặc nhu cầu thay đổi quy tắc.', career: 'Thuận chuyển vai trò, thử thị trường mới, học nhanh.', money: 'Có cơ hội bất ngờ nhưng biến động; giữ quỹ dự phòng.', wellbeing: 'Cần nhịp linh hoạt nhưng tránh quá đà.', caution: 'Bốc đồng, bỏ việc quá sớm, rủi ro vì cảm giác mắc kẹt.' },
    6: { title: 'Cam kết', tone: 'balanced', summary: 'Gia đình, trách nhiệm, tình yêu, nhà cửa và chất lượng đời sống được đưa lên trước.', love: 'Thuận cho cam kết, cưới hỏi, hàn gắn hoặc xử lý trách nhiệm chung.', career: 'Tăng vai trò chăm sóc, quản lý người hoặc dịch vụ.', money: 'Chi cho nhà và gia đình; nên thống nhất ngân sách.', wellbeing: 'Cân bằng cho–nhận và chăm không gian sống.', caution: 'Gánh thay, cầu toàn, kiểm soát người thân.' },
    7: { title: 'Chiêm nghiệm', tone: 'caution', summary: 'Nhịp hướng nội, học sâu, đánh giá lại và tinh lọc.', love: 'Cần không gian; quan hệ hời hợt dễ bộc lộ khoảng cách.', career: 'Tốt cho nghiên cứu, đào tạo, chuẩn bị chiến lược hơn là mở rộng ồ ạt.', money: 'Kiểm tra dữ liệu, hạn chế quyết định thiếu thông tin.', wellbeing: 'Ưu tiên nghỉ, giấc ngủ và sức khỏe tinh thần; không tự chẩn đoán.', caution: 'Cô lập, bi quan, suy nghĩ vòng tròn.' },
    8: { title: 'Thành tựu', tone: 'opportunity', summary: 'Quyền lực, tiền bạc, kết quả, quản trị và trách nhiệm lớn.', love: 'Cần cân bằng mục tiêu với thời gian dành cho quan hệ.', career: 'Thuận thăng tiến, kinh doanh, đàm phán và thu hoạch thành quả.', money: 'Năm mạnh về tài chính nếu có kỷ luật và minh bạch.', wellbeing: 'Áp lực thành tích cao; cần lịch hồi phục.', caution: 'Tranh chấp quyền lực, nợ, rủi ro pháp lý hoặc làm quá sức.' },
    9: { title: 'Hoàn tất', tone: 'caution', summary: 'Khép chu kỳ, thanh lọc, buông bỏ và hoàn thành điều kéo dài.', love: 'Mối quan hệ cần được cải thiện, xác lập lại hoặc kết thúc rõ ràng.', career: 'Phù hợp hoàn tất dự án, chuyển giao, dọn danh mục.', money: 'Thu hồi, thanh lý, xử lý khoản cũ; thận trọng đầu tư lớn vì cảm xúc.', wellbeing: 'Nghỉ ngơi và xử lý cảm xúc chia tay với điều cũ.', caution: 'Cố giữ thứ đã không còn phù hợp hoặc quyết định khi cảm xúc đang quá mạnh.' }
  };

  const challengeProfiles = {
    0: 'Thử thách 0 không phải “không có thử thách”; nó nhấn mạnh việc tự chọn bài học thay vì bị một chủ đề duy nhất dẫn dắt. Cần xây hệ giá trị rõ.',
    1: 'Bài học về tự tin, tiếng nói cá nhân và hành động độc lập mà không trở thành đối đầu.',
    2: 'Bài học về nhạy cảm, kiên nhẫn, hợp tác và ranh giới trong quan hệ.',
    3: 'Bài học về biểu đạt, tự trọng sáng tạo và hoàn thành điều đã bắt đầu.',
    4: 'Bài học về kỷ luật, giới hạn, lao động bền và linh hoạt trước thay đổi.',
    5: 'Bài học về tự do có trách nhiệm, quản trị ham muốn và không bỏ chạy khỏi sự ổn định.',
    6: 'Bài học về tình yêu, gia đình, kỳ vọng và phân biệt chăm sóc với kiểm soát.',
    7: 'Bài học về niềm tin, cô độc, phân tích và chia sẻ thế giới nội tâm.',
    8: 'Bài học về quyền lực, tiền bạc, công bằng, trách nhiệm và cách dùng ảnh hưởng.'
  };

  const faceTraits = {
    shape: {
      oval: { title: 'Khuôn mặt trái xoan', zone: 'all', core: 'Dân gian thường xem đây là nét cân bằng và khả năng thích nghi.', love: 'Thiên về tìm sự hài hòa, nhưng cần tránh nhường quá nhiều để giữ yên.', career: 'Phù hợp vai trò kết nối và điều phối.', wellbeing: 'Nhịp sống ổn khi có cân bằng giữa xã hội và riêng tư.', caution: 'Dễ thay đổi theo môi trường nếu thiếu giá trị riêng.' },
      round: { title: 'Khuôn mặt tròn', zone: 'all', core: 'Thường gắn với sự gần gũi, mềm mại và tính cộng đồng.', love: 'Dễ tạo cảm giác an toàn; cần giữ ranh giới khi chăm sóc người khác.', career: 'Hợp môi trường đội nhóm, dịch vụ và quan hệ khách hàng.', wellbeing: 'Không gian thân thuộc giúp phục hồi.', caution: 'Tránh giữ cảm xúc chỉ để duy trì hòa khí.' },
      square: { title: 'Khuôn mặt vuông', zone: 'all', core: 'Thường được liên hệ với ý chí, tính thực tế và khả năng chịu trách nhiệm.', love: 'Tìm sự rõ ràng và lòng trung thành; nên mềm hơn trong cách tranh luận.', career: 'Hợp quản trị, vận hành và công việc cần quyết đoán.', wellbeing: 'Cần giải phóng căng thẳng cơ thể qua vận động.', caution: 'Cứng quan điểm hoặc ôm việc.' },
      long: { title: 'Khuôn mặt dài', zone: 'all', core: 'Dân gian thường gắn với chiều sâu suy nghĩ và xu hướng quan sát.', love: 'Cần kết nối trí tuệ và người tôn trọng khoảng riêng.', career: 'Hợp nghiên cứu, chiến lược, chuyên môn sâu.', wellbeing: 'Cần tránh suy nghĩ kéo dài không hành động.', caution: 'Tự cô lập hoặc phân tích quá mức.' },
      heart: { title: 'Khuôn mặt trái tim', zone: 'all', core: 'Thường được gắn với sức biểu đạt và độ nhạy cảm cao.', love: 'Dễ rung động và tạo sức hút; cần kiểm tra kỳ vọng lý tưởng.', career: 'Hợp sáng tạo, truyền thông, thẩm mỹ.', wellbeing: 'Biểu đạt cảm xúc giúp giảm áp lực.', caution: 'Dễ sống theo phản hồi hoặc cảm hứng.' }
    },
    forehead: {
      broad: { title: 'Trán rộng, thoáng', zone: 'upper', core: 'Biểu tượng cho tầm nhìn, khả năng chuẩn bị và thiên hướng học hỏi.', love: 'Dễ suy nghĩ trước khi mở lòng.', career: 'Có lợi khi lập kế hoạch và nhìn toàn cảnh.', wellbeing: 'Cần chuyển suy nghĩ thành hành động để tránh quá tải.', caution: 'Lập kế hoạch quá nhiều.' },
      balanced: { title: 'Trán cân đối', zone: 'upper', core: 'Biểu tượng cho sự điều hòa giữa quan sát và hành động.', love: 'Có xu hướng cân nhắc cả cảm xúc lẫn thực tế.', career: 'Hợp công việc cần phán đoán cân bằng.', wellbeing: 'Giữ nhịp học và nghỉ tương đối đều.', caution: 'Do dự khi có quá nhiều phương án.' },
      low: { title: 'Trán thấp, gọn', zone: 'upper', core: 'Dân gian liên hệ với phản ứng trực tiếp và thiên hướng thực hành.', love: 'Thể hiện bằng hành động hơn phân tích.', career: 'Hợp việc cần xử lý nhanh và kinh nghiệm thực tế.', wellbeing: 'Cần khoảng dừng trước phản ứng.', caution: 'Quyết định quá sớm.' }
    },
    brows: {
      soft: { title: 'Lông mày mềm, cong', zone: 'upper', core: 'Thường gợi sự linh hoạt trong giao tiếp và cảm nhận xã hội.', love: 'Dễ hòa giải và đọc bầu không khí.', career: 'Hợp phối hợp, thẩm mỹ, dịch vụ.', wellbeing: 'Cần tránh hấp thụ quá nhiều tâm trạng xung quanh.', caution: 'Khó nói không.' },
      straight: { title: 'Lông mày thẳng, rõ', zone: 'upper', core: 'Biểu tượng cho tư duy trực tiếp và tiêu chuẩn rõ.', love: 'Ưa sự minh bạch và lời nói đi đôi hành động.', career: 'Hợp phân tích, vận hành, quản lý.', wellbeing: 'Cần linh hoạt khi kế hoạch thay đổi.', caution: 'Dễ khắt khe.' },
      thick: { title: 'Lông mày đậm, nổi bật', zone: 'upper', core: 'Dân gian thường gắn với khí chất mạnh và ý chí rõ.', love: 'Chủ động nhưng cần tránh áp đặt.', career: 'Có xu hướng dẫn dắt và chịu cạnh tranh.', wellbeing: 'Cần kênh vận động để giải tỏa căng thẳng.', caution: 'Phản ứng mạnh khi bị cản.' }
    },
    eyes: {
      bright: { title: 'Ánh mắt sáng, linh hoạt', zone: 'middle', core: 'Biểu tượng cho tò mò, phản ứng nhanh và khả năng nắm tín hiệu.', love: 'Dễ tạo kết nối ban đầu; cần duy trì chiều sâu.', career: 'Hợp môi trường nhanh, giao tiếp, bán hàng.', wellbeing: 'Giảm quá tải thông tin và kích thích.', caution: 'Phân tán.' },
      calm: { title: 'Ánh mắt điềm tĩnh', zone: 'middle', core: 'Biểu tượng cho khả năng giữ nhịp và quan sát trước khi phản ứng.', love: 'Tạo cảm giác an toàn; nên nói rõ cảm xúc.', career: 'Hợp điều phối, quản trị, cố vấn.', wellbeing: 'Sự ổn định là nguồn lực lớn.', caution: 'Giữ quá nhiều điều bên trong.' },
      deep: { title: 'Ánh mắt sâu, trầm', zone: 'middle', core: 'Dân gian gắn với nội tâm mạnh và khả năng nhìn dưới bề mặt.', love: 'Cần niềm tin sâu, nhưng tránh thử lòng.', career: 'Hợp nghiên cứu, chiến lược, tâm lý.', wellbeing: 'Cần không gian riêng và cách giải phóng cảm xúc.', caution: 'Nghi ngờ hoặc suy nghĩ vòng tròn.' }
    },
    nose: {
      straight: { title: 'Mũi thẳng, cân đối', zone: 'middle', core: 'Biểu tượng cho định hướng, nguyên tắc và cách quản lý nguồn lực rõ.', love: 'Coi trọng sự ổn định và đáng tin.', career: 'Có xu hướng theo mục tiêu và trách nhiệm.', wellbeing: 'Nhịp sống tốt khi có kế hoạch.', caution: 'Cứng với mục tiêu cũ.' },
      soft: { title: 'Đầu mũi mềm, tròn', zone: 'middle', core: 'Dân gian liên hệ với sự ấm áp và cảm nhận chất lượng đời sống.', love: 'Biết tạo cảm giác gần gũi.', career: 'Hợp dịch vụ, thẩm mỹ, sản phẩm.', wellbeing: 'Cần tận hưởng có chừng mực.', caution: 'Chi tiêu cảm xúc.' },
      prominent: { title: 'Sống mũi nổi bật', zone: 'middle', core: 'Biểu tượng cho sự hiện diện mạnh, tham vọng và ý thức thành tựu.', love: 'Cần người tôn trọng mục tiêu.', career: 'Thiên hướng tự chủ và lãnh đạo.', wellbeing: 'Cần giảm áp lực thành tích.', caution: 'Kiểm soát hoặc cạnh tranh quá mức.' }
    },
    mouth: {
      up: { title: 'Khóe miệng hơi hướng lên', zone: 'lower', core: 'Biểu tượng cho khả năng tạo không khí tích cực và kết nối.', love: 'Dễ bày tỏ sự ấm áp.', career: 'Có lợi cho giao tiếp, dịch vụ và thương hiệu.', wellbeing: 'Niềm vui xã hội giúp phục hồi.', caution: 'Che nỗi buồn bằng tích cực.' },
      balanced: { title: 'Khóe miệng cân bằng', zone: 'lower', core: 'Biểu tượng cho sự tiết chế trong lời nói và cảm xúc.', love: 'Cần học nói ra nhu cầu trước khi tích tụ.', career: 'Hợp vai trò cần thận trọng trong giao tiếp.', wellbeing: 'Viết hoặc trò chuyện có chủ đích giúp giải tỏa.', caution: 'Giữ lại điều cần nói.' },
      firm: { title: 'Nét miệng rõ, khép chắc', zone: 'lower', core: 'Dân gian gắn với quyết tâm, kín đáo và giữ lời.', love: 'Trung thành nhưng có thể khó bộc lộ tổn thương.', career: 'Hợp công việc cần bí mật, kỷ luật.', wellbeing: 'Cần người đáng tin để chia sẻ.', caution: 'Nén cảm xúc.' }
    },
    chin: {
      rounded: { title: 'Cằm tròn', zone: 'lower', core: 'Biểu tượng cho sự mềm mại, hòa hợp và nhu cầu ổn định về sau.', love: 'Ưa gia đình và sự an tâm.', career: 'Hợp vai trò chăm sóc và xây cộng đồng.', wellbeing: 'Nhịp sống bền khi có hỗ trợ xã hội.', caution: 'Nhường quá nhiều.' },
      defined: { title: 'Cằm rõ nét', zone: 'lower', core: 'Dân gian liên hệ với ý chí, sức bền và khả năng theo đuổi dài hạn.', love: 'Cam kết mạnh nhưng cần tránh cứng đầu.', career: 'Có lợi cho quản trị và mục tiêu dài hạn.', wellbeing: 'Cần biết khi nào nên nghỉ hoặc đổi hướng.', caution: 'Bám mục tiêu đã hết phù hợp.' },
      pointed: { title: 'Cằm thon, nhọn', zone: 'lower', core: 'Biểu tượng cho sự tinh tế, nhạy cảm và định hướng cá nhân.', love: 'Cần sự thấu hiểu và không gian.', career: 'Hợp sáng tạo, tư vấn, công việc tinh xảo.', wellbeing: 'Cần nền nếp để cân bằng cảm nhận nhanh.', caution: 'Quá nhạy với đánh giá.' }
    }
  };

  const majorTarot = [
    { roman: '0', name: 'Kẻ Khờ', symbol: '✦', keywords: ['khởi đầu', 'tự do', 'niềm tin'], upright: 'Một cánh cửa mới mở ra khi bạn cho phép mình học bằng trải nghiệm.', reversed: 'Sự bốc đồng hoặc nỗi sợ bắt đầu đang làm bạn mất phương hướng.', love: 'Tình cảm cần sự cởi mở nhưng không bỏ qua ranh giới và tín hiệu thực tế.', career: 'Phù hợp thử hướng mới, học kỹ năng hoặc bắt đầu dự án nhỏ.', caution: 'Đừng nhầm tự do với thiếu chuẩn bị.', advice: 'Đi một bước có thể quay lại kiểm tra, thay vì nhảy mà không nhìn.' },
    { roman: 'I', name: 'Nhà Ảo Thuật', symbol: '☿', keywords: ['ý chí', 'kỹ năng', 'hiện thực hóa'], upright: 'Bạn đã có công cụ để biến ý tưởng thành hành động.', reversed: 'Sự tập trung bị phân tán, lời nói chưa đi cùng năng lực hoặc mục tiêu chưa rõ.', love: 'Giao tiếp có sức hút; hãy minh bạch ý định.', career: 'Tốt cho thuyết trình, khởi động, đàm phán và dùng kỹ năng hiện có.', caution: 'Tránh thao túng hoặc hứa quá khả năng.', advice: 'Chọn một mục tiêu và dùng đúng công cụ cho nó.' },
    { roman: 'II', name: 'Nữ Tư Tế', symbol: '☾', keywords: ['trực giác', 'im lặng', 'chiều sâu'], upright: 'Khoảng lặng đang chứa câu trả lời chưa cần ép thành lời.', reversed: 'Bạn có thể đang nhầm lo âu với trực giác hoặc giữ quá nhiều bí mật.', love: 'Quan sát điều không được nói; tránh suy diễn thay cho đối thoại.', career: 'Tốt cho nghiên cứu, chuẩn bị và đọc bối cảnh.', caution: 'Thiếu dữ kiện hoặc thông tin bị che.', advice: 'Ghi lại cảm nhận đầu tiên rồi kiểm chứng bằng sự thật.' },
    { roman: 'III', name: 'Hoàng Hậu', symbol: '♀', keywords: ['nuôi dưỡng', 'sáng tạo', 'phong phú'], upright: 'Điều được chăm đều có khả năng nở hoa.', reversed: 'Cho đi quá mức hoặc bỏ quên nhu cầu bản thân đang làm cạn nguồn.', love: 'Ấm áp, gần gũi và khả năng phát triển quan hệ.', career: 'Tốt cho sáng tạo, sản phẩm, chăm sóc và tăng trưởng hữu cơ.', caution: 'Chiều chuộng, lệ thuộc hoặc tiêu hao nguồn lực.', advice: 'Nuôi một điều quan trọng bằng hành động cụ thể mỗi ngày.' },
    { roman: 'IV', name: 'Hoàng Đế', symbol: '♜', keywords: ['cấu trúc', 'quyền hạn', 'ranh giới'], upright: 'Cấu trúc và trách nhiệm tạo nền an toàn.', reversed: 'Kiểm soát quá chặt hoặc thiếu nguyên tắc đang gây căng thẳng.', love: 'Cần thống nhất vai trò và ranh giới.', career: 'Thuận cho quản trị, quyết định, xây quy trình.', caution: 'Độc đoán hoặc né trách nhiệm.', advice: 'Đặt một nguyên tắc rõ và chịu trách nhiệm với nó.' },
    { roman: 'V', name: 'Giáo Hoàng', symbol: '⚜', keywords: ['truyền thống', 'học hỏi', 'giá trị'], upright: 'Kiến thức, cố vấn hoặc một hệ thống giá trị có thể dẫn đường.', reversed: 'Khuôn mẫu cũ không còn phù hợp hoặc bạn đang chống đối chỉ để khác biệt.', love: 'Chủ đề cam kết, gia đình và chuẩn mực được đặt lên bàn.', career: 'Tốt cho đào tạo, chứng chỉ, tổ chức và cố vấn.', caution: 'Tuân theo mà không suy xét.', advice: 'Giữ phần có giá trị và cập nhật phần đã lỗi thời.' },
    { roman: 'VI', name: 'Những Người Yêu', symbol: '♡', keywords: ['lựa chọn', 'hòa hợp', 'cam kết'], upright: 'Một lựa chọn cần sự thống nhất giữa giá trị, cảm xúc và hành động.', reversed: 'Lệch giá trị, thiếu trung thực hoặc né quyết định.', love: 'Sự hấp dẫn mạnh nhưng cần đối thoại về lựa chọn và cam kết.', career: 'Đứng trước hợp tác hoặc quyết định cần phù hợp giá trị.', caution: 'Chọn chỉ vì sợ mất người hoặc cơ hội.', advice: 'Hỏi lựa chọn nào khiến bạn nhất quán hơn.' },
    { roman: 'VII', name: 'Cỗ Xe', symbol: '✧', keywords: ['ý chí', 'tiến lên', 'điều hướng'], upright: 'Mục tiêu rõ giúp các lực kéo khác nhau cùng hướng.', reversed: 'Vội vàng, cạnh tranh hoặc mất kiểm soát nhịp tiến.', love: 'Quan hệ cần cùng hướng, không chỉ cùng cảm xúc.', career: 'Tốt cho tiến độ, thi đấu, di chuyển và chinh phục mục tiêu.', caution: 'Ép tốc độ hoặc thắng bằng mọi giá.', advice: 'Chọn đích và một chỉ số tiến bộ.' },
    { roman: 'VIII', name: 'Sức Mạnh', symbol: '♌', keywords: ['can đảm', 'dịu dàng', 'tự chủ'], upright: 'Sự bình tĩnh và lòng trắc ẩn giúp bạn làm chủ phản ứng.', reversed: 'Tự nghi ngờ, nén cảm xúc hoặc dùng sức quá mức.', love: 'Sự dịu dàng có thể hàn gắn điều đối đầu.', career: 'Kiên trì và lãnh đạo bằng ảnh hưởng hơn ép buộc.', caution: 'Cố mạnh khi thực ra cần nghỉ.', advice: 'Nói rõ nhưng không cần nâng giọng.' },
    { roman: 'IX', name: 'Ẩn Sĩ', symbol: '☄', keywords: ['chiêm nghiệm', 'dẫn đường', 'tĩnh lặng'], upright: 'Lùi khỏi tiếng ồn để tìm điều thật sự thiết yếu.', reversed: 'Cô lập hoặc suy nghĩ vòng tròn đang làm ánh sáng nhỏ lại.', love: 'Cần khoảng riêng và cuộc trò chuyện thành thật sau đó.', career: 'Tốt cho nghiên cứu, chuyên môn và định hướng dài hạn.', caution: 'Rút lui quá lâu hoặc từ chối hỗ trợ.', advice: 'Ở một mình có mục đích rồi chia sẻ kết luận.' },
    { roman: 'X', name: 'Bánh Xe Số Phận', symbol: '◌', keywords: ['chu kỳ', 'thay đổi', 'cơ hội'], upright: 'Chu kỳ đang chuyển; cách phản ứng quan trọng hơn việc kiểm soát mọi biến số.', reversed: 'Khuôn mẫu cũ đang lặp lại hoặc bạn đang chống lại điều cần đổi.', love: 'Mối quan hệ bước vào giai đoạn thay đổi.', career: 'Cơ hội hoặc biến động ngoài kế hoạch.', caution: 'Đặt cược mọi thứ vào “may mắn”.', advice: 'Chuẩn bị phương án cho cả cơ hội lẫn gián đoạn.' },
    { roman: 'XI', name: 'Công Lý', symbol: '⚖', keywords: ['sự thật', 'hệ quả', 'cân bằng'], upright: 'Dữ kiện, trách nhiệm và công bằng cần được đặt lên trước.', reversed: 'Thiên kiến, né hệ quả hoặc tiêu chuẩn kép.', love: 'Cần một cuộc đối thoại công bằng và rõ thỏa thuận.', career: 'Hợp đồng, đánh giá hoặc quyết định chính thức được nhấn mạnh.', caution: 'Ký kết khi chưa đọc kỹ.', advice: 'Tách sự kiện khỏi diễn giải trước khi quyết định.' },
    { roman: 'XII', name: 'Người Treo Ngược', symbol: '▽', keywords: ['tạm dừng', 'góc nhìn mới', 'buông'], upright: 'Dừng lại có thể mở ra một góc nhìn mà cố gắng thêm không tạo được.', reversed: 'Trì hoãn không còn mang lại hiểu biết.', love: 'Cần nhìn quan hệ từ vị trí của người kia.', career: 'Tạm hoãn, chờ dữ kiện hoặc đổi cách tiếp cận.', caution: 'Hy sinh vô hạn hoặc mắc kẹt trong chờ đợi.', advice: 'Đặt thời hạn cho giai đoạn tạm dừng.' },
    { roman: 'XIII', name: 'Cái Chết', symbol: '♏', keywords: ['kết thúc', 'chuyển hóa', 'tái sinh'], upright: 'Một hình thức cũ cần kết thúc để sự tập trung và nguồn lực được giải phóng.', reversed: 'Bám giữ khiến quá trình chuyển tiếp kéo dài.', love: 'Quan hệ cần thay đổi sâu hoặc chấm dứt khuôn mẫu cũ.', career: 'Chuyển vai trò, đóng dự án hoặc tái cấu trúc.', caution: 'Đây không phải dự báo cái chết thể chất.', advice: 'Gọi tên điều đã không còn phù hợp và khép lại bằng một hành động rõ ràng.' },
    { roman: 'XIV', name: 'Tiết Chế', symbol: '⚗', keywords: ['điều hòa', 'hòa trộn', 'hồi phục'], upright: 'Tiến bộ đến từ điều chỉnh liều lượng và nhịp độ.', reversed: 'Quá đà hoặc hai phần đời sống đang xung đột.', love: 'Tốt cho hòa giải và xây nhịp chung.', career: 'Ghép kỹ năng, đội nhóm hoặc quy trình để tạo phương án mới.', caution: 'Cực đoan và thiếu kiên nhẫn.', advice: 'Giảm một thứ, tăng một thứ và theo dõi phản hồi.' },
    { roman: 'XV', name: 'Ác Quỷ', symbol: '♑', keywords: ['ràng buộc', 'ham muốn', 'mặt khuất'], upright: 'Một ham muốn, nỗi sợ hoặc quan hệ quyền lực cần được nhìn thẳng.', reversed: 'Bạn bắt đầu nhận ra dây trói và có cơ hội tháo nó.', love: 'Sức hút mạnh nhưng cần kiểm tra phụ thuộc, kiểm soát và sự đồng thuận.', career: 'Áp lực vật chất, môi trường độc hại hoặc tham vọng quá mức.', caution: 'Không bình thường hóa lạm dụng hoặc nghiện.', advice: 'Gọi tên cái giá thật sự của điều đang giữ bạn.' },
    { roman: 'XVI', name: 'Tòa Tháp', symbol: 'ϟ', keywords: ['đổ vỡ', 'sự thật', 'giải phóng'], upright: 'Một cấu trúc không bền có thể bị phá vỡ để lộ sự thật.', reversed: 'Bạn cảm thấy biến động kéo dài hoặc đang né thay đổi cần thiết.', love: 'Sự thật bất ngờ đòi hỏi phản ứng bình tĩnh.', career: 'Kế hoạch, tổ chức hoặc niềm tin nghề nghiệp cần tái cấu trúc.', caution: 'Không dùng lá này để dự đoán tai nạn chắc chắn.', advice: 'Ưu tiên an toàn thực tế và xử lý từng việc một.' },
    { roman: 'XVII', name: 'Ngôi Sao', symbol: '✶', keywords: ['hy vọng', 'phục hồi', 'định hướng'], upright: 'Sau giai đoạn khó, niềm tin và phương hướng đang trở lại.', reversed: 'Bạn có thể mất kết nối với hy vọng hoặc so sánh quá nhiều.', love: 'Sự chân thành và nỗ lực cải thiện tạo ra cơ hội mới.', career: 'Tốt cho tầm nhìn, thương hiệu, cộng đồng và dự án có ý nghĩa.', caution: 'Hy vọng mà thiếu kế hoạch.', advice: 'Chọn một tín hiệu tiến bộ nhỏ và nuôi nó.' },
    { roman: 'XVIII', name: 'Mặt Trăng', symbol: '☾', keywords: ['mơ hồ', 'tiềm thức', 'nhạy cảm'], upright: 'Cảm xúc và thông tin chưa rõ; hãy đi chậm và kiểm chứng.', reversed: 'Sương mù bắt đầu tan hoặc nỗi sợ đang bị phóng đại.', love: 'Tránh suy diễn; hỏi trực tiếp.', career: 'Đề phòng thông tin thiếu, chính trị ngầm hoặc mục tiêu mơ hồ.', caution: 'Không quyết định lớn chỉ từ cảm giác bất an.', advice: 'Tách điều biết chắc, điều đoán và điều sợ.' },
    { roman: 'XIX', name: 'Mặt Trời', symbol: '☉', keywords: ['sáng rõ', 'sức sống', 'thành công'], upright: 'Sự sáng rõ, niềm vui và điều kiện thuận lợi để tiến lên.', reversed: 'Niềm vui bị trì hoãn hoặc bạn đang ép mình phải tích cực.', love: 'Cởi mở, vui vẻ và khả năng làm rõ quan hệ.', career: 'Thuận cho công nhận, ra mắt, trình bày và kết quả.', caution: 'Tự tin quá mức hoặc bỏ qua chi tiết.', advice: 'Chia sẻ thành quả và kiểm tra phần còn thiếu.' },
    { roman: 'XX', name: 'Phán Xét', symbol: '♫', keywords: ['thức tỉnh', 'đánh giá', 'lời gọi'], upright: 'Một lời gọi hoặc sự thật cũ quay lại để được quyết định dứt khoát.', reversed: 'Tự phán xét hoặc sợ trả lời điều mình biết rõ.', love: 'Cơ hội tha thứ, đối thoại hoặc quyết định cuối cùng.', career: 'Đánh giá lại hướng nghề nghiệp và tiếng gọi dài hạn.', caution: 'Lặp lỗi vì không rút kinh nghiệm.', advice: 'Đánh giá bằng dữ kiện và giá trị hiện tại, không chỉ quá khứ.' },
    { roman: 'XXI', name: 'Thế Giới', symbol: '⊕', keywords: ['hoàn thành', 'tổng hợp', 'mở rộng'], upright: 'Một chu kỳ đã đủ chín để hoàn tất và mở cấp độ mới.', reversed: 'Thiếu một bước cuối hoặc cảm giác chưa khép lại.', love: 'Quan hệ đạt mốc trưởng thành hoặc cần quyết định trọn vẹn.', career: 'Hoàn thành dự án, mở thị trường hoặc bước ra phạm vi lớn hơn.', caution: 'Không kéo dài chỉ vì sợ giai đoạn kế tiếp.', advice: 'Hoàn tất, ghi nhận bài học và chọn chân trời mới.' }
  ];

  const tarotSuits = {
    wands: { name: 'Gậy', symbol: '🜂', element: 'Lửa', theme: 'động lực, sáng tạo và hành động', love: 'sức hút, chủ động và nhịp phát triển', career: 'tham vọng, dự án và khả năng dẫn dắt', money: 'nguồn thu từ sáng kiến nhưng dễ biến động', caution: 'nóng vội, kiệt sức hoặc tranh giành' },
    cups: { name: 'Cốc', symbol: '🜄', element: 'Nước', theme: 'cảm xúc, kết nối và trực giác', love: 'tình cảm, sự thân mật và khả năng đón nhận', career: 'môi trường, quan hệ và mức độ phù hợp cảm xúc', money: 'chi tiêu theo cảm xúc hoặc nguồn lực từ quan hệ', caution: 'lý tưởng hóa, né thực tế hoặc phụ thuộc' },
    swords: { name: 'Kiếm', symbol: '🜁', element: 'Khí', theme: 'tư duy, sự thật và xung đột', love: 'giao tiếp, ranh giới và điều cần nói thẳng', career: 'quyết định, chiến lược, cạnh tranh và dữ kiện', money: 'hợp đồng, rủi ro và lựa chọn cần phân tích', caution: 'lo âu, lời nói sắc hoặc đối đầu' },
    pentacles: { name: 'Tiền', symbol: '🜃', element: 'Đất', theme: 'công việc, tài chính và nền tảng vật chất', love: 'sự ổn định, chăm sóc thực tế và kế hoạch chung', career: 'kỹ năng, thu nhập, tài sản và kết quả hữu hình', money: 'tích lũy, đầu tư và quản trị nguồn lực', caution: 'trì trệ, quá thực dụng hoặc bám giữ' }
  };

  const tarotRanks = [
    { value: 1, label: 'Át', roman: 'A', upright: 'một hạt giống mới và cơ hội chưa định hình', reversed: 'khởi đầu bị chặn, thiếu động lực hoặc cơ hội chưa chín', advice: 'bắt đầu bằng bước nhỏ và kiểm tra nền tảng' },
    { value: 2, label: 'Hai', roman: 'II', upright: 'sự cân bằng, lựa chọn và hai lực cần phối hợp', reversed: 'do dự, thiếu cân bằng hoặc né tránh lựa chọn', advice: 'đặt tiêu chí quyết định rõ' },
    { value: 3, label: 'Ba', roman: 'III', upright: 'phát triển ban đầu, hợp tác và tín hiệu tiến bộ', reversed: 'phối hợp kém hoặc kết quả chưa như mong đợi', advice: 'điều chỉnh cách làm việc với người khác' },
    { value: 4, label: 'Bốn', roman: 'IV', upright: 'ổn định, bảo vệ và một khoảng dừng để củng cố', reversed: 'mắc kẹt, thiếu an toàn hoặc cấu trúc quá chặt', advice: 'xem nền tảng nào cần giữ, nền tảng nào cần mở' },
    { value: 5, label: 'Năm', roman: 'V', upright: 'xung đột, thay đổi và bài kiểm tra khả năng thích nghi', reversed: 'căng thẳng được tháo hoặc xung đột bị né tránh', advice: 'xử lý nguyên nhân thay vì thắng tranh luận' },
    { value: 6, label: 'Sáu', roman: 'VI', upright: 'điều hòa, hỗ trợ và bước chuyển sang trạng thái dễ thở hơn', reversed: 'quá khứ kéo lại hoặc sự hỗ trợ không cân bằng', advice: 'nhận giúp đỡ nhưng giữ quyền chủ động' },
    { value: 7, label: 'Bảy', roman: 'VII', upright: 'đánh giá, chiến lược và kiên trì trước thử thách', reversed: 'nghi ngờ, thiếu kế hoạch hoặc rút lui quá sớm', advice: 'kiểm tra tiến bộ bằng dữ kiện' },
    { value: 8, label: 'Tám', roman: 'VIII', upright: 'chuyển động, kỹ năng và nhịp tiến nhanh hoặc đều', reversed: 'trì hoãn, quá tải hoặc hành động thiếu phối hợp', advice: 'giảm việc thừa và tập trung vào nhịp bền' },
    { value: 9, label: 'Chín', roman: 'IX', upright: 'gần hoàn thành, trưởng thành và cần bảo vệ thành quả', reversed: 'mệt mỏi, phòng thủ hoặc không nhận ra mình đã đi xa', advice: 'nghỉ đủ trước bước cuối' },
    { value: 10, label: 'Mười', roman: 'X', upright: 'đỉnh chu kỳ, kết quả đầy đủ và chuyển sang vòng mới', reversed: 'gánh nặng, dư thừa hoặc chu kỳ kéo dài quá mức', advice: 'hoàn tất và phân bổ lại nguồn lực' },
    { value: 11, label: 'Tiểu Đồng', roman: 'P', upright: 'tin tức, tò mò và cách tiếp cận của người đang học', reversed: 'thiếu kinh nghiệm, tin đồn hoặc nhiệt tình không có nền', advice: 'hỏi, học và xác minh trước khi hành động' },
    { value: 12, label: 'Hiệp Sĩ', roman: 'Kn', upright: 'động lực mạnh và cách theo đuổi mục tiêu trực tiếp', reversed: 'cực đoan, vội vàng hoặc mất hướng', advice: 'điều chỉnh tốc độ để không bỏ qua hệ quả' },
    { value: 13, label: 'Nữ Hoàng', roman: 'Q', upright: 'năng lực làm chủ từ bên trong, trực giác và sự chín chắn', reversed: 'mất cân bằng nội tâm hoặc dùng năng lực để kiểm soát', advice: 'ổn định bên trong trước khi dẫn dắt tình huống' },
    { value: 14, label: 'Vua', roman: 'K', upright: 'quyền làm chủ, chiến lược và trách nhiệm với lĩnh vực của mình', reversed: 'lạm quyền, cứng nhắc hoặc thiếu trách nhiệm', advice: 'dẫn dắt bằng tiêu chuẩn rõ và trách nhiệm' }
  ];

  const houseMeanings = [
    'Bản thân, hình ảnh, cách bắt đầu và cách bạn xuất hiện.',
    'Tiền bạc, tài sản, giá trị cá nhân và cảm giác đủ.',
    'Giao tiếp, học cơ bản, anh chị em, môi trường gần.',
    'Gia đình, gốc rễ, nhà ở và đời sống riêng.',
    'Tình yêu lãng mạn, sáng tạo, niềm vui và con cái.',
    'Công việc hằng ngày, thói quen, phục vụ và chăm sóc cơ thể.',
    'Quan hệ một-một, hôn nhân, đối tác và hợp đồng.',
    'Tài chính chung, thân mật, khủng hoảng và chuyển hóa.',
    'Học cao, du lịch xa, niềm tin, luật và thế giới quan.',
    'Sự nghiệp, danh tiếng, mục tiêu xã hội và trách nhiệm.',
    'Bạn bè, cộng đồng, mạng lưới và tầm nhìn tương lai.',
    'Nội tâm, nghỉ ngơi, điều chưa ý thức và sự khép chu kỳ.'
  ];

  const planetInfo = {
    Sun: { vi: 'Mặt Trời', glyph: '☉', function: 'bản sắc, sức sống và cách muốn tỏa sáng' },
    Moon: { vi: 'Mặt Trăng', glyph: '☾', function: 'nhu cầu cảm xúc, phản xạ và cảm giác an toàn' },
    Mercury: { vi: 'Sao Thủy', glyph: '☿', function: 'tư duy, học hỏi và giao tiếp' },
    Venus: { vi: 'Sao Kim', glyph: '♀', function: 'tình yêu, giá trị, thẩm mỹ và cách thu hút' },
    Mars: { vi: 'Sao Hỏa', glyph: '♂', function: 'động lực, ham muốn, cạnh tranh và hành động' },
    Jupiter: { vi: 'Sao Mộc', glyph: '♃', function: 'mở rộng, niềm tin, cơ hội và học hỏi' },
    Saturn: { vi: 'Sao Thổ', glyph: '♄', function: 'kỷ luật, giới hạn, trách nhiệm và bài học dài hạn' },
    Uranus: { vi: 'Thiên Vương', glyph: '♅', function: 'đổi mới, tự do và bước ngoặt bất ngờ' },
    Neptune: { vi: 'Hải Vương', glyph: '♆', function: 'tưởng tượng, lý tưởng, cảm hứng và sự mơ hồ' },
    Pluto: { vi: 'Diêm Vương', glyph: '♇', function: 'quyền lực, khủng hoảng và chuyển hóa sâu' }
  };

  const aspectTypes = [
    { name: 'Đồng vị', angle: 0, orb: 8, glyph: '☌', tone: 'intense', meaning: 'hai chủ đề tác động đồng thời, mạnh và khó tách riêng' },
    { name: 'Lục hợp', angle: 60, orb: 5, glyph: '⚹', tone: 'support', meaning: 'cơ hội hợp tác cần được chủ động sử dụng' },
    { name: 'Vuông', angle: 90, orb: 7, glyph: '□', tone: 'challenge', meaning: 'ma sát tạo áp lực phát triển và đòi hỏi điều chỉnh' },
    { name: 'Tam hợp', angle: 120, orb: 7, glyph: '△', tone: 'support', meaning: 'dòng chảy tự nhiên, tài năng hoặc sự hỗ trợ dễ dùng' },
    { name: 'Đối đỉnh', angle: 180, orb: 8, glyph: '☍', tone: 'challenge', meaning: 'hai cực cần được cân bằng qua nhận thức và quan hệ' }
  ];

  window.LW_DATA = {
    zodiacSigns,
    numberProfiles,
    personalYearProfiles,
    challengeProfiles,
    faceTraits,
    majorTarot,
    tarotSuits,
    tarotRanks,
    houseMeanings,
    planetInfo,
    aspectTypes
  };
})();
