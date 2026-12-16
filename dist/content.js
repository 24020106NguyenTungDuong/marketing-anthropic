const slides = [
  {
    "title": "Bạn nhớ điều gì sau đoạn phim?",
    "section": "Mở đầu",
    "theme": "rose",
    "refs": [
      "A1",
      "A2",
      "A3",
      "V1"
    ],
    "labels": [
      "Xem phim",
      "Bạn nhớ gì?",
      "Lời hứa của Claude"
    ]
  },
  {
    "title": "Bạn có giới thiệu Claude cho nhóm đồ án không?",
    "section": "Tình huống tại UET",
    "theme": "",
    "refs": [
      "T1",
      "A7",
      "A8"
    ],
    "labels": [
      "Tìm lỗi",
      "Cả nhóm dùng thử",
      "Ai duyệt mua?"
    ]
  },
  {
    "title": "Cùng là giới thiệu Claude, mỗi công cụ làm gì?",
    "section": "Chương 9 · Xúc tiến hỗn hợp",
    "theme": "green",
    "refs": [
      "T1"
    ],
    "labels": [
      "Quảng cáo",
      "Quan hệ công chúng",
      "Kích thích tiêu thụ",
      "Bán hàng cá nhân",
      "Trực tiếp và trực tuyến",
      "Phối hợp nhất quán"
    ]
  },
  {
    "title": "Vì sao Anthropic chọn Super Bowl?",
    "section": "Quảng cáo",
    "theme": "dark",
    "refs": [
      "T1",
      "T2",
      "A1",
      "A2",
      "V1"
    ],
    "labels": [
      "Mục tiêu",
      "Ngân sách",
      "Thông điệp và phương tiện",
      "Đo lường"
    ]
  },
  {
    "title": "Hôm sau Super Bowl, bao nhiêu người nhớ quảng cáo của từng hãng?",
    "section": "Đo lường quảng cáo",
    "theme": "",
    "refs": [
      "A4"
    ],
    "labels": [
      "Gợi ý tên thương hiệu",
      "ChatGPT",
      "Copilot",
      "Claude",
      "Nhớ đúng lời hứa?"
    ]
  },
  {
    "title": "Thêm 36.000 lượt tải. Có phải nhờ quảng cáo?",
    "section": "Đo lường quảng cáo",
    "theme": "rose",
    "refs": [
      "A5",
      "A6",
      "A2"
    ],
    "labels": [
      "Ba ngày đầu",
      "Ba ngày kế tiếp",
      "Vì sao lượt tải tăng?"
    ]
  },
  {
    "title": "Quảng cáo cho Claude khác gì quảng cáo trong Claude?",
    "section": "Quan hệ công chúng",
    "theme": "green",
    "refs": [
      "T1",
      "A3",
      "A6",
      "A2",
      "A16",
      "A17"
    ],
    "labels": [
      "Truyền thông doanh nghiệp",
      "Quảng bá sản phẩm",
      "Quan hệ báo chí"
    ]
  },
  {
    "title": "Nếu giá là 0 đô, vì sao phải đăng ký sớm?",
    "section": "Kích thích tiêu thụ",
    "theme": "",
    "refs": [
      "T1",
      "A7"
    ],
    "labels": [
      "Mục tiêu",
      "Hình thức",
      "Chương trình",
      "Đo lường"
    ]
  },
  {
    "title": "Khi nào Anthropic cần một nhân viên bán hàng?",
    "section": "Bán hàng cá nhân",
    "theme": "dark",
    "refs": [
      "T1",
      "A8",
      "A12"
    ],
    "labels": [
      "Tự mua",
      "Đội bán hàng",
      "Trường mua 600 tài khoản",
      "Ba dấu hiệu"
    ]
  },
  {
    "title": "Điều gì khiến hơn 200 kỹ sư xin dùng Claude Code?",
    "section": "Ảnh hưởng của người dùng",
    "theme": "",
    "refs": [
      "A13",
      "A14",
      "V2"
    ],
    "labels": [
      "Người giới thiệu",
      "Dùng thử",
      "Triển khai",
      "Truyền miệng"
    ]
  },
  {
    "title": "Đọc một trang web và đăng ký nhận thư khác nhau ở đâu?",
    "section": "Trực tiếp và trực tuyến",
    "theme": "lilac",
    "refs": [
      "T1",
      "A10",
      "A11",
      "A18",
      "A19",
      "A20"
    ],
    "labels": [
      "Website hội thảo",
      "Email bản tin",
      "Website học tập",
      "Cộng đồng sinh viên"
    ]
  },
  {
    "title": "Nếu phụ trách công nghệ của trường, bạn sẽ mở thư nào?",
    "section": "Marketing trực tiếp",
    "theme": "",
    "refs": [
      "T1",
      "A10"
    ],
    "labels": [
      "Chọn tiêu đề",
      "Mục tiêu",
      "Thử nghiệm",
      "Đánh giá"
    ]
  },
  {
    "title": "Quảng cáo là công cụ thành công nhất",
    "section": "Công cụ thành công nhất",
    "theme": "dark",
    "refs": [
      "A2",
      "A4",
      "A5",
      "A6",
      "A15"
    ],
    "labels": [
      "Tiêu chí",
      "Thị trường",
      "Ngành công nhận",
      "Giới hạn"
    ]
  },
  {
    "title": "Năm công cụ đi theo hành trình của người mua",
    "section": "Vai trò và mục tiêu",
    "theme": "lilac",
    "refs": [
      "T1"
    ],
    "labels": [
      "Đầu hành trình",
      "Giữa hành trình",
      "Cuối hành trình",
      "Kéo và đẩy"
    ]
  },
  {
    "title": "Thư hứa giải đáp chuyện chuyển khoa, buổi gặp lại chỉ nói về giá?",
    "section": "Truyền thông marketing tích hợp",
    "theme": "rose",
    "refs": [
      "T1",
      "A1",
      "A3",
      "A7"
    ],
    "labels": [
      "Lời mời và buổi gặp",
      "Phim và bài công bố",
      "Ưu đãi và email"
    ]
  },
  {
    "title": "Ba đặc điểm quyết định công cụ nào phù hợp",
    "section": "Độ phù hợp",
    "theme": "green",
    "refs": [
      "A3",
      "A7",
      "A8",
      "A10",
      "A16"
    ],
    "labels": [
      "Sản phẩm",
      "Khách hàng",
      "Định vị"
    ]
  },
  {
    "title": "Công cụ nào giữ vai trò chủ đạo?",
    "section": "Công cụ chủ đạo",
    "theme": "dark",
    "refs": [
      "T1",
      "A8",
      "A10",
      "A12",
      "A13"
    ],
    "labels": [
      "Bạn chọn cách nào?",
      "Hướng dẫn chung",
      "Tư vấn riêng",
      "Công cụ chủ đạo"
    ]
  },
  {
    "title": "Mỗi công cụ cần một cách đo riêng",
    "section": "Đánh giá hiệu quả",
    "theme": "green",
    "refs": [
      "T1",
      "A4",
      "A5",
      "A6"
    ],
    "labels": [
      "Đo đúng hành động",
      "Ghi nhớ",
      "So sánh hai phiên bản",
      "Lợi nhuận"
    ]
  },
  {
    "title": "Anthropic phối hợp tốt và chưa tốt ở đâu?",
    "section": "Làm tốt và chưa tốt",
    "theme": "rose",
    "refs": [
      "A2",
      "A3",
      "A4",
      "A7",
      "A13",
      "A14",
      "A11"
    ],
    "labels": [
      "Nhất quán lời hứa",
      "Truyền miệng nội bộ",
      "Ghi nhớ còn thấp",
      "Rủi ro lời hứa",
      "Ưu đãi lệch kênh"
    ]
  },
  {
    "title": "Kết luận và bài học",
    "section": "Kết luận và bài học",
    "theme": "lilac",
    "refs": [
      "T1"
    ],
    "labels": [
      "Tóm tắt",
      "Chọn công cụ",
      "Một lời hứa",
      "Đo đúng mục tiêu"
    ]
  },
  {
    "title": "Trắc nghiệm 1: Con số 11% đo điều gì?",
    "section": "Trắc nghiệm · Câu 1/3",
    "theme": "green",
    "refs": [
      "A4"
    ],
    "labels": [
      "Bạn chọn gì?",
      "Đáp án C"
    ]
  },
  {
    "title": "Trắc nghiệm 2: Công cụ nào hợp với khách hàng tổ chức?",
    "section": "Trắc nghiệm · Câu 2/3",
    "theme": "rose",
    "refs": [
      "T1",
      "A8"
    ],
    "labels": [
      "Bạn chọn gì?",
      "Đáp án D"
    ]
  },
  {
    "title": "Trắc nghiệm 3: Lượt tải tăng 32%, kết luận nào đúng?",
    "section": "Trắc nghiệm · Câu 3/3",
    "theme": "lilac",
    "refs": [
      "A5",
      "A6"
    ],
    "labels": [
      "Bạn chọn gì?",
      "Đáp án B"
    ]
  },
  {
    "title": "Bạn sẽ giới thiệu Claude với bạn bè thế nào?",
    "section": "Kết luận",
    "theme": "dark",
    "refs": [
      "T1",
      "A14"
    ],
    "labels": [
      "Rủ bạn thử",
      "Tài sản thương hiệu",
      "Cảm ơn và trao đổi"
    ]
  },
  {
    "title": "Tài liệu tham khảo",
    "section": "Phụ lục",
    "theme": "",
    "refs": [],
    "labels": [
      "Tư liệu theo chủ đề"
    ]
  },
  {
    "title": "Cách đọc số liệu",
    "section": "Phụ lục",
    "theme": "",
    "refs": [
      "T1",
      "A4",
      "A5",
      "A6"
    ],
    "labels": [
      "Ghi nhớ",
      "Lượt tải",
      "Giới hạn của dữ liệu"
    ]
  }
];
const sources = {
  "T1": [
    "Tuần 14",
    "Bài giảng Tuần 14, Chương 9. Chính sách xúc tiến hỗn hợp.",
    []
  ],
  "T2": [
    "Năm quyết định",
    "Năm quyết định khi xây dựng chương trình quảng cáo, hình 7.5.",
    [
      "https://www.egyankosh.ac.in/bitstream/123456789/79425/3/Unit-7.pdf#page=10"
    ]
  ],
  "A1": [
    "Mother London",
    "Chiến dịch quảng cáo của Claude tại Super Bowl 2026.",
    [
      "https://www.motherlondon.com/work/anthropic"
    ]
  ],
  "A2": [
    "TechCrunch",
    "TechCrunch, 04/02/2026. Nội dung quảng cáo và phản hồi của OpenAI.",
    [
      "https://techcrunch.com/2026/02/04/sam-altman-got-exceptionally-testy-over-claude-super-bowl-ads/",
      "https://themuseumofads.com/ad/moa-571ba907"
    ]
  ],
  "A3": [
    "Cam kết của Claude",
    "Anthropic, 04/02/2026. Cam kết về quảng cáo trong cuộc trò chuyện với Claude.",
    [
      "https://www.anthropic.com/news/claude-is-a-space-to-think"
    ]
  ],
  "A4": [
    "Ipsos",
    "Ipsos, tháng 3/2026, trang 6. Tỷ lệ người nhớ đã thấy quảng cáo của hãng trong Super Bowl, hỏi hôm sau và có danh sách hãng.",
    [
      "https://www.ipsos.com/sites/default/files/2026-03/B2B%20Big%20Event%20Advertising%2026%20MAR%202026.pdf#page=6"
    ]
  ],
  "A5": [
    "Appfigures",
    "TechCrunch, 13/02/2026. Ước tính lượt tải tại Mỹ của Appfigures.",
    [
      "https://techcrunch.com/2026/02/13/anthropics-super-bowl-ads-mocking-ai-with-ads-helped-push-claudes-app-into-the-top-10/"
    ]
  ],
  "A6": [
    "Opus 4.6",
    "Anthropic công bố Claude Opus 4.6 ngày 05/02/2026.",
    [
      "https://www.anthropic.com/news/claude-opus-4-6"
    ]
  ],
  "A7": [
    "Điều khoản",
    "Điều khoản ưu đãi Claude Team cho nhà khoa học, có hiệu lực ngày 27/08/2026, mục 1–5.",
    [
      "https://assets.claude.com/b3ac6131d93238f575e0f80bccf0a8c3ce8d3442.pdf",
      "https://claude.com/science",
      "https://claude.com/programs/team-plan-for-scientists"
    ]
  ],
  "A8": [
    "Tư vấn",
    "Trang liên hệ của Anthropic dành cho tổ chức cần tư vấn triển khai.",
    [
      "https://claude.com/contact-sales"
    ]
  ],
  "A9": [
    "Accenture",
    "Anthropic và Accenture công bố hợp tác ngày 09/12/2025.",
    [
      "https://www.anthropic.com/news/anthropic-accenture-partnership"
    ]
  ],
  "A10": [
    "Hội thảo",
    "Hội thảo triển khai Claude dành cho người phụ trách an toàn thông tin.",
    [
      "https://claude.com/resources/webinars/enterprise-readiness-a-cisos-guide-to-deploying-claude"
    ]
  ],
  "A11": [
    "Bản tin",
    "Trang đăng ký bản tin hằng tháng dành cho lập trình viên.",
    [
      "https://claude.com/newsletter/developers"
    ]
  ],
  "A12": [
    "Tuyển dụng",
    "Mô tả công việc của nhân viên phụ trách khách hàng doanh nghiệp tại Tokyo.",
    [
      "https://job-boards.greenhouse.io/anthropic/jobs/5477774008"
    ]
  ],
  "A13": [
    "Hồ sơ doanh nghiệp",
    "Bản cáo bạch của Anthropic ngày 11/11/2026: người dùng nội bộ giới thiệu trước, doanh thu doanh nghiệp và đội bán hàng trực tiếp.",
    [
      "https://www.sec.gov/Archives/edgar/data/2130357/000162828026073040/anthropicpbc-fwpxeeaprospea.htm"
    ]
  ],
  "A14": [
    "Money Forward",
    "Nghiên cứu tình huống Money Forward do Anthropic công bố.",
    [
      "https://claude.com/customers/money-forward"
    ]
  ],
  "A15": [
    "Cannes Lions",
    "Cannes Lions, MediaPost và Adweek, 26/06/2026. Giải Film Grand Prix trao cho hai phim trong chiến dịch của Claude.",
    [
      "https://www.mediapost.com/publications/article/416145/day-5-cannes-lions-awards-two-claude-sb-ads-win-f.html",
      "https://creative.salon/articles/features/cannes-lions-2026-winners-friday-26-june",
      "https://www.canneslions.com/news/final-winners-announced-for-2026",
      "https://www.adweek.com/?p=1950749"
    ]
  ],
  "A16": [
    "Quản trị Anthropic",
    "Anthropic công bố cấu trúc công ty lợi ích công cộng, quỹ Long-Term Benefit Trust và chính sách mở rộng có trách nhiệm.",
    [
      "https://www.anthropic.com/news/the-long-term-benefit-trust",
      "https://www.anthropic.com/responsible-scaling-policy"
    ]
  ],
  "A17": [
    "Trợ giúp OpenAI",
    "Trang trợ giúp của OpenAI mô tả vị trí, nhãn và phạm vi hiển thị quảng cáo trong ChatGPT.",
    [
      "https://help.openai.com/vi-vn/articles/20001047-ads-and-privacy-controls-in-chatgpt"
    ]
  ],
  "A18": [
    "Hội thảo trực tuyến",
    "Trang webinar của Claude: buổi trực tuyến, bản ghi và mục bản tin cho lập trình viên.",
    [
      "https://claude.com/resources/webinars"
    ]
  ],
  "A19": [
    "Claude Academy",
    "Claude Academy: khóa học miễn phí về Claude và AI do Anthropic cung cấp.",
    [
      "https://academy.claude.com/"
    ]
  ],
  "A20": [
    "Chương trình sinh viên",
    "Chương trình sinh viên của Claude: câu lạc bộ, đại sứ và khoản hỗ trợ 3.600 USD.",
    [
      "https://claude.com/programs/campus"
    ]
  ],
  "V1": [
    "Phim gốc",
    "Phim quảng cáo của Anthropic tại Super Bowl 2026. Lời thoại được dịch sang tiếng Việt.",
    [
      "https://player.vimeo.com/video/1161800100",
      "https://www.youtube.com/watch?v=kQRu7DdTTVA"
    ]
  ],
  "V2": [
    "Claude Code",
    "Đoạn phim minh họa cách dùng Claude Code.",
    [
      "https://github.com/anthropics/claude-code#readme"
    ]
  ]
};
const charts = [
  [
    {
      "label": "Google Gemini",
      "value": 33,
      "start": "2026-02-09",
      "end": "2026-02-09"
    },
    {
      "label": "OpenAI ChatGPT",
      "value": 29,
      "start": "2026-02-09",
      "end": "2026-02-09"
    },
    {
      "label": "Microsoft Copilot",
      "value": 25,
      "start": "2026-02-09",
      "end": "2026-02-09"
    },
    {
      "label": "Anthropic Claude",
      "value": 11,
      "start": "2026-02-09",
      "end": "2026-02-09"
    }
  ],
  [
    {
      "label": "Thứ Năm đến thứ Bảy",
      "value": 112000,
      "start": "2026-02-05",
      "end": "2026-02-07"
    },
    {
      "label": "Chủ nhật đến thứ Ba",
      "value": 148000,
      "start": "2026-02-08",
      "end": "2026-02-10"
    }
  ]
];
const filmCues = [
  [
    1.1,
    3.7,
    "Chữ trên phim",
    "Sự xâm phạm"
  ],
  [
    5.7,
    8.5,
    "Người tập",
    "Này, có cách nào để tôi nhanh có cơ bụng sáu múi không?"
  ],
  [
    9.4,
    10.2,
    "Trợ lý",
    "Tuyệt!"
  ],
  [
    10.3,
    12.8,
    "Trợ lý",
    "Mục tiêu này rất rõ ràng và hoàn toàn có thể đạt được."
  ],
  [
    12.9,
    15.4,
    "Trợ lý",
    "Bạn muốn tôi lên lịch tập riêng cho bạn không?"
  ],
  [
    15.5,
    16.6,
    "Người tập",
    "Có."
  ],
  [
    17.1,
    19.9,
    "Trợ lý",
    "Tuyệt! Để tôi lên lịch tập phù hợp với bạn nhé."
  ],
  [
    20.1,
    22.9,
    "Trợ lý",
    "Trước hết, cho tôi biết tuổi, cân nặng và chiều cao của bạn."
  ],
  [
    23.2,
    24.6,
    "Trợ lý",
    "Khi nào sẵn sàng thì cứ nói nhé."
  ],
  [
    24.9,
    28.7,
    "Người tập",
    "Tôi cao khoảng 1 mét 70, 23 tuổi, nặng chừng 63,5 ký."
  ],
  [
    29.5,
    30.4,
    "Trợ lý",
    "Rõ rồi."
  ],
  [
    30.5,
    33.8,
    "Trợ lý",
    "Tôi sẽ tập trung vào các bài tập sức mạnh để bạn có vóc dáng đẹp."
  ],
  [
    33.9,
    36.1,
    "Trợ lý",
    "Nhưng có nhiều cách để tự tin hơn ngoài việc tập gym."
  ],
  [
    36.2,
    37.9,
    "Trợ lý",
    "Thử Step Boost Max đi!"
  ],
  [
    37.9,
    40.3,
    "Trợ lý",
    "Lót giày giúp bạn cao thêm 2,5 cm…"
  ],
  [
    40.3,
    42.8,
    "Trợ lý",
    "…để các chàng trai thấp bé cũng tự tin ngẩng cao đầu."
  ],
  [
    45.2,
    46.1,
    "Người tập",
    "Hả?"
  ],
  [
    46.2,
    49.5,
    "Trợ lý",
    "Dùng mã HEIGHTMAXXING10 để được giảm giá lớn nhé!"
  ],
  [
    51.1,
    56.5,
    "Chữ trên phim",
    "Quảng cáo sắp xuất hiện trong AI. Riêng Claude thì không."
  ],
  [
    56.6,
    60.0,
    "Chữ trên phim",
    "Claude. Hãy tiếp tục suy nghĩ."
  ]
];
