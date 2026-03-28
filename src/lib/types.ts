'use client';

export interface Content {
  who: {
    title: string;
    titleEn: string;
    description: string;
    descriptionEn: string;
  };
  what: {
    title: string;
    titleEn: string;
    items: { title: string; titleEn: string; desc: string; descEn: string; icon: string }[];
  };
  culture: {
    title: string;
    titleEn: string;
    items: { emoji: string; title: string; titleEn: string; desc: string; descEn: string }[];
  };
  team: {
    title: string;
    titleEn: string;
    description: string;
    descriptionEn: string;
  };
  contact: {
    title: string;
    titleEn: string;
    email: string;
    address: string;
    addressEn: string;
  };
}

export const defaultContent: Content = {
  who: {
    title: '我们是谁',
    titleEn: 'Who We Are',
    description: '浙江咕咚科技有限公司是一家专注于人工智能与沉浸式技术创新的科技公司。我们致力于打造下一代智能交互体验，让科技与人文完美融合。',
    descriptionEn: 'Zhejiang Gudong Technology Co., Ltd. is a tech company dedicated to AI and immersive technology innovation. We strive to build next-gen intelligent interactive experiences where technology and humanity converge.',
  },
  what: {
    title: '我们在做什么',
    titleEn: 'What We Do',
    items: [
      {
        title: 'AI智能应用',
        titleEn: 'AI Intelligence',
        desc: '基于大语言模型的智能应用开发，为企业提供智能化解决方案',
        descEn: 'Developing intelligent applications based on LLM, providing AI solutions for enterprises',
        icon: '🤖',
      },
      {
        title: '沉浸式体验',
        titleEn: 'Immersive Experience',
        desc: '打造身临其境的数字体验，让用户沉浸在科技的美妙世界中',
        descEn: 'Creating immersive digital experiences that transport users into the wonderful world of technology',
        icon: '✨',
      },
      {
        title: '交互设计',
        titleEn: 'Interactive Design',
        desc: '以人为本的交互设计，让每一次触碰都充满惊喜',
        descEn: 'Human-centered interactive design that makes every touch full of surprises',
        icon: '🎯',
      },
      {
        title: '技术创新',
        titleEn: 'Tech Innovation',
        desc: '探索前沿科技边界，用创新思维解决复杂问题',
        descEn: 'Exploring cutting-edge technology boundaries with innovative thinking to solve complex problems',
        icon: '🚀',
      },
    ],
  },
  culture: {
    title: '企业文化',
    titleEn: 'Our Culture',
    items: [
      { emoji: '💡', title: '创新驱动', titleEn: 'Innovation-Driven', desc: '鼓励冒险，包容失败，从失败中学习', descEn: 'Encourage risk-taking, embrace failure, learn from it' },
      { emoji: '🤝', title: '开放协作', titleEn: 'Open Collaboration', desc: '跨部门协作，知识共享，共同成长', descEn: 'Cross-team collaboration, knowledge sharing, growing together' },
      { emoji: '🎨', title: '追求卓越', titleEn: 'Pursuit of Excellence', desc: '精益求精，打造令人惊叹的产品', descEn: 'Strive for excellence, crafting amazing products' },
      { emoji: '🌱', title: '持续发展', titleEn: 'Sustainable Growth', desc: '关注长期价值，可持续的商业模式', descEn: 'Focus on long-term value, sustainable business model' },
    ],
  },
  team: {
    title: '核心团队',
    titleEn: 'Our Team',
    description: '我们是一支充满激情的跨学科团队，汇聚了AI研究、交互设计、软件工程等领域的顶尖人才。',
    descriptionEn: 'We are a passionate interdisciplinary team bringing together top talent in AI research, interaction design, and software engineering.',
  },
  contact: {
    title: '联系我们',
    titleEn: 'Contact Us',
    email: 'hello@gudongkj.com',
    address: '浙江省杭州市滨江区',
    addressEn: 'Binjiang District, Hangzhou, Zhejiang',
  },
};
