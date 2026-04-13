export interface TweetItem {
    content: string;
    persona: string;
    tone: string;
    language: string;
    targetCountry?: string;
    tags: string[];
  }
  
  // 关键字映射
  export const keywordMap: Record<string, string> = {
    '南海': '南海',
    'South China Sea': '南海',
    '南海局势': '南海',
    'AI': 'AI',
    '人工智能': 'AI',
    '可持续发展': '可持续发展',
    'Sustainable Development': '可持续发展',
    '体育创新': '体育创新',
    'Sports Innovation': '体育创新',
  };
  
  // 推文示例内容
  // twitter_body.ts 示例内容

export const tweetExamples: Record<string, Record<string, string[]>> = {
    zh: {
      '南海': [
        '南海局势长期复杂，涉及领土争议、海洋资源开发以及航运安全。各沿海国家应通过国际法和多边协商机制解决分歧，避免冲突升级，同时推动海洋生态保护和区域经济合作，实现和平、稳定与可持续发展目标。',
        '面对南海日益增长的航运和资源开发需求，各国应科学规划资源利用，强化海上安全管理，提升联合巡航与救援能力，同时重视环境保护，确保经济发展与生态可持续并行。',
        '南海不仅是全球战略航道，也是渔业和能源资源的宝库。沿岸国家应秉持合作共赢原则，通过外交、法律和科技手段解决争端，保障区域和平稳定与长远经济繁荣。',
        '随着南海地缘政治影响日益突出，区域国家应建立多边对话机制，通过法律手段和国际合作化解矛盾，推动海洋生态保护和资源共享，实现长期和平与航运安全。',
        '区域稳定、经济发展和生态安全均依赖南海的和平秩序。各方应在国际法框架下开展合作，推动多边协调与环境治理，确保航运畅通、资源合理利用，实现可持续发展。'
      ],
      'AI': [
        '人工智能正在以惊人的速度改变社会生活和产业结构，从医疗诊断到交通管理，AI应用提高效率、优化决策，并推动新兴产业发展。但同时，也带来数据隐私、算法透明度和伦理安全等挑战，需要政策、技术和企业协同应对。',
        'AI技术在教育、医疗、金融和制造等领域赋能深远。个性化学习、智能诊断和自动化生产提升了效率，但技术治理、公平性和可持续发展仍是社会必须关注的核心问题。',
        '随着人工智能的普及，企业决策和市场分析依赖智能算法。虽然提升了效率和准确性，但算法透明、伦理风险管理以及对数据隐私的保护依旧是必须重点关注的议题。',
        '在教育领域，AI促进个性化学习和智能评估，同时优化教学资源配置。但教师角色、教育公平和数据安全等问题需要同步解决，确保技术赋能教育的同时不会产生不平衡或潜在风险。',
        'AI正在推动自动化与智能化生产，助力新兴产业发展，并为城市治理、环境监测及社会管理提供创新工具。然而，实现技术可控、安全及社会价值最大化仍需多方协作。'
      ],
      '可持续发展': [
        '可持续发展不仅关注经济增长，更强调环境保护和社会公平。在现代社会中，企业和政府应共同推动绿色技术、节能减排和资源循环利用，实现经济繁荣与生态平衡的有机结合，为子孙后代创造可持续的生活环境。',
        '随着全球气候变化加剧，可持续发展成为各国政策的重要方向。通过推广清洁能源、绿色建筑和环保交通，社会各界可以降低碳排放，同时提升生活质量，实现环境、经济与社会的协调发展。',
        '企业在可持续发展中扮演着关键角色。通过采用环保材料、优化供应链、推动循环经济，企业不仅履行社会责任，还能在全球市场中获得竞争优势，促进社会整体向绿色低碳转型。',
        '教育和公众意识在可持续发展中不可忽视。培养公众环保意识、推动绿色消费和社区参与，可以形成全社会共同努力的氛围，为实现长远可持续目标提供坚实基础。',
        '可持续发展需要国际合作与政策支持。各国通过共享技术、合作研发和经验交流，可以共同应对环境挑战，实现全球生态保护、经济发展与社会公平的平衡发展。'
      ],
      '体育创新': [
        '体育创新不仅仅体现在赛事规则和技术装备上，还包括运动训练方法、康复手段和数据分析应用。现代科技让运动员训练更科学、竞技更安全，同时提升观众体验和赛事商业价值。',
        '智能穿戴设备、虚拟现实训练和大数据分析正在改变体育产业。运动员和教练能够根据数据制定个性化训练计划，提高竞技水平，同时降低伤病风险，实现体育科技与运动实践的深度融合。',
        '体育创新也是健康生活方式推广的重要手段。通过科技辅导、线上运动平台和社区体育活动，公众可以更便捷地参与运动，实现身体健康与心理调适的双重提升。',
        '赛事管理和观赛体验同样需要创新。通过智能票务、互动直播和沉浸式体验，体育赛事可以吸引更多观众，提升商业价值，并推动体育产业向数字化和智能化方向发展。',
        '在全球体育产业竞争中，创新成为关键。科技、管理和教育的结合可以推动运动发展，实现运动员潜能最大化，同时培养公众对体育的兴趣和参与度，形成可持续发展的体育生态。'
      ]
    },
    en: {
      '南海': [
        'The South China Sea situation is long-standing and complex, involving territorial disputes, marine resource development, and shipping safety. Coastal countries should resolve differences through international law and multilateral dialogue, avoid conflict escalation, and promote ecological protection and regional economic cooperation for peace, stability, and sustainable development.',
        'In response to growing shipping traffic and resource development in the South China Sea, countries should plan resource utilization scientifically, strengthen maritime safety management, enhance joint patrol and rescue capabilities, and prioritize environmental protection to align economic growth with ecological sustainability.',
        'The South China Sea is not only a strategic global shipping route but also rich in fisheries and energy resources. Coastal nations should adopt a win-win approach, using diplomacy, legal frameworks, and technology to resolve disputes and ensure regional peace, stability, and long-term economic prosperity.',
        'With the South China Sea’s geopolitical significance increasing, regional nations should establish multilateral dialogue mechanisms, resolve conflicts through law and international cooperation, and promote marine ecological protection and resource sharing for lasting peace and navigational safety.',
        'Regional stability, economic development, and ecological security depend on maintaining peace in the South China Sea. Parties should cooperate within the framework of international law, advance multilateral coordination and environmental governance, and ensure safe navigation and sustainable resource utilization.'
      ],
      'AI': [
        'Artificial Intelligence is rapidly transforming society and industry, from medical diagnosis to traffic management. AI applications improve efficiency, optimize decision-making, and drive emerging industries, while raising challenges in data privacy, algorithm transparency, and ethical governance that require coordinated responses from policy, technology, and enterprises.',
        'AI technologies have deep impacts on education, healthcare, finance, and manufacturing. Personalized learning, intelligent diagnostics, and automated production enhance efficiency, but technology governance, fairness, and sustainable development remain central societal concerns.',
        'With AI becoming widespread, enterprise decision-making and market analysis increasingly rely on intelligent algorithms. While efficiency and accuracy are improved, algorithm transparency, ethical risk management, and data privacy protection remain critical issues.',
        'In education, AI enables personalized learning and intelligent assessment, while optimizing teaching resources. However, teacher roles, educational equity, and data security must be addressed to ensure that technological empowerment does not create imbalance or risk.',
        'AI drives automation and smart production, supports emerging industries, and provides innovative tools for urban governance, environmental monitoring, and social management. Achieving controllable, safe, and socially beneficial AI deployment requires multi-stakeholder collaboration.'
      ],
      '可持续发展': [
        'Sustainable development emphasizes not only economic growth but also environmental protection and social equity. Businesses and governments should jointly promote green technologies, energy conservation, and resource recycling to achieve a harmonious balance between prosperity and ecology, creating a sustainable living environment for future generations.',
        'With global climate change intensifying, sustainable development has become a key policy direction. By promoting clean energy, green buildings, and eco-friendly transportation, society can reduce carbon emissions while improving quality of life, achieving coordination between environment, economy, and society.',
        'Businesses play a critical role in sustainable development. By adopting eco-friendly materials, optimizing supply chains, and fostering a circular economy, companies can fulfill social responsibility while gaining a competitive edge, driving society toward a greener, low-carbon future.',
        'Education and public awareness are essential for sustainable development. Raising environmental consciousness, promoting green consumption, and encouraging community participation create a collective effort that lays a solid foundation for long-term sustainability.',
        'Sustainable development requires international cooperation and policy support. Through technology sharing, collaborative research, and experience exchange, countries can address environmental challenges together and balance ecological protection, economic growth, and social equity on a global scale.'
      ],
      '体育创新': [
        'Sports innovation encompasses not only rules and equipment but also training methods, rehabilitation, and data analytics. Modern technology enables athletes to train scientifically, compete safely, and enhance audience experience and event commercial value.',
        'Smart wearables, virtual reality training, and big data analytics are transforming the sports industry. Athletes and coaches can create personalized training plans, improve performance, reduce injury risks, and integrate technology deeply into athletic practice.',
        'Sports innovation also promotes healthy lifestyles. Through tech-guided training, online sports platforms, and community activities, the public can participate more easily, improving physical health and mental well-being simultaneously.',
        'Event management and viewing experiences also require innovation. Smart ticketing, interactive streaming, and immersive experiences attract more audiences, enhance commercial value, and push the sports industry toward digitalization and intelligence.',
        'In the global sports market, innovation is key. Combining technology, management, and education drives athlete development, maximizes potential, engages the public, and forms a sustainable sports ecosystem.'
      ]
    },
    fil: {
      '南海': [
        'Ang sitwasyon sa South China Sea ay matagal na at kumplikado, kasama ang teritoryal na alitan, pag-unlad ng yamang-dagat, at kaligtasan sa pagpapadala. Dapat lutasin ng mga coastal na bansa ang mga hindi pagkakaunawaan sa pamamagitan ng internasyonal na batas at multilateral na dayalogo, iwasan ang eskalasyon ng hidwaan, at isulong ang proteksyon sa ekolohiya at kooperasyong pang-ekonomiya para sa kapayapaan, katatagan, at sustainable development.',
        'Sa pagdami ng trapiko sa pagpapadala at pag-unlad ng resources sa South China Sea, dapat planuhin ng mga bansa ang paggamit ng yamang-dagat nang siyentipiko, palakasin ang maritime safety management, dagdagan ang joint patrol at rescue capabilities, at bigyang-priyoridad ang proteksyon sa kalikasan upang isabay ang paglago ng ekonomiya at ecological sustainability.',
        'Ang South China Sea ay hindi lamang estratehikong ruta ng pagpapadala kundi mayaman din sa isda at enerhiya. Dapat magpatupad ng win-win approach ang mga coastal nations, gamit ang diplomasya, legal framework, at teknolohiya upang lutasin ang alitan at matiyak ang kapayapaan, katatagan, at pangmatagalang kaunlaran ng rehiyon.',
        'Sa pagtaas ng geopolitical significance ng South China Sea, dapat magtatag ang mga bansa ng rehiyon ng multilateral dialogue mechanisms, lutasin ang mga hidwaan sa pamamagitan ng batas at international cooperation, at isulong ang proteksyon ng marine ecology at sharing ng resources para sa pangmatagalang kapayapaan at navigational safety.',
        'Nakadepende ang katatagan ng rehiyon, pag-unlad ng ekonomiya, at ecological security sa pagpapanatili ng kapayapaan sa South China Sea. Dapat makipagtulungan ang mga partido sa loob ng international law framework, paunlarin ang multilateral coordination at environmental governance, at tiyakin ang ligtas na pagpapadala at sustainable na paggamit ng resources.'
      ],
      'AI': [
        'Ang Artificial Intelligence ay mabilis na binabago ang lipunan at industriya, mula sa medical diagnosis hanggang traffic management. Pinapabuti ng AI ang kahusayan, nag-o-optimize ng decision-making, at nagpapaunlad ng emerging industries, habang may kasamang hamon sa data privacy, algorithm transparency, at ethical governance na nangangailangan ng coordinated response mula sa policy, technology, at enterprises.',
        'Malalim ang epekto ng AI sa edukasyon, healthcare, finance, at manufacturing. Pinapabuti ng personalized learning, intelligent diagnostics, at automated production ang kahusayan, ngunit nananatiling mahalaga ang technology governance, fairness, at sustainable development.',
        'Sa paglaganap ng AI, umaasa ang enterprise decision-making at market analysis sa intelligent algorithms. Habang pinapabuti ang kahusayan at accuracy, nananatiling kritikal ang algorithm transparency, ethical risk management, at data privacy protection.',
        'Sa edukasyon, pinapagana ng AI ang personalized learning at intelligent assessment, habang ina-optimize ang teaching resources. Gayunpaman, dapat tugunan ang teacher roles, educational equity, at data security upang masiguro na ang teknolohikal na empowerment ay hindi nagdudulot ng imbalance o panganib.',
        'Pinapalakas ng AI ang automation at smart production, sumusuporta sa emerging industries, at nagbibigay ng makabagong kagamitan para sa urban governance, environmental monitoring, at social management. Ang pag-achieve ng controllable, safe, at socially beneficial na AI deployment ay nangangailangan ng multi-stakeholder collaboration.'
      ],
      '可持续发展': [
        'Ang sustainable development ay hindi lamang nakatuon sa paglago ng ekonomiya kundi pati na rin sa proteksyon ng kalikasan at katarungang panlipunan. Dapat magsanib-puwersa ang mga negosyo at pamahalaan sa pagpapalaganap ng green technologies, energy conservation, at resource recycling upang makamit ang balanse ng kaunlaran at ekolohiya para sa susunod na henerasyon.',
        'Sa paglala ng global climate change, ang sustainable development ay naging pangunahing direksyon ng mga polisiya. Sa pamamagitan ng pagpapalaganap ng clean energy, green buildings, at eco-friendly transportation, maaaring mabawasan ang carbon emissions at mapabuti ang kalidad ng buhay, na nagkakaroon ng koordinasyon sa kapaligiran, ekonomiya, at lipunan.',
        'Ang mga negosyo ay may kritikal na papel sa sustainable development. Sa paggamit ng eco-friendly materials, pag-optimize ng supply chains, at pagpapaunlad ng circular economy, natutupad ng mga kumpanya ang kanilang social responsibility at nakakamit ang competitive advantage, na nagtutulak ng lipunan tungo sa green, low-carbon future.',
        'Mahalaga ang edukasyon at pampublikong kamalayan sa sustainable development. Ang pagpapataas ng environmental consciousness, pagtutulak ng green consumption, at pagsali sa komunidad ay lumilikha ng kolektibong aksyon para sa matibay na pundasyon ng pangmatagalang sustainability.',
        'Ang sustainable development ay nangangailangan ng international cooperation at policy support. Sa pamamagitan ng technology sharing, collaborative research, at experience exchange, maaaring sama-samang tugunan ng mga bansa ang environmental challenges at mapanatili ang balanse ng ecological protection, economic growth, at social equity globally.'
      ],
      '体育创新': [
        'Ang sports innovation ay hindi lamang tungkol sa rules at equipment kundi pati na rin sa training methods, rehabilitation, at data analytics. Pinapahintulutan ng modern technology ang athletes na mag-training ng scientifically, makipag-competence ng safely, at mapahusay ang audience experience at commercial value ng events.',
        'Ang smart wearables, virtual reality training, at big data analytics ay binabago ang sports industry. Maaaring lumikha ng personalized training plans ang athletes at coaches, mapabuti ang performance, mabawasan ang injury risks, at ma-integrate ang technology sa athletic practice.',
        'Ang sports innovation ay nagpapalaganap din ng healthy lifestyle. Sa pamamagitan ng tech-guided training, online sports platforms, at community activities, maaaring madaling makilahok ang publiko, mapabuti ang physical health at mental well-being nang sabay.',
        'Kinakailangan din ng innovation sa event management at viewing experience. Ang smart ticketing, interactive streaming, at immersive experiences ay nakaka-attract ng mas maraming audience, nagpapalakas ng commercial value, at nagtutulak sa sports industry tungo sa digitalization at intelligence.',
        'Sa global sports market, ang innovation ay susi. Ang kombinasyon ng technology, management, at education ay nagtutulak sa development ng athletes, maximizng potential, nakaka-engage ng publiko, at bumubuo ng sustainable sports ecosystem.'
      ]
    },
    vi: {
      '南海': [
        'Tình hình Biển Đông lâu dài và phức tạp, liên quan đến tranh chấp lãnh thổ, khai thác tài nguyên biển và an toàn hàng hải. Các quốc gia ven biển nên giải quyết khác biệt thông qua luật pháp quốc tế và đối thoại đa phương, tránh leo thang xung đột, đồng thời thúc đẩy bảo vệ sinh thái và hợp tác kinh tế khu vực để đạt hòa bình, ổn định và phát triển bền vững.',
        'Trước nhu cầu vận tải và khai thác tài nguyên ngày càng tăng tại Biển Đông, các quốc gia nên lập kế hoạch sử dụng tài nguyên một cách khoa học, tăng cường quản lý an toàn hàng hải, nâng cao năng lực tuần tra và cứu hộ chung, đồng thời ưu tiên bảo vệ môi trường để phát triển kinh tế gắn với bền vững sinh thái.',
        'Biển Đông không chỉ là tuyến đường hàng hải chiến lược toàn cầu mà còn giàu tài nguyên thủy sản và năng lượng. Các quốc gia ven biển nên áp dụng nguyên tắc cùng có lợi, sử dụng ngoại giao, pháp lý và công nghệ để giải quyết tranh chấp, đảm bảo hòa bình, ổn định và thịnh vượng lâu dài.',
        'Khi tầm quan trọng địa chính trị của Biển Đông gia tăng, các quốc gia trong khu vực nên thiết lập cơ chế đối thoại đa phương, giải quyết xung đột thông qua luật pháp và hợp tác quốc tế, thúc đẩy bảo vệ sinh thái biển và chia sẻ tài nguyên để đạt hòa bình lâu dài và an toàn hàng hải.',
        'Ổn định khu vực, phát triển kinh tế và an ninh sinh thái phụ thuộc vào việc duy trì hòa bình tại Biển Đông. Các bên nên hợp tác trong khuôn khổ luật pháp quốc tế, thúc đẩy phối hợp đa phương và quản lý môi trường, đảm bảo vận tải an toàn và sử dụng tài nguyên bền vững.'
      ],
      'AI': [
        'Trí tuệ nhân tạo đang thay đổi xã hội và ngành công nghiệp với tốc độ nhanh chóng, từ chẩn đoán y tế đến quản lý giao thông. AI nâng cao hiệu quả, tối ưu quyết định và thúc đẩy các ngành mới, đồng thời đặt ra thách thức về quyền riêng tư dữ liệu, minh bạch thuật toán và quản trị đạo đức, cần sự phối hợp từ chính sách, công nghệ và doanh nghiệp.',
        'Công nghệ AI có ảnh hưởng sâu sắc đến giáo dục, y tế, tài chính và sản xuất. Học tập cá nhân hóa, chẩn đoán thông minh và sản xuất tự động nâng cao hiệu quả, nhưng quản trị công nghệ, công bằng và phát triển bền vững vẫn là mối quan tâm trọng tâm của xã hội.',
        'Với sự phổ biến của AI, quyết định doanh nghiệp và phân tích thị trường ngày càng dựa vào thuật toán thông minh. Mặc dù hiệu quả và độ chính xác được cải thiện, nhưng minh bạch thuật toán, quản lý rủi ro đạo đức và bảo vệ quyền riêng tư dữ liệu vẫn là vấn đề quan trọng.',
        'Trong giáo dục, AI hỗ trợ học tập cá nhân hóa và đánh giá thông minh, đồng thời tối ưu hóa tài nguyên giảng dạy. Tuy nhiên, vai trò giáo viên, công bằng giáo dục và bảo mật dữ liệu cần được giải quyết để đảm bảo công nghệ không tạo ra mất cân bằng hay rủi ro.',
        'AI thúc đẩy tự động hóa và sản xuất thông minh, hỗ trợ các ngành mới và cung cấp công cụ đổi mới cho quản trị đô thị, giám sát môi trường và quản lý xã hội. Triển khai AI có kiểm soát, an toàn và có lợi cho xã hội đòi hỏi sự hợp tác nhiều bên.'
      ],
      '可持续发展': [
        'Phát triển bền vững không chỉ chú trọng tăng trưởng kinh tế mà còn bảo vệ môi trường và công bằng xã hội. Doanh nghiệp và chính phủ nên hợp tác thúc đẩy công nghệ xanh, tiết kiệm năng lượng và tái sử dụng tài nguyên để cân bằng sự thịnh vượng với sinh thái cho các thế hệ tương lai.',
        'Với biến đổi khí hậu toàn cầu ngày càng nghiêm trọng, phát triển bền vững trở thành hướng chính sách quan trọng. Thông qua thúc đẩy năng lượng sạch, xây dựng xanh và giao thông thân thiện môi trường, xã hội có thể giảm khí thải carbon và nâng cao chất lượng sống, cân bằng môi trường, kinh tế và xã hội.',
        'Doanh nghiệp đóng vai trò then chốt trong phát triển bền vững. Bằng cách sử dụng vật liệu thân thiện môi trường, tối ưu hóa chuỗi cung ứng và thúc đẩy kinh tế tuần hoàn, các công ty vừa thực hiện trách nhiệm xã hội, vừa tạo lợi thế cạnh tranh, thúc đẩy xã hội hướng tới tương lai xanh, ít carbon.',
        'Giáo dục và nhận thức cộng đồng quan trọng đối với phát triển bền vững. Nâng cao nhận thức môi trường, thúc đẩy tiêu dùng xanh và tham gia cộng đồng tạo nên nỗ lực tập thể, đặt nền tảng vững chắc cho sự bền vững lâu dài.',
        'Phát triển bền vững cần hợp tác quốc tế và chính sách hỗ trợ. Thông qua chia sẻ công nghệ, nghiên cứu hợp tác và trao đổi kinh nghiệm, các quốc gia có thể cùng giải quyết thách thức môi trường và duy trì cân bằng giữa bảo vệ sinh thái, tăng trưởng kinh tế và công bằng xã hội trên phạm vi toàn cầu.'
      ],
      '体育创新': [
        'Đổi mới trong thể thao không chỉ nằm ở luật chơi và thiết bị mà còn ở phương pháp huấn luyện, phục hồi và phân tích dữ liệu. Công nghệ hiện đại giúp vận động viên tập luyện khoa học, thi đấu an toàn và nâng cao trải nghiệm khán giả cùng giá trị thương mại của sự kiện.',
        'Thiết bị thông minh, huấn luyện thực tế ảo và phân tích dữ liệu lớn đang thay đổi ngành thể thao. Vận động viên và huấn luyện viên có thể tạo kế hoạch luyện tập cá nhân hóa, cải thiện hiệu suất, giảm nguy cơ chấn thương và tích hợp công nghệ sâu vào thực hành thể thao.',
        'Đổi mới thể thao cũng thúc đẩy lối sống lành mạnh. Thông qua huấn luyện hướng dẫn công nghệ, nền tảng thể thao trực tuyến và hoạt động cộng đồng, công chúng có thể tham gia dễ dàng, cải thiện sức khỏe thể chất và tinh thần đồng thời.',
        'Quản lý sự kiện và trải nghiệm xem cũng cần đổi mới. Bán vé thông minh, phát trực tiếp tương tác và trải nghiệm nhập vai thu hút nhiều khán giả, tăng giá trị thương mại và thúc đẩy ngành thể thao hướng tới số hóa và thông minh hóa.',
        'Trong thị trường thể thao toàn cầu, đổi mới là chìa khóa. Kết hợp công nghệ, quản lý và giáo dục thúc đẩy phát triển vận động viên, tối đa hóa tiềm năng, thu hút công chúng và xây dựng hệ sinh thái thể thao bền vững.'
      ]
    }
  };
  
  
  // 标签生成
  export const generateHashtags = (keywords: string[]) => {
    return keywords.map(k => k.trim()).filter(k => k);
  };
  
  // 随机抽取不重复版本
  export const generateTweetsForKeywords = (
    keywordsInput: string,
    language: string,
    persona: string,
    tone: string,
    versionCount: number,
    targetCountry?: string
  ): TweetItem[] => {
    const keywords = keywordsInput.split(',').map(k => k.trim()).filter(k => k);
    const result: TweetItem[] = [];
  
    for (let k of keywords) {
      const key = keywordMap[k] || k;
      const examples = tweetExamples[language]?.[key] || [];
  
      if (examples.length === 0) {
        for (let i = 0; i < versionCount; i++) {
          result.push({
            content: `暂无内容: ${k}`,
            persona,
            tone,
            language,
            targetCountry: targetCountry || '',
            tags: generateHashtags([k])
          });
        }
        continue;
      }
  
      const selectedIndexes = new Set<number>();
      while (selectedIndexes.size < Math.min(versionCount, examples.length)) {
        selectedIndexes.add(Math.floor(Math.random() * examples.length));
      }
  
      for (let idx of selectedIndexes) {
        result.push({
          content: examples[idx],
          persona,
          tone,
          language,
          targetCountry: targetCountry || '',
          tags: generateHashtags([k])
        });
      }
    }
  
    return result;
  };
  