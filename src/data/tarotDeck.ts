import type { TarotCard } from './types';

export const MAJOR_ARCANA: TarotCard[] = [
  {
    number: 0,
    roman: '0',
    nameEn: 'The Fool',
    nameVi: 'Kẻ Khờ Tỉnh Thức',
    element: 'Khí',
    keywords: ['Khởi đầu mới', 'Tâm thế cởi mở', 'Tin tưởng'],
    uprightMeaning:
      'Một trang mới đang mở ra với nguồn năng lượng nhẹ nhõm và tinh khôi. Đây là lúc cho phép mình thử nghiệm mà không bị trói buộc bởi những định kiến cũ.',
    reversedMeaning:
      'Sự do dự vì sợ sai, hoặc ngược lại là bước đi quá vội vàng khi chưa quan sát kỹ mặt đất dưới chân.',
    practicalAdvice:
      'Hãy bắt đầu bằng một bước nhỏ có thể thử nghiệm ngay trong tuần này thay vì chờ mọi thứ hoàn hảo tuyệt đối.',
    reflectionPrompt:
      'Nếu không sợ bị đánh giá, tôi muốn bắt đầu điều gì nhất lúc này?',
  },
  {
    number: 1,
    roman: 'I',
    nameEn: 'The Magician',
    nameVi: 'Nhà Ảo Thuật',
    element: 'Khí',
    keywords: ['Chủ động', 'Hội tụ nguồn lực', 'Hiện thực hóa'],
    uprightMeaning:
      'Bạn đã có đủ công cụ, tri thức và năng lực cần thiết ngay trên bàn làm việc của mình. Điều còn lại là tập trung ý chí vào một mục tiêu rõ ràng.',
    reversedMeaning:
      'Năng lượng đang bị phân tán vào quá nhiều hướng cùng lúc, hoặc bạn đang tự nghi ngờ năng lực thật sự của bản thân.',
    practicalAdvice:
      'Chọn duy nhất một đầu việc quan trọng nhất hôm nay và hoàn thành nó trọn vẹn trước khi mở thêm việc mới.',
    reflectionPrompt:
      'Nguồn lực nào tôi đang có sẵn trong tay mà chưa tận dụng hết?',
  },
  {
    number: 2,
    roman: 'II',
    nameEn: 'The High Priestess',
    nameVi: 'Nữ Tư Tế',
    element: 'Nước',
    keywords: ['Trực giác', 'Tĩnh lặng', 'Tri thức ẩn tàng'],
    uprightMeaning:
      'Câu trả lời lúc này không nằm ở việc hỏi thêm nhiều ý kiến bên ngoài, mà nằm trong khoảng lặng bên trong bạn. Hãy quan sát những tín hiệu tinh tế.',
    reversedMeaning:
      'Bạn đang lờ đi linh cảm rõ ràng của chính mình để chạy theo sự ồn ào hoặc kỳ vọng từ người khác.',
    practicalAdvice:
      'Tạm hoãn quyết định vội vàng trong 24 giờ, dành thời gian yên tĩnh không màn hình để lắng nghe điều lòng mình thực sự muốn nói.',
    reflectionPrompt:
      'Đâu là sự thật mà trực giác tôi đã cảm nhận từ lâu nhưng lý trí vẫn cố trì hoãn?',
  },
  {
    number: 3,
    roman: 'III',
    nameEn: 'The Empress',
    nameVi: 'Hoàng Hậu',
    element: 'Đất',
    keywords: ['Nuôi dưỡng', 'Sáng tạo', 'Trù phú'],
    uprightMeaning:
      'Thời kỳ thuận lợi để nuôi dưỡng ý tưởng, chăm sóc thân tâm và tận hưởng vẻ đẹp giản dị của đời sống. Sự mềm mại lúc này tạo ra sức mạnh lớn hơn sự cứng rắn.',
    reversedMeaning:
      'Bạn đang cho đi quá nhiều cho người khác mà quên chăm sóc khu vườn nội tâm của chính mình.',
    practicalAdvice:
      'Làm một điều tử tế cho cơ thể hôm nay: một bữa ăn ấm áp, một giấc ngủ sớm hoặc một giờ dạo bước giữa thiên nhiên.',
    reflectionPrompt:
      'Tôi cần chăm sóc khía cạnh nào của bản thân để cảm thấy đủ đầy trở lại?',
  },
  {
    number: 4,
    roman: 'IV',
    nameEn: 'The Emperor',
    nameVi: 'Hoàng Đế',
    element: 'Lửa',
    keywords: ['Cấu trúc', 'Kỷ luật', 'Ranh giới vững vàng'],
    uprightMeaning:
      'Sự rõ ràng, trật tự và nguyên tắc sẽ giúp bạn biến ý tưởng thành nền móng bền vững. Đã đến lúc thiết lập ranh giới lành mạnh và chịu trách nhiệm cho kế hoạch của mình.',
    reversedMeaning:
      'Sự kiểm soát quá mức gây căng thẳng, hoặc thiếu một khung kế hoạch cụ thể khiến công việc dễ trôi dạt.',
    practicalAdvice:
      'Viết rõ lịch trình 3 ưu tiên cốt lõi và một ranh giới thời gian bạn sẽ kiên quyết bảo vệ trong tuần này.',
    reflectionPrompt:
      'Ranh giới nào tôi cần thiết lập rõ ràng hơn để bảo vệ sự bình an của mình?',
  },
  {
    number: 5,
    roman: 'V',
    nameEn: 'The Hierophant',
    nameVi: 'Giáo Hoàng',
    element: 'Đất',
    keywords: ['Truyền thống', 'Học hỏi', 'Giá trị cốt lõi'],
    uprightMeaning:
      'Tìm về những nền tảng đã được kiểm chứng, học hỏi từ người thầy đáng tin cậy hoặc một hệ thống tri thức bài bản sẽ giúp bạn đi xa và vững chắc hơn.',
    reversedMeaning:
      'Một khuôn mẫu cũ không còn phù hợp với giai đoạn trưởng thành hiện tại; bạn cần tự kiểm định lại điều mình tin tưởng.',
    practicalAdvice:
      'Đọc sâu một chương sách nền tảng hoặc trao đổi với người có kinh nghiệm thực tế thay vì tìm mẹo đi đường tắt.',
    reflectionPrompt:
      'Giá trị cốt lõi nào là kim chỉ nam tôi không bao giờ muốn đánh đổi?',
  },
  {
    number: 6,
    roman: 'VI',
    nameEn: 'The Lovers',
    nameVi: 'Đôi Tình Nhân',
    element: 'Khí',
    keywords: ['Hòa hợp', 'Lựa chọn từ trái tim', 'Đồng điệu'],
    uprightMeaning:
      'Một lựa chọn quan trọng đòi hỏi sự thống nhất giữa lý trí và trái tim. Các mối quan hệ chân thành sẽ nở hoa khi đôi bên tôn trọng sự chân thật của nhau.',
    reversedMeaning:
      'Sự giằng co nội tâm giữa điều bạn thực sự muốn và điều bạn nghĩ mình nên làm để làm hài lòng người khác.',
    practicalAdvice:
      'Hãy đối thoại thẳng thắn và dịu dàng về kỳ vọng của bản thân thay vì im lặng đoán ý.',
    reflectionPrompt:
      'Lựa chọn này có phản ánh đúng con người chân thật nhất của tôi không?',
  },
  {
    number: 7,
    roman: 'VII',
    nameEn: 'The Chariot',
    nameVi: 'Cỗ Xe Chiến Thắng',
    element: 'Nước',
    keywords: ['Tiến bước', 'Tự chủ', 'Định hướng rõ ràng'],
    uprightMeaning:
      'Khi bạn giữ vững dây cương giữa những cảm xúc đối lập, tốc độ và thành quả sẽ đến rất rõ nét. Đây là thời điểm thích hợp để tiến về phía trước.',
    reversedMeaning:
      'Cố gắng ép tiến độ khi hướng đi chưa thật sự thống nhất chỉ khiến bạn tiêu hao sức lực.',
    practicalAdvice:
      'Rà soát lại mục tiêu cuối cùng, loại bỏ hai yếu tố gây xao nhãng lớn nhất và dồn lực đi thẳng.',
    reflectionPrompt:
      'Tôi đang thực sự cầm lái cuộc sống mình, hay đang để hoàn cảnh kéo đi?',
  },
  {
    number: 8,
    roman: 'VIII',
    nameEn: 'Strength',
    nameVi: 'Sức Mạnh Nội Tâm',
    element: 'Lửa',
    keywords: ['Điềm tĩnh', 'Can đảm dịu dàng', 'Kiên nhẫn'],
    uprightMeaning:
      'Sức mạnh thật sự không nằm ở sự gồng cứng hay đối đầu, mà ở lòng kiên nhẫn và sự điềm tĩnh khi đối diện với nỗi sợ hoặc cơn giận của chính mình.',
    reversedMeaning:
      'Sự mệt mỏi khiến bạn dễ tự trách hoặc phản ứng nóng nảy hơn thường ngày.',
    practicalAdvice:
      'Khi gặp tình huống gây căng thẳng hôm nay, hãy hít thở chậm ba nhịp trước khi cất lời phản hồi.',
    reflectionPrompt:
      'Tôi có thể đối xử dịu dàng hơn với phần yếu đuối nào của chính mình?',
  },
  {
    number: 9,
    roman: 'IX',
    nameEn: 'The Hermit',
    nameVi: 'Người Ẩn Sĩ',
    element: 'Đất',
    keywords: ['Chiêm nghiệm', 'Soi sáng nội tâm', 'Khoảng lặng'],
    uprightMeaning:
      'Một giai đoạn cần thu mình lại khỏi sự náo nhiệt để tự soi rọi con đường riêng. Ngọn đèn của Người Ẩn Sĩ chỉ chiếu đủ một bước phía trước, nhưng như thế là đủ để đi vững.',
    reversedMeaning:
      'Thu mình quá lâu thành cô lập, hoặc cố lấp đầy thời gian bằng sự bận rộn để né tránh việc ở một mình.',
    practicalAdvice:
      'Dành ít nhất một buổi tối yên tĩnh trong tuần để viết nhật ký chiêm nghiệm và rà lại hành trình 3 tháng qua.',
    reflectionPrompt:
      'Điều gì trở nên rõ ràng hơn khi tôi tạm tắt đi tiếng ồn bên ngoài?',
  },
  {
    number: 10,
    roman: 'X',
    nameEn: 'Wheel of Fortune',
    nameVi: 'Bánh Xe Thời Vận',
    element: 'Lửa',
    keywords: ['Chu kỳ', 'Bước ngoặt', 'Thuận theo biến dịch'],
    uprightMeaning:
      'Bánh xe thời vận đang xoay sang một nhịp mới. Những thay đổi bất ngờ mang theo cơ hội nếu bạn giữ tâm thế linh hoạt và đứng vững ở tâm trục của mình.',
    reversedMeaning:
      'Sự kháng cự trước một thay đổi vốn đã chín muồi, hoặc lặp lại một vòng lặp cũ chưa rút ra bài học.',
    practicalAdvice:
      'Đón nhận sự thay đổi lịch trình hoặc hoàn cảnh bằng câu hỏi: "Cơ hội mới nào đang mở ra từ việc này?".',
    reflectionPrompt:
      'Tôi cần buông bỏ kỳ vọng cố định nào để bước vào chu kỳ mới nhẹ nhàng hơn?',
  },
  {
    number: 11,
    roman: 'XI',
    nameEn: 'Justice',
    nameVi: 'Công Lý',
    element: 'Khí',
    keywords: ['Cân bằng', 'Minh bạch', 'Nhân quả rõ ràng'],
    uprightMeaning:
      'Mọi sự việc đang trở về điểm cân bằng công bằng nhất. Sự trung thực, khách quan và tinh thần chịu trách nhiệm sẽ bảo vệ bạn trong giai đoạn này.',
    reversedMeaning:
      'Một góc nhìn còn thiên vị hoặc việc né tránh nhìn thẳng vào hệ quả của một lựa chọn cũ.',
    practicalAdvice:
      'Đặt cảm xúc sang một bên trong 15 phút để viết ra hai cột dữ kiện khách quan trước khi đưa ra phán đoán.',
    reflectionPrompt:
      'Tôi đã thực sự công bằng với chính mình và với người đối diện chưa?',
  },
  {
    number: 12,
    roman: 'XII',
    nameEn: 'The Hanged Man',
    nameVi: 'Người Treo Ngược',
    element: 'Nước',
    keywords: ['Đổi góc nhìn', 'Tạm dừng có chủ đích', 'Thấu suốt'],
    uprightMeaning:
      'Sự chậm lại lúc này không phải là bế tắc, mà là lời mời bạn nhìn vấn đề từ một góc độ hoàn toàn khác. Khi thôi cố gắng ép buộc, giải pháp sẽ tự hiện ra.',
    reversedMeaning:
      'Trì hoãn vì sợ thay đổi, hoặc hy sinh vô ích cho một điều không còn mang lại ý nghĩa.',
    practicalAdvice:
      'Thử đảo ngược giả định quen thuộc của bạn về vấn đề hiện tại và tìm ít nhất hai cách tiếp cận mới.',
    reflectionPrompt:
      'Nếu nhìn chuyện này qua đôi mắt của chính tôi sau 5 năm nữa, nó sẽ có ý nghĩa gì?',
  },
  {
    number: 13,
    roman: 'XIII',
    nameEn: 'Death',
    nameVi: 'Sự Chuyển Hóa',
    element: 'Nước',
    keywords: ['Khép lại', 'Tái sinh', 'Gạn lọc'],
    uprightMeaning:
      'Một chương cũ đã hoàn thành sứ mệnh của nó. Khép lại dứt khoát và biết ơn những gì đã qua là cách duy nhất để nhường không gian cho mầm sống mới nảy nở.',
    reversedMeaning:
      'Bám víu vào thói quen, vai trò hoặc mối quan hệ đã cạn năng lượng vì sợ khoảng trống phía sau.',
    practicalAdvice:
      'Dọn dẹp lại không gian làm việc và mạnh dạn ngừng một thói quen hoặc cam kết không còn phù hợp.',
    reflectionPrompt:
      'Điều gì đã đến lúc tôi cần nói lời cảm ơn và nhẹ nhàng khép lại?',
  },
  {
    number: 14,
    roman: 'XIV',
    nameEn: 'Temperance',
    nameVi: 'Sự Tiết Độ',
    element: 'Lửa',
    keywords: ['Điều hòa', 'Trung dung', 'Chữa lành nhịp độ'],
    uprightMeaning:
      'Nghệ thuật pha trộn hài hòa giữa làm và nghỉ, giữa lý trí và cảm xúc, giữa cho và nhận. Sự kiên nhẫn và vừa mực đang âm thầm tạo ra kết quả bền vững.',
    reversedMeaning:
      'Lối sống hoặc cảm xúc đang nghiêng về cực đoan — quá vội vã hoặc quá buông xuôi.',
    practicalAdvice:
      'Điều chỉnh lại nhịp sinh học hôm nay: giảm bớt một yếu tố quá tải và thêm vào một khoảng nghỉ ngắn giữa ngày.',
    reflectionPrompt:
      'Ở khía cạnh nào của cuộc sống, tôi đang đi quá đà và cần quay về điểm trung dung?',
  },
  {
    number: 15,
    roman: 'XV',
    nameEn: 'The Devil',
    nameVi: 'Bóng Tối & Sự Ràng Buộc',
    element: 'Đất',
    keywords: ['Nhận diện ràng buộc', 'Thói quen vô thức', 'Giải phóng'],
    uprightMeaning:
      'Lá bài nhắc bạn soi kỹ những sợi dây vô hình đang trói buộc mình: nỗi sợ thiếu thốn, sự so sánh, hay thói quen tìm kiếm sự công nhận bên ngoài. Nhìn rõ xiềng xích là bước đầu tiên để tự tháo gỡ.',
    reversedMeaning:
      'Khoảnh khắc bừng tỉnh và sẵn sàng bước ra khỏi một vòng lặp tiêu hao năng lượng.',
    practicalAdvice:
      'Gọi tên một thói quen gây mất tự chủ bạn hay lặp lại khi căng thẳng và chuẩn bị một lựa chọn thay thế lành mạnh.',
    reflectionPrompt:
      'Nỗi sợ nào đang âm thầm điều khiển quyết định của tôi mà tôi cứ tưởng đó là lựa chọn tự do?',
  },
  {
    number: 16,
    roman: 'XVI',
    nameEn: 'The Tower',
    nameVi: 'Tòa Tháp Thức Tỉnh',
    element: 'Lửa',
    keywords: ['Phá vỡ ảo tưởng', 'Sự thật lộ diện', 'Xây nền mới'],
    uprightMeaning:
      'Một sự kiện hoặc nhận thức bất ngờ làm sụp đổ cấu trúc vốn đã không còn vững chắc. Dù ban đầu có thể gây chao đảo, đây là cơ hội quý để xây lại trên nền móng chân thật.',
    reversedMeaning:
      'Cố gắng vá víu một nền tảng đã rạn nứt từ lâu vì ngại đối diện với sự thay đổi cần thiết.',
    practicalAdvice:
      'Giữ bình tĩnh trước biến động, tập trung vào những gì thực sự còn nguyên giá trị thay vì tiếc nuối lớp vỏ cũ.',
    reflectionPrompt:
      'Điều gì nếu được làm lại từ đầu một cách trung thực hơn sẽ tốt cho tôi về lâu dài?',
  },
  {
    number: 17,
    roman: 'XVII',
    nameEn: 'The Star',
    nameVi: 'Ngôi Sao Hy Vọng',
    element: 'Khí',
    keywords: ['An yên', 'Cảm hứng thuần khiết', 'Hồi phục'],
    uprightMeaning:
      'Sau cơn mưa, bầu trời quang đãng để lộ ánh sao dẫn đường. Đây là tín hiệu của sự hồi phục nhẹ nhàng, niềm tin trong sáng và nguồn cảm hứng sâu lắng.',
    reversedMeaning:
      'Sự nản lòng tạm thời khiến bạn quên mất mình đã đi được bao xa trên hành trình vừa qua.',
    practicalAdvice:
      'Ghi lại ba điều nhỏ bé khiến bạn cảm thấy biết ơn hôm nay để kết nối lại với dòng chảy hy vọng.',
    reflectionPrompt:
      'Ước nguyện sâu thẳm nào vẫn âm thầm sáng lên trong tôi ngay cả những lúc mệt mỏi nhất?',
  },
  {
    number: 18,
    roman: 'XVIII',
    nameEn: 'The Moon',
    nameVi: 'Ánh Trăng Tiềm Thức',
    element: 'Nước',
    keywords: ['Tiềm thức', 'Sương mù cảm xúc', 'Quan sát tinh tế'],
    uprightMeaning:
      'Không phải mọi thứ trong màn sương đều đáng sợ như trí tưởng tượng vẽ ra. Hãy bước chậm, kiểm chứng thông tin và tách biệt trực giác thật với nỗi lo âu.',
    reversedMeaning:
      'Màn sương đang dần tan, những hiểu lầm hoặc cảm xúc mơ hồ sắp được làm sáng tỏ.',
    practicalAdvice:
      'Tránh đưa ra kết luận vội vàng khi chưa có đủ dữ kiện rõ ràng; hãy ghi chép lại giấc mơ hoặc suy nghĩ lẩn khuất.',
    reflectionPrompt:
      'Điều tôi đang lo lắng là sự thật đã xảy ra, hay chỉ là kịch bản do tâm trí tự phóng đại?',
  },
  {
    number: 19,
    roman: 'XIX',
    nameEn: 'The Sun',
    nameVi: 'Mặt Trời Sáng Tỏ',
    element: 'Lửa',
    keywords: ['Minh bạch', 'Sinh khí', 'Niềm vui giản dị'],
    uprightMeaning:
      'Ánh sáng ấm áp xua tan mọi nghi hoặc. Sự chân thành, rõ ràng và tinh thần cởi mở đang mang đến sinh khí mới cho công việc cũng như các mối quan hệ của bạn.',
    reversedMeaning:
      'Ánh sáng vẫn ở đó nhưng bị che khuất bởi sự tự ti hoặc việc bạn chưa cho phép mình tận hưởng thành quả.',
    practicalAdvice:
      'Chia sẻ niềm vui, ý tưởng hoặc lời cảm ơn chân thành tới một người quan trọng trong ngày hôm nay.',
    reflectionPrompt:
      'Điều gì khiến tôi cảm thấy sống động và chân thật nhất khi làm?',
  },
  {
    number: 20,
    roman: 'XX',
    nameEn: 'Judgement',
    nameVi: 'Tiếng Gọi Thức Tỉnh',
    element: 'Lửa',
    keywords: ['Đánh giá lại', 'Tha thứ quá khứ', 'Bước lên tầm mới'],
    uprightMeaning:
      'Thời điểm nhìn lại chặng đường đã qua với lòng bao dung để rút ra bài học cốt lõi và bước sang một giai đoạn sống có chủ đích, sâu sắc hơn.',
    reversedMeaning:
      'Sự tự phán xét quá khắt khe về lỗi lầm cũ đang níu chân bạn trước tiếng gọi mới của cuộc sống.',
    practicalAdvice:
      'Viết một lá thư ngắn tha thứ cho chính mình ở phiên bản quá khứ và ghi rõ cam kết mới cho giai đoạn tiếp theo.',
    reflectionPrompt:
      'Bài học lớn nhất của năm qua đã chuẩn bị cho tôi bước vào vai trò mới nào?',
  },
  {
    number: 21,
    roman: 'XXI',
    nameEn: 'The World',
    nameVi: 'Thế Giới Viên Mãn',
    element: 'Đất',
    keywords: ['Trọn vẹn', 'Hoàn thành chu kỳ', 'Hòa nhập'],
    uprightMeaning:
      'Một chu kỳ quan trọng đã khép lại trọn vẹn và chín muồi. Bạn mang theo toàn bộ trí tuệ tích lũy được để bước vào một chân trời rộng mở hơn với tâm thế tự tại.',
    reversedMeaning:
      'Còn một vài mảnh ghép nhỏ dang dở cần hoàn tất nốt trước khi thực sự sang trang mới.',
    practicalAdvice:
      'Dành thời gian ghi nhận và ăn mừng một cột mốc bạn đã hoàn thành, sau đó khép gọn những việc còn tồn đọng.',
    reflectionPrompt:
      'Tôi đã trưởng thành hơn điều gì sau chu kỳ vừa hoàn tất?',
  },
];
