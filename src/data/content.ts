// Central content source for the BDGS website.
// Copy taken from the reference site: https://bdgs.netlify.app/

export let WHATSAPP_URL = "https://wa.me/8801540006281";
export let LINKEDIN_URL =
  "https://www.linkedin.com/search/results/all/?keywords=Bangladesh%20Digital%20Growth%20Solutions";
export let PHONE = "+880 1540-006281";
export let EMAIL = "support@example.com";
export let ADDRESS = "Ward-06, Makimabad, Model College Road, Hazigonj, Chandpur, Bangladesh";
export let VIDEO_URL = "/videos/hero.mp4";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
];

/* Full site map — every section has its own URL */
export const ROUTES = {
  home: "/",
  aboutUs: "/about-us",
  services: "/services",
  webDesign: "/services/web-design-development",
  seo: "/services/seo",
  social: "/services/social-media-marketing",
  ai: "/services/artificial-public-response",
  resources: "/resources",
  contact: "/contact-us",
  statistics: "/statistics",
  howItWorks: "/how-it-works",
  whoWeAre: "/who-we-are",
  mission: "/mission-statement",
  team: "/the-team",
  upskill: "/upskill",
  itSupport: "/it-support",
  projectManagement: "/project-management",
  dataAnalysis: "/data-analysis",
  pricing: "/pricing",
  virtualCard: "/virtual-card",
  internationalMarket: "/international-market",
};

/* IT Support page content */
export const IT_SUPPORT = {
  title: "IT Support",
  lead: "Reliable technical support that keeps your digital business running without interruption.",
  intro:
    "From hosting and domain management to security, backups and ongoing fixes, our IT support service gives growing businesses a dependable technical backbone — so your team can stay focused on the work that actually moves revenue.",
  services: [
    {
      icon: "🛠️",
      title: "24/7 Technical Assistance",
      desc: "Our team is available around the clock to assist you, ensuring you receive the support you need whenever you need it.",
    },
    {
      icon: "🔐",
      title: "Security & Backups",
      desc: "Proactive monitoring, malware protection and scheduled backups keep your data safe and your site online.",
    },
    {
      icon: "🌐",
      title: "Hosting & Domain",
      desc: "Managed hosting, domain renewals, DNS configuration and SSL management handled end to end.",
    },
    {
      icon: "⚡",
      title: "Maintenance & Updates",
      desc: "Core updates, plugin patching, uptime checks and performance tuning on a regular schedule.",
    },
    {
      icon: "🧩",
      title: "Integration Support",
      desc: "We connect your tools and systems so your team works from one unified, streamlined experience.",
    },
    {
      icon: "📈",
      title: "Performance Audits",
      desc: "Speed, accessibility and SEO audits that reveal exactly where your digital platform can improve.",
    },
  ],
  plans: [
    { name: "Basic Support", desc: "Email support with a 48-hour response window.", price: "4,000 BDT / 36.36 USDT" },
    { name: "Standard Support", desc: "Priority email and chat support with 24-hour response.", price: "8,000 BDT / 72.72 USDT" },
    { name: "Premium Support", desc: "24/7 coverage with a dedicated technical contact.", price: "16,000 BDT / 145.45 USDT" },
  ],
};

/* ------------------------------------------------------------------ */
/* Hero                                                               */
/* ------------------------------------------------------------------ */
export const HERO = {
  tagline: "Unlocking your Business Potential",
  company: "Bangladesh Digital Growth Solutions",
  sectionLabel: "Discover – Interact – Engage",
  headline: ["Connecting talent to opportunity through skills"],
  body: "We foster a skill-focussed environment enabling clients to navigate their business with their self-paced Grow journey and businesses to gain market-ready talent.",
};

/* ------------------------------------------------------------------ */
/* Services (homepage cards)                                          */
/* ------------------------------------------------------------------ */
export const SERVICES = [
  {
    icon: "💻",
    title: "Website Design and Development",
    desc: "ব্যবসার প্রয়োজন অনুযায়ী responsive website তৈরি",
    en: "Crafting responsive and visually stunning websites tailored to meet your business needs.",
  },
  {
    icon: "🔍",
    title: "SEO Optimization",
    desc: "সার্চ ইঞ্জিনে ওয়েবসাইটের visibility ও ranking উন্নত করা",
    en: "Enhancing your website's visibility to drive organic traffic and boost rankings.",
  },
  {
    icon: "📣",
    title: "Social Media Marketing",
    desc: "সোশ্যাল মিডিয়ায় audience engagement ও brand growth",
    en: "Building engaging social media campaigns to connect with your audience and grow your brand.",
  },
  {
    icon: "🤖",
    title: "Artificial Public Response",
    desc: "AI-ভিত্তিক automated response ও public interaction solutions",
    en: "Leveraging AI-powered solutions to deliver intelligent and automated responses.",
  },
];

