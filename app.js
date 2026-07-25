(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const STORAGE_KEY = 'linhwinx-profile-v1';
  const NOTICE_KEY = 'linhwinx-notice-hidden';

  const zodiacSigns = [
    { name: 'Ma Kết', symbol: '♑', start: [12, 22], end: [1, 19], element: 'Đất', mode: 'Tiên phong', ruler: 'Sao Thổ', keywords: ['kỷ luật', 'bền bỉ', 'trách nhiệm'], reflection: 'Bạn thường tìm sự vững chắc qua cấu trúc và cam kết. Bài học gợi mở là cho phép mình nghỉ ngơi mà không cảm thấy có lỗi.' },
    { name: 'Bảo Bình', symbol: '♒', start: [1, 20], end: [2, 18], element: 'Khí', mode: 'Kiên định', ruler: 'Sao Thiên Vương', keywords: ['độc lập', 'đổi mới', 'cộng đồng'], reflection: 'Bạn dễ nhìn thấy một cách làm khác với số đông. Hãy cân bằng lý tưởng lớn với sự hiện diện trong những mối quan hệ gần gũi.' },
    { name: 'Song Ngư', symbol: '♓', start: [2, 19], end: [3, 20], element: 'Nước', mode: 'Linh hoạt', ruler: 'Sao Hải Vương', keywords: ['trực giác', 'cảm thông', 'tưởng tượng'], reflection: 'Bạn có xu hướng cảm nhận bầu không khí tinh tế quanh mình. Ranh giới lành mạnh giúp lòng trắc ẩn trở thành sức mạnh thay vì sự quá tải.' },
    { name: 'Bạch Dương', symbol: '♈', start: [3, 21], end: [4, 19], element: 'Lửa', mode: 'Tiên phong', ruler: 'Sao Hỏa', keywords: ['khởi đầu', 'dũng khí', 'thẳng thắn'], reflection: 'Năng lượng của bạn thường mạnh nhất khi được bắt đầu điều mới. Một nhịp dừng ngắn trước hành động có thể biến nhiệt huyết thành hiệu quả.' },
    { name: 'Kim Ngưu', symbol: '♉', start: [4, 20], end: [5, 20], element: 'Đất', mode: 'Kiên định', ruler: 'Sao Kim', keywords: ['ổn định', 'cảm nhận', 'kiên trì'], reflection: 'Bạn trân trọng điều có thể chạm, xây và duy trì. Sự linh hoạt đúng lúc giúp bạn bảo vệ giá trị mà không bị mắc kẹt trong thói quen.' },
    { name: 'Song Tử', symbol: '♊', start: [5, 21], end: [6, 20], element: 'Khí', mode: 'Linh hoạt', ruler: 'Sao Thủy', keywords: ['giao tiếp', 'tò mò', 'kết nối'], reflection: 'Bạn phát triển qua câu hỏi, thông tin và trao đổi. Chọn một vài điều thật sự quan trọng sẽ giúp trí óc nhanh nhạy tạo ra chiều sâu.' },
    { name: 'Cự Giải', symbol: '♋', start: [6, 21], end: [7, 22], element: 'Nước', mode: 'Tiên phong', ruler: 'Mặt Trăng', keywords: ['nuôi dưỡng', 'ký ức', 'an toàn'], reflection: 'Bạn thường nhận ra nhu cầu cảm xúc của người khác. Hãy dành cho mình sự chăm sóc mà bạn dễ dàng trao cho mọi người.' },
    { name: 'Sư Tử', symbol: '♌', start: [7, 23], end: [8, 22], element: 'Lửa', mode: 'Kiên định', ruler: 'Mặt Trời', keywords: ['sáng tạo', 'ấm áp', 'biểu đạt'], reflection: 'Bạn tỏa sáng khi được sống thật với niềm vui và khả năng sáng tạo. Sự tự tin bền vững đến từ giá trị nội tại, không chỉ từ sự công nhận.' },
    { name: 'Xử Nữ', symbol: '♍', start: [8, 23], end: [9, 22], element: 'Đất', mode: 'Linh hoạt', ruler: 'Sao Thủy', keywords: ['tinh chỉnh', 'phục vụ', 'thực tế'], reflection: 'Bạn nhìn thấy chi tiết có thể được cải thiện. Hãy nhớ rằng hoàn thành với sự tử tế đôi khi giá trị hơn việc theo đuổi sự hoàn hảo.' },
    { name: 'Thiên Bình', symbol: '♎', start: [9, 23], end: [10, 22], element: 'Khí', mode: 'Tiên phong', ruler: 'Sao Kim', keywords: ['cân bằng', 'hợp tác', 'thẩm mỹ'], reflection: 'Bạn thường tìm điểm hài hòa giữa nhiều phía. Sự cân bằng thật sự bắt đầu khi tiếng nói của chính bạn cũng được đặt lên bàn cân.' },
    { name: 'Bọ Cạp', symbol: '♏', start: [10, 23], end: [11, 21], element: 'Nước', mode: 'Kiên định', ruler: 'Sao Diêm Vương', keywords: ['chiều sâu', 'chuyển hóa', 'tập trung'], reflection: 'Bạn có khả năng đi sâu vào điều người khác thường né tránh. Sức mạnh tăng lên khi sự kiểm soát được thay bằng niềm tin có chọn lọc.' },
    { name: 'Nhân Mã', symbol: '♐', start: [11, 22], end: [12, 21], element: 'Lửa', mode: 'Linh hoạt', ruler: 'Sao Mộc', keywords: ['khám phá', 'ý nghĩa', 'lạc quan'], reflection: 'Bạn được tiếp thêm năng lượng bởi chân trời mới và những câu hỏi lớn. Hãy để tự do đi cùng trách nhiệm với lời hứa đã trao.' }
  ];

  const numberMeanings = {
    1: { title: 'Người khởi xướng', text: 'Năng lượng độc lập, chủ động và dám mở đường. Điểm cân bằng là lắng nghe, hợp tác và không biến tự lực thành cô lập.' },
    2: { title: 'Người kết nối', text: 'Tinh tế, biết phối hợp và cảm nhận sắc thái giữa người với người. Điểm cân bằng là nói rõ nhu cầu thay vì luôn nhường phần mình.' },
    3: { title: 'Người biểu đạt', text: 'Giàu ý tưởng, ngôn ngữ và năng lực truyền cảm hứng. Điểm cân bằng là kỷ luật để tài năng không bị phân tán.' },
    4: { title: 'Người kiến tạo', text: 'Thực tế, có hệ thống và đáng tin cậy. Điểm cân bằng là chừa khoảng trống cho thử nghiệm và thay đổi.' },
    5: { title: 'Người khám phá', text: 'Yêu tự do, trải nghiệm và thích nghi nhanh. Điểm cân bằng là chọn một hướng đủ lâu để kinh nghiệm trở thành năng lực.' },
    6: { title: 'Người nuôi dưỡng', text: 'Quan tâm, trách nhiệm và hướng về sự hài hòa. Điểm cân bằng là không gánh thay điều thuộc trách nhiệm của người khác.' },
    7: { title: 'Người tìm hiểu', text: 'Suy tư, phân tích và tìm kiếm chiều sâu. Điểm cân bằng là chia sẻ thế giới nội tâm thay vì chỉ quan sát từ xa.' },
    8: { title: 'Người điều hành', text: 'Tổ chức, định hướng kết quả và hiểu giá trị nguồn lực. Điểm cân bằng là để thành tựu phục vụ giá trị, không trở thành thước đo duy nhất.' },
    9: { title: 'Người nhân văn', text: 'Tầm nhìn rộng, cảm thông và khả năng khép lại chu kỳ. Điểm cân bằng là giúp đỡ có giới hạn và buông điều đã hoàn thành.' },
    11: { title: 'Người truyền cảm hứng', text: 'Trực giác mạnh, nhạy cảm và có khả năng làm sáng một ý tưởng lớn. Điểm cân bằng là biến cảm hứng thành nhịp sống ổn định.' },
    22: { title: 'Người xây tầm nhìn', text: 'Kết hợp lý tưởng lớn với khả năng tạo hệ thống thực tế. Điểm cân bằng là chia mục tiêu lớn thành bước nhỏ, tránh gánh quá nhiều.' },
    33: { title: 'Người phụng sự', text: 'Năng lượng chăm sóc, chữa lành bằng sự hiện diện và trách nhiệm cộng đồng. Điểm cân bằng là tự nuôi dưỡng trước khi cho đi.' }
  };

  const tarotDeck = [
    ['0', 'Kẻ Khờ', '✦', 'khởi đầu, tự do, niềm tin', 'Một cánh cửa mới đang mở. Hãy bước đi với sự tò mò, nhưng vẫn quan sát mặt đất dưới chân.', 'Sự bốc đồng hoặc nỗi sợ bắt đầu đang che khuất cơ hội. Hãy kiểm tra điều gì thật sự giữ bạn lại.', 'Cho phép mình thử một bước nhỏ mà chưa cần biết toàn bộ hành trình.'],
    ['I', 'Nhà Ảo Thuật', '☿', 'ý chí, kỹ năng, hiện thực hóa', 'Bạn đang có nhiều công cụ hơn mình tưởng. Sự tập trung sẽ biến ý tưởng thành hành động có hình dạng.', 'Năng lượng bị phân tán hoặc lời nói chưa đi cùng hành động. Hãy thu gọn mục tiêu và dùng nguồn lực minh bạch.', 'Chọn một việc cụ thể và thực hiện bằng những gì đang có.'],
    ['II', 'Nữ Tư Tế', '☾', 'trực giác, im lặng, chiều sâu', 'Không phải câu trả lời nào cũng cần được ép xuất hiện. Một khoảng lặng sẽ làm rõ điều trực giác đang nhắc.', 'Bạn có thể đang bỏ qua tín hiệu bên trong hoặc giữ quá nhiều điều không nói. Hãy phân biệt trực giác với lo âu.', 'Viết xuống cảm nhận đầu tiên trước khi phân tích.'],
    ['III', 'Hoàng Hậu', '♀', 'nuôi dưỡng, sáng tạo, phong phú', 'Điều bạn chăm sóc đều đặn có khả năng nở hoa. Hãy ưu tiên sự đủ đầy, cơ thể và sức sáng tạo.', 'Cho đi quá mức hoặc bỏ quên nhu cầu của bản thân có thể làm cạn nguồn. Hãy tái lập nhịp nghỉ và nhận.', 'Nuôi dưỡng một ý tưởng hoặc mối quan hệ bằng hành động thiết thực.'],
    ['IV', 'Hoàng Đế', '♜', 'cấu trúc, quyền hạn, ranh giới', 'Sự rõ ràng về vai trò và nguyên tắc sẽ tạo an toàn. Đây là lúc xây khung cho điều bạn muốn duy trì.', 'Kiểm soát quá chặt hoặc thiếu cấu trúc đều tạo căng thẳng. Hãy dùng quyền hạn với trách nhiệm.', 'Đặt một ranh giới hoặc quy trình rõ ràng.'],
    ['V', 'Giáo Hoàng', '⚜', 'truyền thống, học hỏi, giá trị', 'Một hệ thống kiến thức hoặc người cố vấn có thể giúp bạn tiến xa hơn. Hãy xem lại giá trị cốt lõi.', 'Bạn có thể đang tuân theo khuôn mẫu không còn phù hợp hoặc chống đối chỉ để khác biệt.', 'Giữ điều có giá trị, nhưng đặt câu hỏi với phần đã lỗi thời.'],
    ['VI', 'Những Người Yêu', '♡', 'lựa chọn, hòa hợp, cam kết', 'Một lựa chọn quan trọng cần sự đồng thuận giữa trái tim, lý trí và giá trị. Kết nối sâu bắt đầu từ sự thành thật.', 'Sự lệch giá trị hoặc né tránh quyết định đang làm mối liên hệ mất cân bằng.', 'Hỏi: lựa chọn nào khiến lời nói và hành động của mình nhất quán hơn?'],
    ['VII', 'Cỗ Xe', '✧', 'ý chí, tiến lên, điều hướng', 'Hai lực kéo khác nhau có thể cùng hướng nếu bạn cầm dây cương vững. Tiến bộ đến từ mục tiêu rõ.', 'Vội vàng, cạnh tranh hoặc mất hướng có thể làm tiêu hao năng lượng.', 'Xác định đích đến và một tiêu chí đo tiến bộ.'],
    ['VIII', 'Sức Mạnh', '♌', 'can đảm, dịu dàng, tự chủ', 'Sức mạnh bền nhất không cần phô trương. Kiên nhẫn và lòng trắc ẩn giúp bạn làm chủ phản ứng.', 'Sự tự nghi ngờ hoặc nén cảm xúc quá mức đang làm yếu tiếng nói bên trong.', 'Đối diện điều khó bằng giọng nói bình tĩnh nhưng rõ ràng.'],
    ['IX', 'Ẩn Sĩ', '☄', 'chiêm nghiệm, dẫn đường, cô tĩnh', 'Lùi khỏi tiếng ồn giúp bạn nghe được điều thiết yếu. Sự cô tĩnh có chủ đích có thể trở thành ngọn đèn.', 'Cô lập, suy nghĩ vòng tròn hoặc tránh kết nối có thể làm ánh sáng nhỏ lại.', 'Dành thời gian một mình, rồi chia sẻ một kết luận với người đáng tin.'],
    ['X', 'Bánh Xe Số Phận', '◌', 'chu kỳ, thay đổi, cơ hội', 'Chu kỳ đang chuyển. Bạn không kiểm soát mọi biến số, nhưng có thể chọn cách đáp lại.', 'Sự lặp lại một mô thức cũ hoặc chống lại thay đổi đang kéo dài cảm giác mắc kẹt.', 'Nhận diện điều đang kết thúc và chuẩn bị cho bước chuyển tiếp.'],
    ['XI', 'Công Lý', '⚖', 'sự thật, hệ quả, cân bằng', 'Quyết định sáng rõ cần dữ kiện, trách nhiệm và sự công bằng với tất cả các bên.', 'Thiên kiến, né tránh hệ quả hoặc tiêu chuẩn kép cần được nhìn lại.', 'Tách sự kiện khỏi diễn giải trước khi kết luận.'],
    ['XII', 'Người Treo Ngược', '♢', 'tạm dừng, góc nhìn, buông', 'Một khoảng dừng tự nguyện có thể đổi toàn bộ góc nhìn. Không hành động ngay cũng có thể là lựa chọn khôn ngoan.', 'Trì hoãn không mục đích hoặc hy sinh quá mức đang giữ bạn ở trạng thái lơ lửng.', 'Đổi câu hỏi từ “làm sao ép nó xảy ra?” sang “mình chưa nhìn thấy điều gì?”.'],
    ['XIII', 'Chuyển Hóa', '✤', 'kết thúc, thay da, tái sinh', 'Một hình thức cũ cần khép lại để năng lượng được giải phóng. Đây là lá của chuyển đổi, không phải lời báo họa.', 'Bám giữ điều đã hết vai trò hoặc sợ mất mát đang cản quá trình đổi mới.', 'Chọn một điều nhỏ để kết thúc gọn gàng trong hôm nay.'],
    ['XIV', 'Tiết Chế', '⚗', 'điều hòa, chữa lành, phối hợp', 'Hai yếu tố tưởng như đối lập có thể tạo thành công thức mới. Tiến chậm và đều có lợi hơn cực đoan.', 'Nhịp sống mất cân bằng hoặc cố trộn những điều chưa sẵn sàng.', 'Điều chỉnh liều lượng: bớt một thứ và thêm một thứ.'],
    ['XV', 'Bóng Tối', '♑', 'ràng buộc, ham muốn, nhận thức', 'Hãy nhìn thẳng vào điều đang trao cho bạn khoái cảm ngắn hạn nhưng lấy đi tự do dài hạn.', 'Bạn bắt đầu thấy sợi dây có thể tháo được. Nhận thức là bước đầu của tự do.', 'Gọi tên một thói quen hoặc thỏa thuận đang làm bạn nhỏ lại.'],
    ['XVI', 'Tòa Tháp', 'ϟ', 'đột phá, sự thật, tái cấu trúc', 'Một cấu trúc thiếu nền vững có thể bị lay chuyển. Sự thật khó chịu cũng mở đường cho nền móng chân thật hơn.', 'Bạn đang tránh một thay đổi cần thiết hoặc vừa đi qua cú sốc và cần tái ổn định.', 'Ưu tiên an toàn, sự thật và việc xây lại từng phần.'],
    ['XVII', 'Ngôi Sao', '★', 'hy vọng, trong trẻo, định hướng', 'Sau giai đoạn nặng nề, một cảm giác trong trẻo đang trở lại. Hãy nuôi hy vọng bằng hành động nhỏ.', 'Mất niềm tin hoặc so sánh khiến ánh sáng cá nhân bị che mờ.', 'Làm một việc giúp bạn nhớ lại mình đang hướng về điều gì.'],
    ['XVIII', 'Mặt Trăng', '☽', 'mơ, bất định, tiềm thức', 'Không gian hiện tại có nhiều lớp cảm xúc và tín hiệu chưa rõ. Hãy đi chậm, kiểm chứng và tôn trọng trực giác.', 'Sương mù bắt đầu tan hoặc nỗi sợ đang được phóng đại bởi giả định.', 'Đừng quyết định chỉ dựa trên một cảm giác chưa được kiểm chứng.'],
    ['XIX', 'Mặt Trời', '☉', 'sáng rõ, sinh lực, niềm vui', 'Sự cởi mở và chân thành giúp mọi thứ trở nên dễ hiểu hơn. Hãy cho phép mình ghi nhận tiến bộ.', 'Niềm vui bị trì hoãn, kỳ vọng quá cao hoặc nhu cầu được công nhận đang che ánh sáng.', 'Chia sẻ một thành quả và tận hưởng nó mà không tự hạ thấp.'],
    ['XX', 'Thức Tỉnh', '♬', 'gọi tên, đánh giá, hồi đáp', 'Bạn đang được mời nhìn lại hành trình bằng sự trung thực và lựa chọn một cách sống phù hợp hơn.', 'Tự phán xét quá mức hoặc né tiếng gọi thay đổi khiến quá khứ tiếp tục chi phối.', 'Phân biệt bài học cần giữ với cảm giác tội lỗi cần buông.'],
    ['XXI', 'Thế Giới', '⊕', 'hoàn tất, tích hợp, mở rộng', 'Một chu kỳ đã đủ đầy để được ghi nhận. Điều bạn học được có thể trở thành nền cho chương tiếp theo.', 'Thiếu một bước khép lại hoặc cảm giác “chưa đủ” khiến thành quả chưa được tích hợp.', 'Hoàn tất, tổng kết và đánh dấu cột mốc trước khi bắt đầu điều mới.']
  ].map(([roman, name, symbol, keywords, upright, reversed, advice], index) => ({ index, roman, name, symbol, keywords, upright, reversed, advice }));

  const faceTraits = {
    shape: {
      oval: ['Khuôn mặt trái xoan', 'Trong cách diễn giải dân gian, đường nét cân đối thường được liên hệ với khả năng dung hòa và thích ứng. Hãy tự hỏi sự linh hoạt của bạn đang phục vụ điều gì.'],
      round: ['Khuôn mặt tròn', 'Thường được gắn với vẻ gần gũi và nhu cầu kết nối. Góc nhìn chiêm nghiệm là cân bằng sự thân thiện với ranh giới cá nhân.'],
      square: ['Khuôn mặt vuông', 'Thường được liên tưởng tới tính trực diện và nền tảng vững. Hãy quan sát lúc nào sự kiên định hữu ích và lúc nào cần mềm hơn.'],
      long: ['Khuôn mặt dài', 'Trong mô tả truyền thống, dáng dài hay được gắn với chiều sâu suy nghĩ. Hãy chú ý để suy tư không biến thành quá tải.'],
      heart: ['Khuôn mặt trái tim', 'Thường được liên hệ với sự biểu đạt, nhạy cảm và sức hút. Câu hỏi gợi mở là bạn đang bảo vệ phần mềm mại của mình ra sao.']
    },
    forehead: {
      broad: ['Trán rộng, thoáng', 'Dân gian thường liên hệ với khuynh hướng nhìn rộng và thích lập kế hoạch. Hãy biến ý tưởng lớn thành bước nhỏ có thể làm ngay.'],
      balanced: ['Trán cân đối', 'Được xem như biểu tượng của sự điều hòa giữa quan sát và hành động. Hãy xem quyết định gần đây có đủ cả dữ kiện lẫn cảm nhận chưa.'],
      low: ['Trán thấp, gọn', 'Thường được diễn giải là thiên về phản ứng thực tế và trực tiếp. Điểm gợi mở là tạo thêm khoảng dừng trước lựa chọn quan trọng.']
    },
    eyes: {
      bright: ['Ánh mắt sáng, linh hoạt', 'Hay được gắn với sự tò mò và phản ứng nhanh. Hãy chọn lọc tín hiệu để năng lượng không bị phân tán.'],
      calm: ['Ánh mắt điềm tĩnh', 'Thường biểu tượng cho khả năng giữ nhịp và quan sát. Hãy bảo đảm sự bình tĩnh không che đi nhu cầu cần được nói ra.'],
      deep: ['Ánh mắt sâu, trầm', 'Dân gian thường liên hệ với nội tâm mạnh và khả năng nhìn dưới bề mặt. Hãy chia sẻ vừa đủ để người khác không phải đoán.']
    },
    nose: {
      straight: ['Mũi thẳng, cân đối', 'Thường được gắn với tính rõ ràng và định hướng. Câu hỏi gợi mở là mục tiêu hiện tại có phản ánh giá trị thật của bạn không.'],
      soft: ['Đầu mũi mềm, tròn', 'Hay được liên hệ với sự ấm áp và cảm nhận đời sống. Hãy cho phép mình tận hưởng nhưng vẫn giữ nguyên tắc cần thiết.'],
      prominent: ['Sống mũi nổi bật', 'Trong biểu tượng dân gian, nét nổi bật thường gắn với ý chí và hiện diện mạnh. Hãy dùng sự quyết đoán cùng khả năng lắng nghe.']
    },
    mouth: {
      up: ['Khóe miệng hơi hướng lên', 'Thường được cảm nhận là cởi mở và mang năng lượng khích lệ. Hãy để sự tích cực đi cùng tính chân thật.'],
      balanced: ['Khóe miệng cân bằng', 'Gợi hình ảnh tiết chế trong biểu đạt. Hãy kiểm tra xem bạn có đang giữ lại điều cần nói rõ hay không.'],
      firm: ['Nét miệng rõ, khép chắc', 'Dân gian hay gắn với sự kín đáo và quyết tâm. Điểm cân bằng là để người đáng tin nhìn thấy phần dễ tổn thương.']
    },
    chin: {
      rounded: ['Cằm tròn', 'Thường được liên hệ với sự mềm mại và thiên hướng hòa hợp. Hãy giữ sự tử tế nhưng không bỏ qua giới hạn.'],
      defined: ['Cằm rõ nét', 'Hay được xem là biểu tượng của quyết tâm và sức bền. Hãy cân nhắc khi nào nên bền bỉ, khi nào nên đổi hướng.'],
      pointed: ['Cằm thon, nhọn', 'Trong cách đọc truyền thống, nét thon thường gắn với tinh tế và nhạy cảm. Hãy tạo nền ổn định cho những cảm nhận nhanh.']
    }
  };

  const planetInfo = [
    ['Sun', 'Mặt Trời', '☉', 'bản sắc và sức sống'],
    ['Moon', 'Mặt Trăng', '☾', 'nhu cầu cảm xúc'],
    ['Mercury', 'Sao Thủy', '☿', 'tư duy và giao tiếp'],
    ['Venus', 'Sao Kim', '♀', 'giá trị và cách kết nối'],
    ['Mars', 'Sao Hỏa', '♂', 'động lực và hành động'],
    ['Jupiter', 'Sao Mộc', '♃', 'mở rộng và niềm tin'],
    ['Saturn', 'Sao Thổ', '♄', 'kỷ luật và bài học'],
    ['Uranus', 'Thiên Vương', '♅', 'đổi mới và tự do'],
    ['Neptune', 'Hải Vương', '♆', 'tưởng tượng và lý tưởng'],
    ['Pluto', 'Diêm Vương', '♇', 'chuyển hóa sâu']
  ];

  function safeStorageGet(key) {
    try { return localStorage.getItem(key); }
    catch { return null; }
  }

  function safeStorageSet(key, value) {
    try { localStorage.setItem(key, value); return true; }
    catch { return false; }
  }

  function safeStorageRemove(key) {
    try { localStorage.removeItem(key); return true; }
    catch { return false; }
  }

  function loadProfile() {
    try { return JSON.parse(safeStorageGet(STORAGE_KEY)) || {}; }
    catch { return {}; }
  }

  function saveProfile(profile) {
    safeStorageSet(STORAGE_KEY, JSON.stringify(profile));
    updateProfileChip(profile);
  }

  function updateProfileChip(profile = loadProfile()) {
    const name = profile.name?.trim() || 'Khách ghé thăm';
    $('#profileName').textContent = name;
    $('#profileInitial').textContent = name.charAt(0).toUpperCase();
    if (profile.date) {
      const sign = getZodiac(new Date(`${profile.date}T12:00:00`));
      $('#profileMeta').textContent = `${sign.symbol} ${sign.name}`;
    } else {
      $('#profileMeta').textContent = 'Chưa có ngày sinh';
    }
  }

  function routeTo(route) {
    const target = $(`#view-${route}`);
    if (!target) return;
    $$('.view').forEach(view => view.classList.toggle('active', view === target));
    $$('[data-route]').forEach(button => button.classList.toggle('active', button.dataset.route === route));
    $('#pageTitle').textContent = target.dataset.title;
    $('#pageEyebrow').textContent = target.dataset.eyebrow;
    document.body.classList.remove('menu-open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', `#${route}`);
  }

  function toast(message) {
    const node = document.createElement('div');
    node.className = 'toast';
    node.textContent = message;
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 2600);
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
  }

  function formatDate(date) {
    return new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
  }

  function getZodiac(date) {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return zodiacSigns.find(sign => {
      const [sm, sd] = sign.start;
      const [em, ed] = sign.end;
      if (sm > em) return (month === sm && day >= sd) || (month === em && day <= ed);
      return (month === sm && day >= sd) || (month === em && day <= ed) || (month > sm && month < em);
    }) || zodiacSigns[0];
  }

  function getCanChi(year) {
    const stems = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
    const branches = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
    const animals = ['Chuột', 'Trâu', 'Hổ', 'Mèo', 'Rồng', 'Rắn', 'Ngựa', 'Dê', 'Khỉ', 'Gà', 'Chó', 'Lợn'];
    const stemElements = ['Mộc', 'Mộc', 'Hỏa', 'Hỏa', 'Thổ', 'Thổ', 'Kim', 'Kim', 'Thủy', 'Thủy'];
    const stemIndex = ((year - 4) % 10 + 10) % 10;
    const branchIndex = ((year - 4) % 12 + 12) % 12;
    return { stem: stems[stemIndex], branch: branches[branchIndex], animal: animals[branchIndex], element: stemElements[stemIndex], label: `${stems[stemIndex]} ${branches[branchIndex]}` };
  }

  function ageAt(date) {
    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    const beforeBirthday = today.getMonth() < date.getMonth() || (today.getMonth() === date.getMonth() && today.getDate() < date.getDate());
    if (beforeBirthday) age -= 1;
    return Math.max(0, age);
  }

  function weekdayName(date) {
    return new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);
  }

  function renderBirth(event) {
    event.preventDefault();
    const name = $('#birthName').value.trim();
    const dateValue = $('#birthDate').value;
    if (!dateValue) return;
    const date = new Date(`${dateValue}T12:00:00`);
    const sign = getZodiac(date);
    const canchi = getCanChi(date.getFullYear());
    const displayName = name || 'Bạn';
    saveProfile({ ...loadProfile(), name, date: dateValue, time: $('#birthTime').value });
    $('#numName').value = name;
    $('#numDate').value = dateValue;
    $('#chartDate').value = dateValue;
    $('#chartTime').value = $('#birthTime').value || '12:00';

    $('#birthResult').classList.remove('empty-state');
    $('#birthResult').innerHTML = `
      <div class="result-hero">
        <div class="big-symbol">${sign.symbol}</div>
        <div><span class="kicker">${escapeHtml(displayName.toUpperCase())}</span><h2>${sign.name}</h2><p>Sinh ${formatDate(date)} · ${weekdayName(date)}</p></div>
      </div>
      <div class="metric-grid">
        <div class="metric"><small>NGUYÊN TỐ</small><strong>${sign.element}</strong></div>
        <div class="metric"><small>TÍNH CHẤT</small><strong>${sign.mode}</strong></div>
        <div class="metric"><small>HÀNH TINH CHỦ</small><strong>${sign.ruler}</strong></div>
        <div class="metric"><small>CAN CHI</small><strong>${canchi.label}</strong></div>
        <div class="metric"><small>CON GIÁP</small><strong>${canchi.animal}</strong></div>
        <div class="metric"><small>NGŨ HÀNH THIÊN CAN</small><strong>${canchi.element}</strong></div>
      </div>
      <div class="reading-block"><h3>Góc nhìn cốt lõi</h3><p>${sign.reflection}</p><div class="tag-row">${sign.keywords.map(k => `<span class="tag">${k}</span>`).join('')}</div></div>
      <div class="reading-block"><h3>Điểm giao giữa hai hệ biểu tượng</h3><p>Năng lượng <strong>${sign.element}</strong> của ${sign.name} gặp biểu tượng <strong>${canchi.element}</strong> từ thiên can năm sinh. Thay vì xem đây là “định mệnh”, bạn có thể dùng cặp biểu tượng này để hỏi: điều gì trong mình cần được nuôi dưỡng, và điều gì cần được điều chỉnh?</p></div>
      <div class="reading-block"><h3>Nhịp hiện tại</h3><p>Ở tuổi ${ageAt(date)}, một câu hỏi hữu ích là: “Điều mình đang xây hôm nay có còn phù hợp với con người mình muốn trở thành trong vài năm tới không?”</p></div>`;
  }

  function reduceNumber(value, keepMasters = true) {
    let num = Math.abs(Number(value)) || 0;
    while (num > 9 && !(keepMasters && [11, 22, 33].includes(num))) {
      num = String(num).split('').reduce((sum, digit) => sum + Number(digit), 0);
    }
    return num;
  }

  function normalizeName(name) {
    return name.replace(/Đ/g, 'D').replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, '');
  }

  function letterValue(char) {
    return ((char.charCodeAt(0) - 65) % 9) + 1;
  }

  function renderNumerology(event) {
    event.preventDefault();
    const name = $('#numName').value.trim();
    const dateValue = $('#numDate').value;
    if (!name || !dateValue) return;
    const date = new Date(`${dateValue}T12:00:00`);
    const digits = dateValue.replace(/\D/g, '').split('').map(Number);
    const normalized = normalizeName(name);
    const vowels = new Set(['A', 'E', 'I', 'O', 'U', 'Y']);
    const lifePath = reduceNumber(digits.reduce((a, b) => a + b, 0));
    const birthday = reduceNumber(date.getDate());
    const attitude = reduceNumber(date.getDate() + date.getMonth() + 1);
    const expression = reduceNumber([...normalized].reduce((sum, c) => sum + letterValue(c), 0));
    const soul = reduceNumber([...normalized].filter(c => vowels.has(c)).reduce((sum, c) => sum + letterValue(c), 0));
    const personality = reduceNumber([...normalized].filter(c => !vowels.has(c)).reduce((sum, c) => sum + letterValue(c), 0));
    const currentYear = new Date().getFullYear();
    const personalYear = reduceNumber(date.getDate() + date.getMonth() + 1 + String(currentYear).split('').reduce((s, n) => s + Number(n), 0));
    saveProfile({ ...loadProfile(), name, date: dateValue });

    const cards = [
      ['Đường đời', lifePath, 'Cách bạn học và phát triển'],
      ['Ngày sinh', birthday, 'Năng lực dễ bộc lộ'],
      ['Thái độ', attitude, 'Ấn tượng và phản ứng ban đầu'],
      ['Biểu đạt', expression, 'Cách năng lực được đưa ra thế giới'],
      ['Linh hồn', soul, 'Động cơ và nhu cầu bên trong'],
      ['Nhân cách', personality, 'Lớp người khác thường cảm nhận']
    ];

    $('#numerologyResult').classList.remove('empty-state');
    $('#numerologyResult').innerHTML = `
      <div class="result-hero"><div class="big-symbol">${lifePath}</div><div><span class="kicker">CHỈ SỐ TRUNG TÂM</span><h2>${numberMeanings[lifePath]?.title || 'Con số đường đời'}</h2><p>${escapeHtml(name)} · Đường đời ${lifePath}</p></div></div>
      <div class="number-grid">${cards.map(([label, number, sub]) => `<article class="number-card"><header><span class="number-badge">${number}</span><div><h3>${label}</h3><small>${sub}</small></div></header><p>${numberMeanings[number]?.text || 'Con số này mời bạn quan sát cách mình lựa chọn, kết nối và trưởng thành.'}</p></article>`).join('')}</div>
      <div class="reading-block"><h3>Năm cá nhân ${currentYear}: số ${personalYear}</h3><p>${numberMeanings[personalYear]?.text || ''}</p></div>
      <div class="reading-block"><h3>Cách dùng bản đồ số</h3><p>Hãy tìm chủ đề lặp lại giữa các chỉ số, nhưng đừng ép bản thân khớp với mọi mô tả. Giá trị của bản đọc nằm ở câu hỏi mà nó giúp bạn đặt ra, không nằm ở việc gắn nhãn cố định.</p></div>`;
  }

  function secureRandom(max) {
    if (window.crypto?.getRandomValues) {
      const arr = new Uint32Array(1);
      window.crypto.getRandomValues(arr);
      return arr[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function drawTarot() {
    const count = Number($('#tarotSpread').value);
    const question = $('#tarotQuestion').value.trim() || 'Thông điệp tôi cần nhìn thấy lúc này là gì?';
    const pool = [...tarotDeck];
    const drawn = [];
    for (let i = 0; i < count; i += 1) {
      const index = secureRandom(pool.length);
      const card = pool.splice(index, 1)[0];
      drawn.push({ ...card, reversed: secureRandom(2) === 1 });
    }
    const positions = count === 1 ? ['Thông điệp chính'] : ['Điều đã tạo nền', 'Năng lượng hiện tại', 'Hướng nên quan sát'];
    $('#tarotTable').innerHTML = `<div class="tarot-results"><div class="question-banner">“${escapeHtml(question)}”</div><div class="draw-grid" style="--draw-count:${count}">${drawn.map((card, idx) => `
      <article class="draw-item">
        <div class="tarot-card-visual ${card.reversed ? 'reversed' : ''}" style="animation-delay:${idx * 120}ms"><span class="roman">${card.roman}</span><span class="tarot-symbol">${card.symbol}</span><span class="tarot-name">${card.name}</span></div>
        <span class="position">${positions[idx].toUpperCase()}</span>
        <h3>${card.name} ${card.reversed ? '· Ngược' : '· Xuôi'}</h3>
        <div class="tag-row" style="justify-content:center">${card.keywords.split(', ').map(k => `<span class="tag">${k}</span>`).join('')}</div>
        <p>${card.reversed ? card.reversed : card.upright}</p>
        <p class="tarot-advice"><strong>Gợi ý:</strong> ${card.advice}</p>
      </article>`).join('')}</div></div>`;
  }

  let faceObjectUrl = null;
  function showFacePhoto(file) {
    if (faceObjectUrl) URL.revokeObjectURL(faceObjectUrl);
    faceObjectUrl = URL.createObjectURL(file);
    $('#facePreview').src = faceObjectUrl;
    $('#facePreviewWrap').classList.remove('hidden');
  }

  function clearFacePhoto() {
    if (faceObjectUrl) URL.revokeObjectURL(faceObjectUrl);
    faceObjectUrl = null;
    $('#facePhoto').value = '';
    $('#facePreview').removeAttribute('src');
    $('#facePreviewWrap').classList.add('hidden');
  }

  function renderFace(event) {
    event.preventDefault();
    const selections = [
      faceTraits.shape[$('#faceShape').value],
      faceTraits.forehead[$('#forehead').value],
      faceTraits.eyes[$('#eyes').value],
      faceTraits.nose[$('#nose').value],
      faceTraits.mouth[$('#mouth').value],
      faceTraits.chin[$('#chin').value]
    ];
    $('#faceResult').classList.remove('empty-state');
    $('#faceResult').innerHTML = `
      <div class="result-hero"><div class="big-symbol">◉</div><div><span class="kicker">BẢN TỰ QUAN SÁT</span><h2>Những đường nét bạn đã chọn</h2><p>Diễn giải biểu tượng dựa trên mô tả dân gian, không phải kết luận về tính cách.</p></div></div>
      <div class="face-summary reading-block">${selections.map(([title, text]) => `<div class="trait-row"><strong>${title}</strong><p>${text}</p></div>`).join('')}</div>
      <div class="reading-block"><h3>Câu hỏi tích hợp</h3><p>Khi nhìn toàn bộ các mô tả trên, hãy chọn một câu khiến bạn thấy đúng và một câu khiến bạn muốn phản biện. Chính sự phản biện đó thường cho thấy bạn hiểu mình rõ hơn bất kỳ khuôn mẫu nào.</p></div>
      <div class="privacy-panel"><strong>Quyền riêng tư được giữ nguyên.</strong><p>Ảnh bạn chọn không được đọc, gửi, lưu vào hồ sơ hay đưa vào kết quả này.</p></div>`;
  }

  function normalizeDegrees(value) {
    return ((value % 360) + 360) % 360;
  }

  function degToRad(value) { return value * Math.PI / 180; }
  function radToDeg(value) { return value * 180 / Math.PI; }

  function signFromLongitude(lon) {
    const index = Math.floor(normalizeDegrees(lon) / 30);
    const order = ['Bạch Dương', 'Kim Ngưu', 'Song Tử', 'Cự Giải', 'Sư Tử', 'Xử Nữ', 'Thiên Bình', 'Bọ Cạp', 'Nhân Mã', 'Ma Kết', 'Bảo Bình', 'Song Ngư'];
    const symbols = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
    return { name: order[index], symbol: symbols[index], degree: normalizeDegrees(lon) % 30, index };
  }

  function utcDateFromInputs(dateValue, timeValue, timezone) {
    const [year, month, day] = dateValue.split('-').map(Number);
    const [hour, minute] = timeValue.split(':').map(Number);
    return new Date(Date.UTC(year, month - 1, day, hour - timezone, minute));
  }

  function julianDaysSinceJ2000(date) {
    return (date.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
  }

  function fallbackPlanetLongitudes(date) {
    const n = julianDaysSinceJ2000(date);
    const g = degToRad(normalizeDegrees(357.528 + 0.9856003 * n));
    const sun = normalizeDegrees(280.460 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g));
    const moonAnomaly = degToRad(normalizeDegrees(134.963 + 13.064993 * n));
    const moon = normalizeDegrees(218.316 + 13.176396 * n + 6.289 * Math.sin(moonAnomaly));
    return {
      Sun: sun,
      Moon: moon,
      Mercury: normalizeDegrees(252.251 + 4.09233445 * n),
      Venus: normalizeDegrees(181.980 + 1.60213034 * n),
      Mars: normalizeDegrees(355.433 + 0.52402068 * n),
      Jupiter: normalizeDegrees(34.351 + 0.0830853 * n),
      Saturn: normalizeDegrees(50.077 + 0.03344414 * n),
      Uranus: normalizeDegrees(314.055 + 0.01172834 * n),
      Neptune: normalizeDegrees(304.348 + 0.00598103 * n),
      Pluto: normalizeDegrees(238.929 + 0.003964 * n)
    };
  }

  function astronomyPlanetLongitudes(date) {
    const A = window.Astronomy;
    if (!A?.Body || !A?.GeoVector || !A?.Ecliptic) throw new Error('Astronomy Engine chưa sẵn sàng');
    const output = {
      Sun: A.SunPosition(date).elon,
      Moon: A.EclipticGeoMoon(date).lon
    };
    ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'].forEach(name => {
      output[name] = A.Ecliptic(A.GeoVector(A.Body[name], date, true)).elon;
    });
    return output;
  }

  function approximateAscendant(date, latitude, longitude) {
    let siderealDegrees;
    if (window.Astronomy?.SiderealTime) siderealDegrees = window.Astronomy.SiderealTime(date) * 15 + longitude;
    else {
      const n = julianDaysSinceJ2000(date);
      siderealDegrees = 280.46061837 + 360.98564736629 * n + longitude;
    }
    const theta = degToRad(normalizeDegrees(siderealDegrees));
    const phi = degToRad(latitude);
    const epsilon = degToRad(23.4393);
    const asc = radToDeg(Math.atan2(-Math.cos(theta), Math.sin(theta) * Math.cos(epsilon) + Math.tan(phi) * Math.sin(epsilon)));
    return normalizeDegrees(asc);
  }

  function buildZodiacWheel(positions, ascendant) {
    const cx = 250;
    const cy = 250;
    const outer = 220;
    const inner = 154;
    const signSymbols = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
    const lineParts = [];
    const labelParts = [];
    for (let i = 0; i < 12; i += 1) {
      const angle = degToRad(i * 30 - 90);
      const x1 = cx + inner * Math.cos(angle);
      const y1 = cy + inner * Math.sin(angle);
      const x2 = cx + outer * Math.cos(angle);
      const y2 = cy + outer * Math.sin(angle);
      lineParts.push(`<line class="wheel-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
      const labelAngle = degToRad(i * 30 + 15 - 90);
      const r = 188;
      labelParts.push(`<text class="sign-label" x="${cx + r * Math.cos(labelAngle)}" y="${cy + r * Math.sin(labelAngle)}">${signSymbols[i]}</text>`);
    }
    const pointParts = planetInfo.map(([key, , glyph], idx) => {
      const lon = positions[key];
      const angle = degToRad(lon - 90);
      const r = 132 - (idx % 3) * 12;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      return `<circle class="planet-dot" cx="${x}" cy="${y}" r="12"/><text class="planet-label" x="${x}" y="${y + 1}">${glyph}</text>`;
    }).join('');
    const ascAngle = degToRad(ascendant - 90);
    const ax1 = cx + 145 * Math.cos(ascAngle);
    const ay1 = cy + 145 * Math.sin(ascAngle);
    const ax2 = cx + 220 * Math.cos(ascAngle);
    const ay2 = cy + 220 * Math.sin(ascAngle);
    return `<svg class="zodiac-wheel" viewBox="0 0 500 500" role="img" aria-label="Vòng hoàng đạo với vị trí các hành tinh">
      <circle class="wheel-ring" cx="250" cy="250" r="220"/><circle class="wheel-ring" cx="250" cy="250" r="154"/><circle class="wheel-ring" cx="250" cy="250" r="72"/>
      ${lineParts.join('')}${labelParts.join('')}
      <line x1="${ax1}" y1="${ay1}" x2="${ax2}" y2="${ay2}" stroke="#9de2c2" stroke-width="3"/><text x="250" y="254" text-anchor="middle" fill="#e8c873" font-size="26">LW</text>
      ${pointParts}
    </svg>`;
  }

  function renderChart(event) {
    event.preventDefault();
    const dateValue = $('#chartDate').value;
    const timeValue = $('#chartTime').value;
    const timezone = Number($('#chartTimezone').value);
    if (!dateValue || !timeValue) return;
    let latitude;
    let longitude;
    const cityValue = $('#chartCity').value;
    if (cityValue === 'manual') {
      latitude = Number($('#chartLat').value);
      longitude = Number($('#chartLon').value);
    } else {
      [latitude, longitude] = cityValue.split(',').map(Number);
    }
    const utcDate = utcDateFromInputs(dateValue, timeValue, timezone);
    let positions;
    let exact = false;
    try {
      positions = astronomyPlanetLongitudes(utcDate);
      exact = true;
    } catch {
      positions = fallbackPlanetLongitudes(utcDate);
    }
    const ascendant = approximateAscendant(utcDate, latitude, longitude);
    const sunSign = signFromLongitude(positions.Sun);
    const moonSign = signFromLongitude(positions.Moon);
    const ascSign = signFromLongitude(ascendant);
    const rows = planetInfo.map(([key, name, glyph, meaning]) => {
      const sign = signFromLongitude(positions[key]);
      return `<div class="planet-row"><span>${glyph}</span><div><strong>${name}</strong><small>${meaning}</small></div><b>${sign.symbol} ${sign.name} ${sign.degree.toFixed(1)}°</b></div>`;
    }).join('');

    $('#chartResult').innerHTML = `
      <div class="natal-header"><div><span class="kicker">NATAL SKY · ${formatDate(new Date(`${dateValue}T12:00:00`))} · ${timeValue}</span><h2>Vòng hoàng đạo cá nhân</h2><p>Tọa độ ${latitude.toFixed(4)}, ${longitude.toFixed(4)} · múi giờ UTC${timezone >= 0 ? '+' : ''}${timezone}</p></div><span class="engine-badge ${exact ? '' : 'fallback'}">${exact ? '● Astronomy Engine' : '◐ Chế độ ngoại tuyến rút gọn'}</span></div>
      <div class="big-three"><div><small>MẶT TRỜI</small><strong>${sunSign.symbol} ${sunSign.name}</strong></div><div><small>MẶT TRĂNG</small><strong>${moonSign.symbol} ${moonSign.name}</strong></div><div><small>ĐIỂM MỌC GẦN ĐÚNG</small><strong>${ascSign.symbol} ${ascSign.name}</strong></div></div>
      <div class="natal-body"><div class="zodiac-wheel-wrap">${buildZodiacWheel(positions, ascendant)}</div><div class="planet-list">${rows}</div></div>
      <div class="reading-block"><h3>Ba lớp biểu tượng nổi bật</h3><p><strong>Mặt Trời ${sunSign.name}</strong> gợi cách bạn xây bản sắc; <strong>Mặt Trăng ${moonSign.name}</strong> gợi nhu cầu cảm xúc; <strong>Điểm Mọc ${ascSign.name}</strong> là phép tính gần đúng về cách năng lượng được thể hiện ra ngoài. Một bản đồ sao đầy đủ còn cần hệ nhà, các góc hợp và quy ước diễn giải cụ thể.</p></div>
      ${exact ? '' : '<div class="privacy-panel"><strong>Độ chính xác giới hạn.</strong><p>CDN thiên văn chưa tải được, nên các vị trí hành tinh ngoài Mặt Trời và Mặt Trăng chỉ là mô hình chuyển động trung bình để minh họa giao diện, không dùng cho bản luận giải chuyên sâu.</p></div>'}`;
  }

  function initDailyMessage() {
    const now = new Date();
    const seed = Number(`${now.getFullYear()}${now.getMonth() + 1}${now.getDate()}`);
    const messages = [
      ['Ngày của sự sáng rõ', 'Chậm lại một nhịp để nhìn thấy điều vốn đã ở trước mắt.'],
      ['Ngày của lựa chọn nhỏ', 'Một quyết định nhẹ nhưng nhất quán có thể thay đổi cả nhịp tuần.'],
      ['Ngày của kết nối', 'Một cuộc trò chuyện chân thành có thể mở nút thắt lâu nay.'],
      ['Ngày của sắp xếp', 'Dọn một khoảng trống bên ngoài để tạo chỗ cho suy nghĩ bên trong.'],
      ['Ngày của lòng can đảm', 'Hãy làm điều đúng với giá trị của bạn, dù chỉ bằng một bước nhỏ.'],
      ['Ngày của sự dịu lại', 'Không phải mọi việc đều cần giải quyết bằng cách cố mạnh hơn.'],
      ['Ngày của trí tò mò', 'Thay một phán đoán bằng một câu hỏi và quan sát điều thay đổi.']
    ];
    const item = messages[seed % messages.length];
    $('#dailyTitle').textContent = item[0];
    $('#dailyText').textContent = item[1];
    $('#dailyNumber').textContent = reduceNumber(seed);
  }

  function fillSavedProfile() {
    const profile = loadProfile();
    updateProfileChip(profile);
    if (profile.name) {
      $('#birthName').value = profile.name;
      $('#numName').value = profile.name;
    }
    if (profile.date) {
      $('#birthDate').value = profile.date;
      $('#numDate').value = profile.date;
      $('#chartDate').value = profile.date;
    }
    if (profile.time) {
      $('#birthTime').value = profile.time;
      $('#chartTime').value = profile.time;
    }
  }

  function clearStoredData() {
    safeStorageRemove(STORAGE_KEY);
    updateProfileChip({});
    ['birthName','birthDate','numName','numDate','chartDate'].forEach(id => { $(`#${id}`).value = ''; });
    $('#birthResult').className = 'result-card glass-card empty-state';
    $('#birthResult').innerHTML = '<div class="empty-orb">☼</div><h3>Chờ ngày sinh của bạn</h3><p>Kết quả sẽ xuất hiện ở đây, gồm cung hoàng đạo, Can Chi, con giáp, ngũ hành thiên can và thông điệp chiêm nghiệm.</p>';
    $('#numerologyResult').className = 'result-card glass-card empty-state';
    $('#numerologyResult').innerHTML = '<div class="empty-orb">∞</div><h3>Chưa có bản đồ số</h3><p>Điền họ tên và ngày sinh để tính 6 chỉ số cốt lõi.</p>';
    clearFacePhoto();
    toast('Đã xóa dữ liệu lưu trên thiết bị.');
  }

  function init() {
    $$('[data-route]').forEach(button => button.addEventListener('click', () => routeTo(button.dataset.route)));
    $('#menuToggle').addEventListener('click', () => document.body.classList.toggle('menu-open'));
    $('#dismissNotice').addEventListener('click', () => {
      $('.notice').classList.add('hidden');
      safeStorageSet(NOTICE_KEY, '1');
    });
    if (safeStorageGet(NOTICE_KEY)) $('.notice').classList.add('hidden');

    $('#birthForm').addEventListener('submit', renderBirth);
    $('#numerologyForm').addEventListener('submit', renderNumerology);
    $('#drawTarot').addEventListener('click', drawTarot);
    $('#faceForm').addEventListener('submit', renderFace);
    $('#facePhoto').addEventListener('change', event => {
      const [file] = event.target.files;
      if (file) showFacePhoto(file);
    });
    $('#removeFacePhoto').addEventListener('click', clearFacePhoto);
    $('#chartForm').addEventListener('submit', renderChart);
    $('#chartCity').addEventListener('change', event => $('#manualCoords').classList.toggle('hidden', event.target.value !== 'manual'));
    $('#clearData').addEventListener('click', clearStoredData);

    fillSavedProfile();
    initDailyMessage();
    const initialRoute = location.hash.replace('#', '');
    routeTo($(`#view-${initialRoute}`) ? initialRoute : 'home');

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