/* Premium services (services page) */
export const PREMIUM_SERVICES = [
  {
    icon: "💻",
    title: "Web Design and Development",
    desc: "Building modern, responsive websites that perform and engage your customers effectively.",
  },
  {
    icon: "🔍",
    title: "SEO Optimization",
    desc: "Enhancing your website's visibility with strategies that improve search rankings.",
  },
  {
    icon: "📣",
    title: "Social Media Marketing",
    desc: "Create and manage your brand's presence across major social media platforms.",
  },
  {
    icon: "🤖",
    title: "Artificial Public Response",
    desc: "Leveraging AI to simulate public feedback for brands and marketing campaigns.",
  },
  {
    icon: "📡",
    title: "Digital Advertising",
    desc: "Maximizing your reach with targeted digital ad campaigns across platforms.",
  },
  {
    icon: "🧭",
    title: "Business Consultation",
    desc: "Helping you strategize and grow your business with expert guidance.",
  },
];

/* ------------------------------------------------------------------ */
/* Service detail pages                                               */
/* ------------------------------------------------------------------ */
export type ServiceDetail = {
  key: string;
  title: string;
  intro: string;
  cta: string;
  cta2?: string;
  subTitle: string;
  subBody: string;
  items: { title: string; desc: string }[];
  projects?: string[];
  portfolio?: string;
  plansTitle?: string;
};

export const SERVICE_DETAILS: Record<"web" | "seo" | "social" | "ai", ServiceDetail> = {
  web: {
    key: "web-design-development",
    title: "Web Design & Development",
    intro:
      "Web design and development for business is a necessary part of any company's online presence. By creating an effective and user-friendly website, businesses can draw in more customers and keep them longer.",
    cta: "Get Quotation",
    cta2: "View Portfolio",
    subTitle: "Web Services We Provide",
    subBody:
      "We offer the following services to help you build a strong online presence:",
    items: [
      {
        title: "WordPress Website",
        desc: "Discover the power of a custom WordPress website service. Our expert team designs, develops, and maintains WordPress sites, delivering stunning, user-friendly solutions that drive online success.",
      },
      {
        title: "Laravel Website",
        desc: "Elevate your online presence with our Laravel website service. Our experienced team crafts high-performance, scalable websites, utilizing Laravel's robust framework for a seamless user experience and growth-focused results.",
      },
      {
        title: "Web Application",
        desc: "Build interactive, high-performance web applications that scale with your business needs. Our team specializes in developing complex web applications, offering seamless user experiences and custom functionality.",
      },
    ],
    projects: ["Creative For You", "Ticker Ai", "Creative For You It Support"],
  },
  seo: {
    key: "seo",
    title: "SEO Services",
    plansTitle: "SEO Plans",
    intro:
      "SEO is an essential strategy for improving your website's visibility in search engine results. Our expert team optimizes your site to increase organic traffic and enhance your online presence.",
    cta: "Get SEO Quote",
    subTitle: "What We Do in SEO",
    subBody:
      "Our SEO services include a combination of various techniques designed to maximize your digital presence and drive more traffic to your site.",
    items: [
      {
        title: "Keywords Research",
        desc: "Supercharge Your SEO Strategy with our Precise Keyword Research. Uncover High-Volume and Low-Competition Keywords to Boost Your Website's Rankings and Drive Organic Traffic.",
      },
      {
        title: "Strategy Building",
        desc: "Crafting Tailored Success with Custom Strategy Building. We Analyze, Strategize, and Implement Unique Solutions to Align with Your Business Goals and Drive Remarkable Results.",
      },
      {
        title: "Roadmap Analysis",
        desc: "We Evaluate Your Current Strategies, Identify Opportunities, and Provide a Clear Roadmap to Optimize Your Digital Marketing Efforts and Achieve Outstanding Performance Results.",
      },
      {
        title: "Local SEO",
        desc: "Dominate Local Search Results, Drive Foot Traffic, and Connect with Your Target Audience in Your Area with our Expert Local SEO Strategies.",
      },
      {
        title: "On-Page SEO",
        desc: "Enhance Website Structure, Meta Tags, and Content to Boost Visibility, Improve User Experience, and Rank Higher in Search Engine Results.",
      },
      {
        title: "Off-Page SEO",
        desc: "Build Quality Backlinks, Foster Relationships with Influencers, and Enhance Your Brand's Reputation to Strengthen Search Engine Rankings and Drive Organic Traffic.",
      },
    ],
    portfolio: "Our SEO Portfolio",
  },
  social: {
    key: "social-media-marketing",
    title: "Social Media Marketing",
    intro:
      "Supercharge your brand's social media presence. Let us help you connect with your audience, build loyalty, and achieve remarkable growth in the dynamic world of social media.",
    cta: "Contact Us",
    cta2: "Learn More",
    subTitle: "Let's Know About Social Media Marketing",
    subBody:
      "From engaging content creation and strategic audience targeting to data-driven insights and exceptional campaign management, we'll help you achieve outstanding results.",
    items: [
      {
        title: "Proper Post Design",
        desc: "Let us create stunning post designs that will make your brand shine on social media. From eye-catching graphics to perfectly crafted captions, we'll ensure your content stands out.",
      },
      {
        title: "Specific Audience Targeting",
        desc: "We identify your ideal audience, understand their preferences, and develop strategic campaigns that speak directly to their needs, fostering meaningful connections and driving results.",
      },
      {
        title: "Improved Customer Reach",
        desc: "With strategic targeting, engaging content, and optimized campaigns, we'll amplify your brand's visibility and attract your ideal customers, ensuring your message resonates effectively.",
      },
    ],
    plansTitle: "Social Media Marketing Plans",
  },
  ai: {
    key: "artificial-public-response",
    title: "Artificial Public Response",
    intro:
      "Revolutionize your brand's public engagement with AI-powered solutions. From social media interaction to crisis management, we ensure your audience feels heard and valued while maintaining a strong and positive presence.",
    cta: "Contact Us",
    cta2: "Learn More",
    subTitle: "Artificial Public Response",
    subBody:
      "Engage with your audience and manage your public presence seamlessly with our AI-powered solutions.",
    items: [
      {
        title: "Social Media Interaction",
        desc: "Leverage AI to handle customer queries, automate responses, and maintain a positive social media presence.",
      },
      {
        title: "Sentiment Analysis",
        desc: "Understand public perception with AI-driven sentiment analysis for your brand, products, or services.",
      },
      {
        title: "Crisis Management",
        desc: "Handle PR crises efficiently with real-time monitoring and AI-assisted response planning.",
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */
export const PRICING = {
  website: {
    title: "Website Boost",
    note: "Projects that you build with us",
    plans: [
      {
        name: "Website Boost (5 Days)",
        desc: "Quick results with affordable pricing.",
        price: "4,000 BDT / 36.36 USDT",
        badge: "",
      },
      {
        name: "Website Boost (15 Days)",
        desc: "Boost your website with advanced SEO strategies.",
        price: "9,500 BDT / 86.36 USDT",
        badge: "Best Value",
      },
      {
        name: "Website Boost (1 Month)",
        desc: "Perfect for long-term website growth.",
        price: "16,000 BDT / 145.45 USDT",
        badge: "",
      },
    ],
  },
  seo: {
    title: "SEO Plans",
    note: "SEO - Search Engine Optimization",
    plans: [
      {
        name: "Basic SEO Plan (1 Month)",
        desc: "Enhance basic SEO aspects for better search engine visibility.",
        price: "8,000 BDT / 72.72 USDT",
        badge: "",
      },
      {
        name: "Premium SEO Plan (3 Months)",
        desc: "All-inclusive SEO strategies for long-term website growth.",
        price: "24,000 BDT / 218.18 USDT",
        badge: "Limited Offer",
      },
    ],
  },
  social: {
    title: "Social Media Marketing Plans",
    note: "Social Media Management",
    plans: [
      { name: "Facebook", desc: "(Post, Profile)", price: "", badge: "" },
      { name: "Instagram", desc: "(Single Post)", price: "", badge: "" },
      { name: "Instagram", desc: "(Multiple Posts)", price: "", badge: "" },
      { name: "Instagram", desc: "(Profile Management)", price: "", badge: "" },
      { name: "YouTube", desc: "(Single Video)", price: "", badge: "" },
      { name: "YouTube", desc: "(Multiple Videos)", price: "", badge: "" },
      { name: "TikTok", desc: "(Single Video)", price: "", badge: "" },
      { name: "TikTok", desc: "(Multiple Videos)", price: "", badge: "" },
    ],
  },
  seoBoost: {
    title: "Website Boost",
    note: "SEO - Search Engine Optimization",
    plans: [
      { name: "Website Boost", desc: "(Single Page)", price: "", badge: "" },
      { name: "Website Boost", desc: "(Double Page)", price: "", badge: "" },
      { name: "Website Boost", desc: "(More than 2 Pages)", price: "", badge: "" },
      { name: "Single Product Optimization", desc: "(Website)", price: "", badge: "" },
    ],
  },
};

/* AI action pricing (per 1,000) */
export type ActionPlan = {
  name: string;
  desc: string;
  price: string;
};

export const ACTION_PRICING: {
  platform: string;
  icon: string;
  actions: ActionPlan[];
}[] = [
  {
    platform: "Facebook",
    icon: "f",
    actions: [
      { name: "Like", desc: "Increase post likes to boost engagement effortlessly.", price: "5 USDT" },
      { name: "Put Emotion", desc: "Enhance user engagement by adding meaningful reactions.", price: "5 USDT" },
      { name: "Page Follow/Like", desc: "Gain loyal followers and grow your page audience effortlessly.", price: "5 USDT" },
      { name: "Join Group", desc: "Join active groups to increase engagement and reach.", price: "8 USDT" },
      { name: "Share", desc: "Share posts to a wider audience to increase visibility.", price: "13 USDT" },
      { name: "Share Link", desc: "Share links to enhance traffic and engagement.", price: "28 USDT" },
      { name: "Comment on Post", desc: "Leave comments on posts to increase interaction.", price: "15 USDT" },
      { name: "Add Friend", desc: "Increase your friend list with genuine connections.", price: "9 USDT" },
      { name: "Page Recommend to Friends", desc: "Recommend your page to friends to grow your community.", price: "15 USDT" },
    ],
  },
  {
    platform: "YouTube",
    icon: "▶",
    actions: [
      { name: "Subscribe to the Channel", desc: "Increase subscribers to your YouTube channel.", price: "8 USDT" },
      { name: "Subscribe from Search", desc: "Get subscribers through YouTube search results.", price: "10 USDT" },
      { name: "Like the Video", desc: "Increase engagement by getting more likes on your video.", price: "5 USDT" },
      { name: "Dislike the Video", desc: "Get dislikes to analyze or adjust your content.", price: "5 USDT" },
      { name: "Increase CTR Video", desc: "Improve the click-through rate for your video.", price: "6 USDT" },
      { name: "CTR (5+ min watching)", desc: "Boost CTR with videos watched for over 5 minutes.", price: "13 USDT" },
      { name: "Watch the Video (2.5 min)", desc: "Watch videos for 2.5 minutes to boost engagement.", price: "7.5 USDT" },
      { name: "Watch the Video (5 min)", desc: "Increase engagement with longer watch time.", price: "10 USDT" },
    ],
  },
  {
    platform: "Telegram",
    icon: "✈",
    actions: [
      { name: "Subscribe to the Channel", desc: "Boost subscribers to your Telegram channel.", price: "9 USDT" },
      { name: "Launch the Bot", desc: "Interact with bots to increase activity.", price: "11 USDT" },
      { name: "Launch Bot + Fulfill Condition", desc: "Drive detailed engagement by fulfilling specific conditions.", price: "35 USDT" },
      { name: "Launch Web App + Follow Steps", desc: "Encourage users to interact with your web app.", price: "87 USDT" },
      { name: "Reaction to the Post", desc: "Enhance interaction with post reactions.", price: "7 USDT" },
      { name: "Share Post (Repost)", desc: "Amplify reach by reposting on other channels.", price: "11 USDT" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* About / Who we are                                                 */
/* ------------------------------------------------------------------ */
export const OUR_STORY = {
  title: "Our Story",
  paragraphs: [
    "On 24 December, 2024, we started our journey with some energetic people. Now, the number has grown to amazing team members, and we hope to grow even more in the coming days. We've worked with numerous international and local businesses, focusing on delivering actual value to our clients, which has helped our business thrive.",
    "Marketing is crucial for businesses, and we specialize in this challenging aspect. Through countless growth experiments and successful campaigns, we've developed expertise in growing businesses via internet marketing.",
  ],
  goals: {
    title: "Our Goals",
    lead: "Our goal is to establish a unique and highly effective online appearance for our clients. To achieve our targeted goal we are focusing mainly on 3 things.",
    items: [
      "A distinctive and effective online presence for every client brand.",
      "Practical skill development that makes businesses market-ready.",
      "Sustainable, long-term growth instead of short-term spikes.",
    ],
  },
  vision: {
    title: "Our Vision",
    text: "BDGS - Bangladesh Digital Growth Solutions strives to be and remain a hub of distinction in the creative and innovative internet marketing universe. It will gain gratitude nationally and internationally and will attract customers from all parts of the world.",
  },
  quote: {
    text: "Our agency's mission perfectly articulates why I started farsiight. I had a deep passion for helping grow brands I genuinely believed in, and a burning desire to build an agency with an ironclad reputation for operating with integrity. With special thanks to Creative Director, Phil Nobay, we've managed to put our mission is Growth for Good.",
    author: "Nazmul Hasan",
    role: "Co-Founder & COO",
  },
};

export const WHO_WE_ARE = {
  tagline: "Innovating Your Digital Growth",
  headline: "We provide transformative digital solutions that accelerate your business into the future.",
  cta: "Explore Our Services",
  title: "Who We Are",
  paragraphs: [
    "Bangladesh Digital Growth Solutions was founded in 2024 to help businesses in Bangladesh and beyond embrace the power of digital transformation. Our goal is simple: to innovate, solve problems, and create lasting change.",
    "We specialize in web development, app design, digital marketing, and data-driven solutions, always tailoring our approach to meet the unique needs of each client.",
    "Since our inception in 2024, Bangladesh Digital Growth Solutions has been dedicated to empowering businesses and individuals through cutting-edge digital solutions. Our mission is to revolutionize the digital landscape of Bangladesh by offering innovative, reliable, and scalable services tailored to the needs of our clients.",
    "Our team is a vibrant mix of creative thinkers, tech enthusiasts, and problem solvers. We take pride in our diverse skill set, which allows us to tackle challenges from multiple perspectives and deliver exceptional results. Collaboration and innovation are at the heart of everything we do.",
    "Creativity is our hallmark. Whether it's designing intuitive user experiences, developing robust software, or crafting impactful marketing campaigns, we approach every project with fresh ideas and a commitment to excellence. Our ability to think outside the box sets us apart in the competitive digital landscape.",
    "Specializing in digital transformation, we excel in web development, app design, digital marketing, and data-driven solutions. Our clients trust us to deliver not just services but meaningful partnerships that drive their growth and success.",
  ],
  ctaTitle: "Ready to Get Started?",
  ctaBody: "Let's talk about how we can help transform your business. Reach out to us today!",
};

/* ------------------------------------------------------------------ */
/* Mission statement                                                   */
/* ------------------------------------------------------------------ */
export const MISSION = {
  title: "Our Mission",
  lead: "At Bangladesh Digital Growth Solutions, we are committed to driving digital transformation and creating sustainable growth opportunities for businesses and individuals in Bangladesh. Our mission encompasses multiple core values and objectives aimed at fostering innovation, education, and collaboration within the digital ecosystem.",
  items: [
    {
      title: "Empowering Local Businesses",
      desc: "We aim to provide accessible digital tools and platforms that help small and medium-sized enterprises thrive in a competitive marketplace.",
    },
    {
      title: "Promoting Digital Literacy",
      desc: "Through workshops, training programs, and community outreach, we enhance digital skills and bridge the knowledge gap in underserved communities.",
    },
    {
      title: "Driving Innovation",
      desc: "By leveraging cutting-edge technology, we foster a culture of innovation and creativity to address unique challenges and opportunities in Bangladesh.",
    },
    {
      title: "Supporting Sustainable Growth",
      desc: "Our initiatives are designed to ensure long-term economic and environmental sustainability in the digital sector.",
    },
    {
      title: "Building Collaborative Networks",
      desc: "We connect businesses, educators, and technology leaders to foster partnerships that drive progress and innovation.",
    },
    {
      title: "Enhancing Accessibility",
      desc: "Ensuring that digital solutions are inclusive and accessible to all, regardless of location, background, or ability.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Statistics                                                         */
/* ------------------------------------------------------------------ */
export const STATISTICS = [
  { value: "1,245", label: "Digital Projects", desc: "Total digital projects executed in the last year." },
  { value: "3,567", label: "Happy Clients", desc: "The number of satisfied clients across various industries." },
  { value: "35%", label: "Growth Percentage", desc: "Year-over-year growth in digital solutions and services." },
  { value: "112", label: "Business Partnerships", desc: "Strategic partnerships with businesses across sectors." },
  { value: "4.8/5", label: "Client Feedback", desc: "Feedback score from clients based on our services." },
  { value: "56", label: "Services Provided", desc: "The number of services offered to clients to drive digital success." },
];

/* ------------------------------------------------------------------ */
/* How it works (5 steps)                                             */
/* ------------------------------------------------------------------ */
export const PROCESS = {
  title: "How It Works",
  lead: "A seamless process for driving digital success with precision and growth.",
  steps: [
    {
      title: "Discover & Plan",
      short:
        "We analyze your business requirements, define key goals, and create a tailored strategy to meet your needs and objectives.",
      body: "In this first phase, we dive deep into understanding your business's goals, current challenges, and future ambitions. Through market research, competitive analysis, and stakeholder interviews, we gather valuable insights that will guide the development of a customized digital growth plan. We work closely with your team to identify key performance indicators (KPIs) that will define the success of the project. This phase concludes with a detailed roadmap that outlines project phases, expected timelines, and resource requirements.",
    },
    {
      title: "Execute & Implement",
      short:
        "Our team of experts takes charge of implementing the plan using cutting-edge tools and platforms.",
      body: "This is where the magic happens. Our team brings the strategy to life, implementing cutting-edge technologies and seamless workflows. We leverage automation tools, advanced analytics, and cloud-based solutions to ensure a smooth and efficient execution. The systems we build are designed to scale with your business and adapt to changes in the market. Throughout the implementation phase, we provide ongoing communication to ensure that everything aligns with your expectations.",
    },
    {
      title: "Optimize & Scale",
      short:
        "We continuously monitor performance, optimize workflows, and ensure scalable growth.",
      body: "After deployment, we continuously monitor the system to ensure optimal performance. Through ongoing analytics, A/B testing, and user feedback, we identify areas for improvement and implement necessary changes. As your business grows, our systems grow with you. We ensure that your digital solutions scale alongside your business needs, adapting to new technologies and market trends.",
    },
    {
      title: "Analyze & Report",
      short:
        "Through data analysis and feedback gathering, we provide insightful reports on your performance.",
      body: "In this phase, our data experts dive deep into the performance metrics gathered. We analyze traffic data, user behavior, and engagement levels to identify patterns and insights. These reports are critical in understanding what's driving success and areas that need attention. The goal is to provide actionable insights that inform decisions about marketing, design, and customer experience.",
    },
    {
      title: "Refine & Improve",
      short:
        "We continuously refine the strategies based on data, feedback and market trends.",
      body: "The final phase focuses on continuous improvement. We use the data from our analysis to fine-tune the digital solutions, improve user experience, and optimize customer engagement. With a proactive approach to problem-solving, we adapt to market changes and ensure your business continues to grow. We also leverage feedback loops to continually iterate on your digital strategies.",
    },
  ],
  cta: "Start Your Growth Journey Today",
  ctaBody: "Let's work together to transform your business with cutting-edge digital solutions.",
  ctaButton: "Get In Touch",
};

/* ------------------------------------------------------------------ */
/* Project management dashboard                                         */
/* ------------------------------------------------------------------ */
export const PROJECTS = [
  {
    name: "E-commerce Platform",
    status: "In Progress",
    desc: "Developing an e-commerce platform for seamless shopping experiences.",
    start: "Jan 1, 2025",
    end: "Feb 25, 2025",
    deadline: "Feb 25, 2025",
    progress: 68,
  },
  {
    name: "Mobile App",
    status: "In Progress",
    desc: "Developing a mobile app to provide seamless access to digital services.",
    start: "Jan 10, 2025",
    end: "Mar 1, 2025",
    deadline: "Mar 1, 2025",
    progress: 54,
  },
  {
    name: "CRM System",
    status: "In Progress",
    desc: "Developing a CRM system for managing customer relationships and data.",
    start: "Jan 15, 2025",
    end: "Apr 15, 2025",
    deadline: "Apr 15, 2025",
    progress: 41,
  },
];

/* ------------------------------------------------------------------ */
/* Resources                                                          */
/* ------------------------------------------------------------------ */
export const RESOURCES = [
  {
    icon: "⚛️",
    name: "Frontend Masters",
    desc: "Deep dive into front-end technologies and development.",
    cta: "Visit Site",
    url: "https://frontendmasters.com",
  },
  {
    icon: "🎨",
    name: "CSS Tricks",
    desc: "The most complete resource for CSS techniques and tips.",
    cta: "Explore Now",
    url: "https://css-tricks.com",
  },
  {
    icon: "📘",
    name: "MDN Web Docs",
    desc: "The Mozilla Developer Network's documentation for web technologies.",
    cta: "Start Exploring",
    url: "https://developer.mozilla.org",
  },
  {
    icon: "🎓",
    name: "Scrimba",
    desc: "Interactive coding platform for learning web development.",
    cta: "Join Now",
    url: "https://scrimba.com",
  },
];

/* ------------------------------------------------------------------ */
/* Data analysis (feature cards)                                      */
/* ------------------------------------------------------------------ */
export const DATA_ANALYSIS = [
  { label: "Daily Reports", desc: "Building truly great products is both art and science. It's part intuition and part data." },
  { label: "Advanced Security", desc: "Building truly great products is both art and science. It's part intuition and part data." },
  { label: "Powerful Analytics", desc: "Building truly great products is both art and science. It's part intuition and part data." },
];

/* ------------------------------------------------------------------ */
/* Markets / Virtual card                                             */
/* ------------------------------------------------------------------ */
export const MARKETS = [
  {
    name: "Alibaba",
    letter: "A",
    logo: "/images/marketplaces/alibaba.png",
    gradient: "from-orange-400 to-orange-600",
    desc: "আন্তর্জাতিক হোলসেল ও B2B সোর্সিংয়ের মাধ্যমে ব্যবসার জন্য সরাসরি পণ্য সংগ্রহের সুবিধা।",
  },
  {
    name: "AliExpress",
    letter: "AE",
    logo: "/images/marketplaces/aliexpress.png",
    gradient: "from-rose-400 to-red-600",
    desc: "বিশ্বের বিভিন্ন বিক্রেতার কাছ থেকে সাশ্রয়ী মূল্যে পণ্য কেনার সহজ ও নিরাপদ উপায়।",
  },
  {
    name: "Amazon",
    letter: "a",
    logo: "/images/marketplaces/amazon.svg",
    gradient: "from-amber-300 to-yellow-500",
    desc: "Amazon-এর বিশাল পণ্যের সম্ভার থেকে সহজে ও নির্ভরযোগ্যভাবে পণ্য অর্ডার করুন।",
  },
];

export const VIRTUAL_CARD = {
  minAmount: "$50",
  maxAmount: "$5,000",
  features: [
    {
      icon: "⚡",
      title: "Instant Activation",
      desc: "কার্ড দ্রুত অ্যাক্টিভেট করে সাথে সাথেই অনলাইন শপিং শুরু করুন।",
    },
    {
      icon: "🔒",
      title: "Secure Online Shopping",
      desc: "আপনার আসল ব্যাংক তথ্য সুরক্ষিত রেখে নিরাপদ অনলাইন লেনদেন।",
    },
    {
      icon: "🌍",
      title: "Multi-Currency Support",
      desc: "একাধিক মুদ্রায় লেনদেনের সুবিধায় বিশ্বব্যাপী কেনাকাটা করুন।",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Benefits                                                          */
/* ------------------------------------------------------------------ */
export const BENEFITS = [
  { icon: "🎓", title: "Extensive Expertise", desc: "বহুমুখী অভিজ্ঞতা ও দক্ষতায় প্রতিটি প্রজেক্টে সেরা সমাধান।" },
  { icon: "🏆", title: "Proven Track Record", desc: "প্রমাণিত সাফল্যের ইতিহাস, যা ক্লায়েন্টদের আস্থার ভিত্তি।" },
  { icon: "💡", title: "Innovative Strategies", desc: "আধুনিক ও সৃজনশীল কৌশলে ব্যবসার নতুন সম্ভাবনা খোঁজা।" },
  { icon: "🎯", title: "Personalized Solutions", desc: "প্রতিটি ব্যবসার চাহিদা অনুযায়ী আলাদা পরিকল্পনা।" },
  { icon: "🤝", title: "Client-Centric Approach", desc: "ক্লায়েন্টের লক্ষ্যই আমাদের কাজের কেন্দ্রবিন্দু।" },
  { icon: "📊", title: "Data-Driven Insights", desc: "তথ্য-ভিত্তিক বিশ্লেষণে সঠিক সিদ্ধান্ত নেওয়ার সুযোগ।" },
  { icon: "📈", title: "Scalable Growth", desc: "ব্যবসার সাথে সমানতালে বাড়তে পারে এমন সমাধান।" },
  { icon: "⚙️", title: "Advanced Automation", desc: "সময় ও শ্রম বাঁচাতে স্মার্ট অটোমেশন ব্যবস্থা।" },
  { icon: "🔗", title: "Seamless Integration", desc: "বিদ্যমান সিস্টেমের সাথে নির্বিঘ্ন সংযোগ।" },
  { icon: "🔄", title: "Continuous Optimization", desc: "ধারাবাহিক পর্যালোচনা ও উন্নয়নে ফলাফল আরও ভালো।" },
  { icon: "⚡", title: "Fast Results", desc: "দ্রুততম সময়ে দৃশ্যমান ফলাফল।" },
  { icon: "👥", title: "Expert Collaboration", desc: "বিশেষজ্ঞদের সমন্বিত দল একসাথে কাজ করে।" },
  { icon: "☁️", title: "Cloud Solutions", desc: "নিরাপদ ও নমনীয় ক্লাউড-ভিত্তিক সেবা।" },
  { icon: "💰", title: "Cost-Effective Solutions", desc: "বাজেট-বান্ধব কিন্তু মানসম্পন্ন সমাধান।" },
  { icon: "🛟", title: "24/7 Support", desc: "যেকোনো সময় সহায়তা পাওয়ার নিশ্চয়তা।" },
];

/* ------------------------------------------------------------------ */
/* Team                                                               */
/* ------------------------------------------------------------------ */
export const TEAM = [
  {
    initials: "AS",
    name: "Ashraf Siddiki",
    role: "Founder & CEO",
    image: "/images/ashraf.jpg",
    bio: "Ashraf Siddiki is a visionary leader with a passion for leveraging technology to drive innovation. He founded Bangladesh Digital Growth Solutions to empower businesses in Bangladesh with cutting-edge solutions.",
    gradient: "from-emerald-400 to-teal-600",
  },
  {
    initials: "NH",
    name: "Nazmul Hasan",
    role: "Co-Founder & COO",
    image: "/images/nazmul.jpg",
    bio: "Nazmul Hasan brings years of experience in operations and business management. He works tirelessly to ensure smooth execution of projects, leading the team with efficiency and strategic foresight.",
    gradient: "from-sky-400 to-indigo-600",
  },
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                */
/* ------------------------------------------------------------------ */
export const FAQS = [
  {
    q: "What services do you offer?",
    a: "We provide digital solutions such as web and mobile app development, SEO, digital marketing, and e-commerce solutions tailored for your business growth.",
  },
  {
    q: "How can I get started with your services?",
    a: "To get started, simply reach out via our contact form or schedule a call with us to discuss your requirements, and we'll tailor a digital strategy for you.",
  },
  {
    q: "What makes your solutions unique?",
    a: "Our solutions are custom-tailored with your business needs in mind. We ensure that each solution is designed to promote sustainable, long-term growth in the digital space.",
  },
  {
    q: "What industries do you serve?",
    a: "We serve a broad range of industries including healthcare, education, e-commerce, real estate, and finance, offering customized solutions for each sector's unique needs.",
  },
  {
    q: "What is your pricing structure?",
    a: "We offer flexible pricing based on your project scope. Our services are priced to ensure value while fitting within your business's budget.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes, we offer comprehensive ongoing support and maintenance for all the solutions we provide, ensuring your digital platforms continue to perform effectively.",
  },
  {
    q: "How can I improve my website's SEO?",
    a: "To improve your website's SEO, we recommend optimizing your content, improving page load speeds, using proper keywords, and getting high-quality backlinks to your site.",
  },
  {
    q: "Do you provide cloud services?",
    a: "Yes, we provide cloud-based solutions including data storage, cloud hosting, and SaaS services to help businesses scale efficiently and securely.",
  },
];

/* ------------------------------------------------------------------ */
/* Footer                                                             */
/* ------------------------------------------------------------------ */
export const FOOTER_COLUMNS = [
  {
    title: "Home",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us" },
      { label: "Upskill", href: "/upskill" },
      { label: "Services", href: "/services" },
      { label: "Resources", href: "/resources" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Collaborations", href: "/international-market" },
      { label: "Statistics", href: "/statistics" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Project Management", href: "/project-management" },
      { label: "Data Analysts", href: "/data-analysis" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Who We Are", href: "/who-we-are" },
      { label: "Mission Statement", href: "/mission-statement" },
      { label: "The Team", href: "/the-team" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { label: "IT Support", href: "/it-support" },
      {
        label: "Web Design & Development",
        href: "/services/web-design-development",
      },
      { label: "SEO Optimization", href: "/services/seo" },
      {
        label: "Social Media Marketing",
        href: "/services/social-media-marketing",
      },
      {
        label: "Artificial Public Response",
        href: "/services/artificial-public-response",
      },
      { label: "International Market", href: "/international-market" },
      { label: "Virtual Card", href: "/virtual-card" },
    ],
  },
  {
    title: "Get in Touch",
    links: [
      { label: "Your Message", href: "/contact-us" },
      { label: "Phone Number", href: `tel:${PHONE.replace(/[^+\d]/g, "")}` },
      { label: "LinkedIn", href: LINKEDIN_URL },
    ],
  },
];


/* =====================================================================
 *  ADMIN EDITABLE STORE
 *  Every value below is mirrored into localStorage by the admin panel at
 *  /admin and merged back into these live bindings at boot, so the public
 *  site always renders whatever the admin last saved.
 * ===================================================================== */

export type SitePatch = Record<string, unknown>;

const STORAGE_KEY = "bdgs-admin-content-v1";

function assignDeep(target: any, value: any) {
  if (Array.isArray(target) && Array.isArray(value)) {
    target.length = 0;
    for (const item of value) target.push(item);
    return;
  }
  if (target && typeof target === "object" && value && typeof value === "object") {
    for (const key of Object.keys(value)) {
      if (key in target) assignDeep(target[key], value[key]);
      else target[key] = value[key];
    }
    return;
  }
}

/** Registry of every admin-editable collection/object. */
export const EDITABLE: Record<string, any> = {
  HERO,
  SERVICES,
  PREMIUM_SERVICES,
  SERVICE_DETAILS,
  MARKETS,
  VIRTUAL_CARD,
  BENEFITS,
  TEAM,
  FAQS,
  STATISTICS,
  PROJECTS,
  PROCESS,
  RESOURCES,
  IT_SUPPORT,
  MISSION,
  OUR_STORY,
  WHO_WE_ARE,
  PRICING,
  ACTION_PRICING,
  DATA_ANALYSIS,
  FOOTER_COLUMNS,
  NAV_LINKS,
};

export function applySitePatch(patch: SitePatch) {
  for (const [key, value] of Object.entries(patch)) {
    if (key === "WHATSAPP_URL") WHATSAPP_URL = String(value);
    else if (key === "LINKEDIN_URL") LINKEDIN_URL = String(value);
    else if (key === "PHONE") PHONE = String(value);
    else if (key === "EMAIL") EMAIL = String(value);
    else if (key === "ADDRESS") ADDRESS = String(value);
    else if (key === "VIDEO_URL") VIDEO_URL = String(value);
    else if (key in EDITABLE) assignDeep(EDITABLE[key], value);
  }
}

export function loadSitePatch(): SitePatch | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SitePatch) : null;
  } catch {
    return null;
  }
}

export function saveSitePatch(patch: SitePatch) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patch));
  } catch {
    /* storage full / unavailable — still apply in memory */
  }
  applySitePatch(patch);
}

export function clearSitePatch() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* noop */
  }
}

/** Read the full editable payload (used by the admin panel). */
export function readSitePatch(): SitePatch {
  const out: SitePatch = {
    WHATSAPP_URL,
    LINKEDIN_URL,
    PHONE,
    EMAIL,
    ADDRESS,
    VIDEO_URL,
  };
  for (const key of Object.keys(EDITABLE)) {
    out[key] = JSON.parse(JSON.stringify(EDITABLE[key]));
  }
  return out;
}

/* Restore anything the admin saved on a previous visit. */
const persisted = loadSitePatch();
if (persisted) applySitePatch(persisted);
