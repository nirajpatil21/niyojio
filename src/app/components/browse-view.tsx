import { useState } from 'react';
import { InternshipCard } from './internship-card';
import { Search, Filter, Briefcase } from 'lucide-react';
import { archiveLabel } from '../internship-dataset';
import { GlassHeading, glassPanel } from './glass-ui';

export interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  skills: string[];
  description: string;
  posted: string;
  detailedDescription: string;
  requirements: string[];
  responsibilities: string[];
  contactEmail: string;
  pay: string;
  archived?: boolean;
}

export const mockInternships: Internship[] = [
  {
    id: '1',
    title: 'Social Media Marketing Assistant',
    company: 'Chai Point Cafe',
    location: 'Bengaluru',
    duration: '4 weeks',
    skills: ['Social Media', 'Content Creation', 'Photography'],
    description: 'Help manage our Instagram and create engaging content for our local cafe.',
    posted: '2 days ago',
    detailedDescription: 'Chai Point Cafe is looking for an enthusiastic first-year student to help boost our social media presence. You\'ll work closely with our owner to create engaging posts, take photos of our menu items, and interact with our local community online.',
    requirements: ['Basic photography skills', 'Active on social media', 'Creative mindset', 'Available 10-15 hours/week'],
    responsibilities: ['Create 3-4 Instagram posts per week', 'Respond to customer comments and messages', 'Take photos of daily specials', 'Track engagement metrics', 'Suggest content ideas'],
    contactEmail: 'contact@chaipointcafe.in',
    pay: '₹6,000'
  },
  {
    id: '2',
    title: 'Web Development Intern',
    company: 'TechNova Solutions',
    location: 'Pune',
    duration: '6 weeks',
    skills: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
    description: 'Build and maintain websites for small business clients using WordPress and custom code.',
    posted: '5 days ago',
    detailedDescription: 'Join our small web development agency and get hands-on experience building real websites for local businesses. You\'ll work on 2-3 client projects during your internship.',
    requirements: ['Basic HTML/CSS knowledge', 'Willingness to learn WordPress', 'Problem-solving skills', 'Good communication'],
    responsibilities: ['Update client websites', 'Fix minor bugs', 'Add new features', 'Test on different devices', 'Communicate with clients'],
    contactEmail: 'careers@technovasolutions.in',
    pay: '₹12,000'
  },
  {
    id: '3',
    title: 'Graphic Design Assistant',
    company: 'Creative Print Studio',
    location: 'Mumbai',
    duration: '3 weeks',
    skills: ['Adobe Photoshop', 'Illustrator', 'Design'],
    description: 'Create marketing materials and designs for local business clients.',
    posted: '1 week ago',
    detailedDescription: 'We\'re a print studio looking for a creative student to help with graphic design projects including flyers, business cards, and social media graphics.',
    requirements: ['Adobe Creative Suite basics', 'Eye for design', 'Attention to detail', 'Portfolio of work'],
    responsibilities: ['Design flyers and posters', 'Create social media graphics', 'Prepare files for print', 'Work with client feedback'],
    contactEmail: 'design@creativeprintstudio.in',
    pay: '₹5,000'
  },
  {
    id: '4',
    title: 'Data Entry & Analysis',
    company: 'Sharma Retail Chain',
    location: 'Delhi NCR',
    duration: '5 weeks',
    skills: ['Excel', 'Data Analysis', 'Organization'],
    description: 'Help organize and analyze sales data for our chain of retail stores.',
    posted: '3 days ago',
    detailedDescription: 'We need a detail-oriented student to help us make sense of our sales data and create reports that will guide our business decisions.',
    requirements: ['Proficiency in Excel', 'Analytical thinking', 'Accuracy', 'Basic statistics knowledge'],
    responsibilities: ['Input sales data', 'Create pivot tables and charts', 'Generate weekly reports', 'Identify trends', 'Present findings'],
    contactEmail: 'hr@sharmaretail.in',
    pay: '₹8,000'
  },
  {
    id: '5',
    title: 'Customer Service Support',
    company: 'FitZone Gym',
    location: 'Hyderabad',
    duration: '4 weeks',
    skills: ['Communication', 'Problem-solving', 'Organization'],
    description: 'Assist with member inquiries, schedule management, and front desk operations.',
    posted: '1 day ago',
    detailedDescription: 'Join our friendly gym team and learn customer service skills while helping our members have a great experience.',
    requirements: ['Friendly personality', 'Good communication', 'Reliable', 'Available evenings/weekends'],
    responsibilities: ['Greet members', 'Answer phone calls', 'Schedule appointments', 'Process memberships', 'Handle basic inquiries'],
    contactEmail: 'admin@fitzonegym.in',
    pay: '₹5,500'
  },
  {
    id: '6',
    title: 'Content Writing Intern',
    company: 'Digital Dukaan',
    location: 'Chennai',
    duration: '6 weeks',
    skills: ['Writing', 'SEO', 'Research'],
    description: 'Write blog posts and web content for small business clients in various industries.',
    posted: '4 days ago',
    detailedDescription: 'We\'re a digital marketing agency looking for a strong writer to create engaging content for our clients\' websites and blogs.',
    requirements: ['Excellent writing skills', 'Research abilities', 'Basic SEO knowledge', 'Adaptable writing style'],
    responsibilities: ['Write 2-3 blog posts per week', 'Research industry topics', 'Optimize content for SEO', 'Edit and proofread', 'Follow brand guidelines'],
    contactEmail: 'writers@digitaldukaan.in',
    pay: '₹9,000'
  },
  {
    id: '7',
    title: 'Mobile App Testing',
    company: 'AppWorks India',
    location: 'Bengaluru',
    duration: '4 weeks',
    skills: ['Testing', 'Android', 'iOS', 'Bug Reporting'],
    description: 'Test mobile applications and report bugs for startup clients.',
    posted: '3 days ago',
    detailedDescription: 'Join our QA team and help ensure quality for mobile apps we build for startups. You\'ll learn software testing methodologies and get hands-on experience with real products.',
    requirements: ['Own an Android/iOS device', 'Attention to detail', 'Basic understanding of apps', 'Good documentation skills'],
    responsibilities: ['Test app features on multiple devices', 'Document bugs clearly', 'Verify bug fixes', 'Suggest UX improvements', 'Create test cases'],
    contactEmail: 'qa@appworksindia.in',
    pay: '₹7,000'
  },
  {
    id: '8',
    title: 'Video Editing Intern',
    company: 'MediaCraft Studios',
    location: 'Mumbai',
    duration: '5 weeks',
    skills: ['Premiere Pro', 'After Effects', 'Video Editing'],
    description: 'Edit promotional videos and social media content for local businesses.',
    posted: '6 days ago',
    detailedDescription: 'We create video content for small businesses and need a talented editor to help with short-form content for social media and YouTube.',
    requirements: ['Adobe Premiere Pro/Final Cut Pro', 'Creative storytelling', 'Understanding of social media formats', 'Portfolio of work'],
    responsibilities: ['Edit 4-5 short videos per week', 'Add graphics and transitions', 'Color correction', 'Export in multiple formats', 'Collaborate with clients'],
    contactEmail: 'edit@mediacraftstudios.in',
    pay: '₹10,000'
  },
  {
    id: '9',
    title: 'Digital Marketing Assistant',
    company: 'GrowthHackers Co',
    location: 'Delhi NCR',
    duration: '6 weeks',
    skills: ['Google Ads', 'Facebook Ads', 'Analytics', 'Marketing'],
    description: 'Assist with digital ad campaigns for e-commerce clients.',
    posted: '2 days ago',
    detailedDescription: 'Learn digital marketing by working on real campaigns for e-commerce businesses. You\'ll help create ads, monitor performance, and optimize campaigns.',
    requirements: ['Interest in digital marketing', 'Basic understanding of social media', 'Analytical mindset', 'Google Analytics basics (preferred)'],
    responsibilities: ['Create ad copy and visuals', 'Monitor campaign performance', 'Generate weekly reports', 'A/B test different creatives', 'Research competitor strategies'],
    contactEmail: 'careers@growthhackers.in',
    pay: '₹8,500'
  },
  {
    id: '10',
    title: 'E-commerce Product Listing',
    company: 'ShopKart Solutions',
    location: 'Pune',
    duration: '3 weeks',
    skills: ['Excel', 'Product Photography', 'Writing', 'E-commerce'],
    description: 'Help list products on e-commerce platforms with descriptions and images.',
    posted: '1 day ago',
    detailedDescription: 'We help local businesses sell online. You\'ll photograph products, write descriptions, and upload them to platforms like Amazon and Flipkart.',
    requirements: ['Basic photography skills', 'Good writing skills', 'Detail-oriented', 'Familiarity with e-commerce sites'],
    responsibilities: ['Photograph products', 'Write product descriptions', 'Upload to e-commerce platforms', 'Update inventory', 'Optimize listings for search'],
    contactEmail: 'team@shopkartsolutions.in',
    pay: '₹6,500'
  },
  {
    id: '11',
    title: 'Event Coordination Assistant',
    company: 'EventsHub India',
    location: 'Hyderabad',
    duration: '4 weeks',
    skills: ['Organization', 'Communication', 'Coordination'],
    description: 'Support event planning and coordination for corporate and social events.',
    posted: '5 days ago',
    detailedDescription: 'Get hands-on experience in event management by assisting with corporate events, workshops, and social gatherings for local clients.',
    requirements: ['Excellent organizational skills', 'Strong communication', 'Team player', 'Available for weekend events'],
    responsibilities: ['Coordinate with vendors', 'Manage attendee lists', 'Assist during events', 'Handle logistics', 'Follow up with clients'],
    contactEmail: 'info@eventshubindia.in',
    pay: '₹7,500'
  },
  {
    id: '12',
    title: 'UI/UX Design Intern',
    company: 'DesignFirst Studio',
    location: 'Bengaluru',
    duration: '6 weeks',
    skills: ['Figma', 'Sketch', 'UI Design', 'UX Research'],
    description: 'Create user interfaces and conduct UX research for web and mobile projects.',
    posted: '4 days ago',
    detailedDescription: 'Join our design team and work on real client projects. You\'ll create wireframes, mockups, and prototypes while learning industry-standard design processes.',
    requirements: ['Figma/Sketch experience', 'Understanding of design principles', 'Portfolio required', 'User-centric mindset'],
    responsibilities: ['Create wireframes and mockups', 'Conduct user research', 'Design mobile and web interfaces', 'Create design systems', 'Present designs to clients'],
    contactEmail: 'design@designfirststudio.in',
    pay: '₹11,000'
  },
  {
    id: '13',
    title: 'Sales & Lead Generation',
    company: 'B2B Connect',
    location: 'Chennai',
    duration: '5 weeks',
    skills: ['Sales', 'Communication', 'Cold Calling', 'LinkedIn'],
    description: 'Generate leads and assist with sales outreach for B2B software products.',
    posted: '3 days ago',
    detailedDescription: 'Learn B2B sales by identifying potential clients, reaching out via email and calls, and setting up meetings for our sales team.',
    requirements: ['Strong communication skills', 'Confidence in calling/emailing', 'LinkedIn knowledge', 'Goal-oriented mindset'],
    responsibilities: ['Research potential clients', 'Cold call and email outreach', 'Qualify leads', 'Schedule demos', 'Maintain CRM database'],
    contactEmail: 'sales@b2bconnect.in',
    pay: '₹9,500'
  },
  {
    id: '14',
    title: 'Accounting & Finance Assistant',
    company: 'CA Mehta & Associates',
    location: 'Mumbai',
    duration: '4 weeks',
    skills: ['Tally', 'Excel', 'Accounting', 'GST'],
    description: 'Assist with bookkeeping, invoicing, and GST filing for small business clients.',
    posted: '1 week ago',
    detailedDescription: 'Work with a chartered accountant firm and gain practical experience in accounting, taxation, and financial management for SMEs.',
    requirements: ['Basic accounting knowledge', 'Tally/Excel proficiency', 'Understanding of GST (preferred)', 'Attention to detail'],
    responsibilities: ['Maintain books of accounts', 'Prepare invoices', 'Reconcile bank statements', 'Assist with GST filing', 'Generate financial reports'],
    contactEmail: 'careers@camehta.in',
    pay: '₹8,000'
  },
  {
    id: '15',
    title: 'HR Recruitment Intern',
    company: 'TalentPool HR',
    location: 'Delhi NCR',
    duration: '5 weeks',
    skills: ['Recruitment', 'Communication', 'LinkedIn', 'Screening'],
    description: 'Support recruitment process including candidate sourcing and interview coordination.',
    posted: '2 days ago',
    detailedDescription: 'Join our HR team and learn the recruitment lifecycle by sourcing candidates, screening resumes, and coordinating interviews for our clients.',
    requirements: ['Good communication skills', 'LinkedIn knowledge', 'Organized and detail-oriented', 'Interest in HR'],
    responsibilities: ['Post job openings', 'Source candidates on LinkedIn', 'Screen resumes', 'Schedule interviews', 'Maintain candidate database'],
    contactEmail: 'hr@talentpoolhr.in',
    pay: '₹7,000'
  },
  {
    id: '16',
    title: 'Market Research Analyst',
    company: 'InsightLab Research',
    location: 'Kolkata',
    duration: '4 weeks',
    skills: ['Research', 'Data Analysis', 'Excel', 'Surveys'],
    description: 'Conduct market research and analyze consumer trends for FMCG brands.',
    posted: '3 days ago',
    detailedDescription: 'Help us gather market intelligence for consumer goods companies. You\'ll design surveys, collect data, and create insights reports.',
    requirements: ['Strong analytical skills', 'Excel proficiency', 'Research methodology basics', 'Report writing skills'],
    responsibilities: ['Design survey questionnaires', 'Conduct consumer interviews', 'Analyze market data', 'Create presentation reports', 'Track competitor activities'],
    contactEmail: 'research@insightlab.in',
    pay: '₹8,500'
  },
  {
    id: '17',
    title: 'WordPress Blog Management',
    company: 'BlogSphere Media',
    location: 'Jaipur',
    duration: '3 weeks',
    skills: ['WordPress', 'Blogging', 'SEO', 'Content Management'],
    description: 'Manage WordPress blogs for lifestyle and travel clients.',
    posted: '5 days ago',
    detailedDescription: 'Maintain and update multiple WordPress blogs including publishing posts, managing comments, and optimizing for search engines.',
    requirements: ['WordPress basics', 'Good writing skills', 'Understanding of SEO', 'Image editing basics'],
    responsibilities: ['Publish blog posts', 'Moderate comments', 'Update plugins', 'Optimize images', 'Track analytics'],
    contactEmail: 'admin@blogsphere.in',
    pay: '₹6,000'
  },
  {
    id: '18',
    title: 'Python Automation Intern',
    company: 'AutomateX Solutions',
    location: 'Bengaluru',
    duration: '6 weeks',
    skills: ['Python', 'Automation', 'Scripting', 'Excel'],
    description: 'Build automation scripts to streamline business processes for clients.',
    posted: '1 day ago',
    detailedDescription: 'Learn business automation by creating Python scripts that automate repetitive tasks like data entry, report generation, and file management.',
    requirements: ['Python programming basics', 'Problem-solving skills', 'Understanding of file operations', 'Willingness to learn libraries'],
    responsibilities: ['Write automation scripts', 'Test and debug code', 'Document scripts', 'Train clients on usage', 'Optimize existing scripts'],
    contactEmail: 'dev@automatex.in',
    pay: '₹13,000'
  },
  {
    id: '19',
    title: 'Instagram Reels Creator',
    company: 'ViralVibe Agency',
    location: 'Mumbai',
    duration: '4 weeks',
    skills: ['Video Creation', 'Instagram', 'CapCut', 'Trending Content'],
    description: 'Create engaging Instagram Reels for fashion and lifestyle brands.',
    posted: '2 days ago',
    detailedDescription: 'Join our social media team and create viral-worthy Reels for our brand clients. You\'ll conceptualize, shoot, and edit short-form videos.',
    requirements: ['Understanding of Instagram trends', 'Basic video editing (CapCut/InShot)', 'Creative storytelling', 'Own smartphone with good camera'],
    responsibilities: ['Create 10-15 Reels per week', 'Stay updated on trends', 'Write engaging captions', 'Add trending music', 'Track performance metrics'],
    contactEmail: 'create@viralvibe.in',
    pay: '₹9,000'
  },
  {
    id: '20',
    title: 'Customer Support Chat Agent',
    company: 'QuickHelp Support',
    location: 'Pune',
    duration: '5 weeks',
    skills: ['Communication', 'Chat Support', 'Problem-solving', 'Typing Speed'],
    description: 'Provide customer support via live chat for e-commerce clients.',
    posted: '4 days ago',
    detailedDescription: 'Handle customer queries through live chat for online shopping platforms. Learn customer service skills while helping shoppers.',
    requirements: ['Fast typing speed (40+ WPM)', 'Good communication', 'Patience and empathy', 'Available for flexible shifts'],
    responsibilities: ['Respond to customer chats', 'Resolve order issues', 'Process refunds', 'Escalate complex queries', 'Maintain response quality'],
    contactEmail: 'support@quickhelp.in',
    pay: '₹7,500'
  },
  {
    id: '21',
    title: 'Local SEO Specialist',
    company: 'LocalBiz Marketing',
    location: 'Ahmedabad',
    duration: '5 weeks',
    skills: ['SEO', 'Google My Business', 'Local Marketing', 'Analytics'],
    description: 'Optimize Google My Business listings and local SEO for small businesses.',
    posted: '1 week ago',
    detailedDescription: 'Help local businesses improve their online visibility through Google My Business optimization and local SEO strategies.',
    requirements: ['Basic SEO knowledge', 'Google My Business familiarity', 'Analytical mindset', 'Good research skills'],
    responsibilities: ['Optimize GMB listings', 'Manage customer reviews', 'Create local citations', 'Track local rankings', 'Generate SEO reports'],
    contactEmail: 'team@localbizseo.in',
    pay: '₹8,000'
  },
  {
    id: '22',
    title: 'Email Marketing Assistant',
    company: 'MailBoost Marketing',
    location: 'Chennai',
    duration: '4 weeks',
    skills: ['Email Marketing', 'Copywriting', 'Mailchimp', 'Design'],
    description: 'Create and manage email campaigns for B2C businesses.',
    posted: '3 days ago',
    detailedDescription: 'Learn email marketing by creating newsletters, promotional emails, and automated sequences for our e-commerce clients.',
    requirements: ['Good writing skills', 'Basic design sense', 'Attention to detail', 'Interest in marketing'],
    responsibilities: ['Design email templates', 'Write email copy', 'Segment email lists', 'A/B test campaigns', 'Analyze open rates'],
    contactEmail: 'campaigns@mailboost.in',
    pay: '₹7,500'
  },
  {
    id: '23',
    title: 'PowerPoint Presentation Designer',
    company: 'SlideWorks Studio',
    location: 'Delhi NCR',
    duration: '3 weeks',
    skills: ['PowerPoint', 'Design', 'Visual Communication', 'Creativity'],
    description: 'Design professional presentations for corporate clients and startups.',
    posted: '6 days ago',
    detailedDescription: 'Transform boring slides into visually stunning presentations for business pitches, training materials, and client proposals.',
    requirements: ['Advanced PowerPoint skills', 'Design aesthetics', 'Understanding of visual hierarchy', 'Portfolio of slides'],
    responsibilities: ['Design presentation decks', 'Create custom graphics', 'Format data visualizations', 'Ensure brand consistency', 'Deliver on deadlines'],
    contactEmail: 'design@slideworks.in',
    pay: '₹9,500'
  },
  {
    id: '24',
    title: 'Food Photography Intern',
    company: 'Tasty Clicks Studio',
    location: 'Hyderabad',
    duration: '4 weeks',
    skills: ['Photography', 'Food Styling', 'Lightroom', 'Instagram'],
    description: 'Photograph food for restaurants, cafes, and food delivery apps.',
    posted: '2 days ago',
    detailedDescription: 'Work with restaurants to create mouth-watering food photos for menus, social media, and delivery platforms like Swiggy and Zomato.',
    requirements: ['Basic photography skills', 'Own DSLR/good smartphone', 'Eye for composition', 'Photo editing basics'],
    responsibilities: ['Photograph menu items', 'Edit photos in Lightroom', 'Style food for shoots', 'Deliver edited images', 'Coordinate with restaurant owners'],
    contactEmail: 'photo@tastyclicks.in',
    pay: '₹10,000'
  },
  {
    id: '25',
    title: 'Social Media Analytics',
    company: 'DataTrack Analytics',
    location: 'Bengaluru',
    duration: '5 weeks',
    skills: ['Analytics', 'Excel', 'Social Media', 'Data Visualization'],
    description: 'Track and analyze social media metrics for brand clients.',
    posted: '4 days ago',
    detailedDescription: 'Monitor social media performance across platforms and create weekly/monthly reports showing engagement trends and growth metrics.',
    requirements: ['Excel proficiency', 'Understanding of social media platforms', 'Data analysis skills', 'Good presentation skills'],
    responsibilities: ['Track daily metrics', 'Create performance dashboards', 'Identify trends', 'Generate weekly reports', 'Suggest improvements'],
    contactEmail: 'analytics@datatrack.in',
    pay: '₹8,500'
  },
  {
    id: '26',
    title: 'Virtual Assistant',
    company: 'TaskMaster VA',
    location: 'Remote',
    duration: '6 weeks',
    skills: ['Organization', 'Email Management', 'Scheduling', 'Communication'],
    description: 'Provide virtual assistance to entrepreneurs and small business owners.',
    posted: '1 day ago',
    detailedDescription: 'Support busy professionals with email management, calendar scheduling, research tasks, and general administrative work remotely.',
    requirements: ['Excellent organizational skills', 'Strong communication', 'Tech-savvy', 'Reliable internet connection'],
    responsibilities: ['Manage emails and calendars', 'Schedule meetings', 'Conduct online research', 'Prepare documents', 'Coordinate tasks'],
    contactEmail: 'admin@taskmasterva.in',
    pay: '₹9,000'
  },
  {
    id: '27',
    title: 'YouTube Thumbnail Designer',
    company: 'ThumbCraft Designs',
    location: 'Mumbai',
    duration: '4 weeks',
    skills: ['Photoshop', 'Graphic Design', 'YouTube', 'Creativity'],
    description: 'Design eye-catching thumbnails for YouTubers and content creators.',
    posted: '5 days ago',
    detailedDescription: 'Create click-worthy YouTube thumbnails that help creators boost their views. Work with multiple channels across different niches.',
    requirements: ['Photoshop/Canva expertise', 'Understanding of YouTube trends', 'Fast turnaround ability', 'Portfolio required'],
    responsibilities: ['Design 15-20 thumbnails per week', 'Follow brand guidelines', 'A/B test designs', 'Stay updated on trends', 'Iterate based on feedback'],
    contactEmail: 'create@thumbcraft.in',
    pay: '₹8,000'
  },
  {
    id: '28',
    title: 'Shopify Store Assistant',
    company: 'eShop Builders',
    location: 'Pune',
    duration: '5 weeks',
    skills: ['Shopify', 'E-commerce', 'Product Listing', 'Customer Service'],
    description: 'Help set up and manage Shopify stores for small businesses.',
    posted: '3 days ago',
    detailedDescription: 'Assist in building Shopify stores including product uploads, theme customization, and order management for entrepreneurs going online.',
    requirements: ['Basic Shopify knowledge', 'Detail-oriented', 'E-commerce understanding', 'Good communication'],
    responsibilities: ['Upload products', 'Customize themes', 'Process orders', 'Manage inventory', 'Handle customer queries'],
    contactEmail: 'shopify@eshopbuilders.in',
    pay: '₹10,500'
  },
  {
    id: '29',
    title: 'LinkedIn Content Writer',
    company: 'ProfessionalPost Agency',
    location: 'Bengaluru',
    duration: '4 weeks',
    skills: ['Writing', 'LinkedIn', 'B2B Marketing', 'Communication'],
    description: 'Write engaging LinkedIn posts for professionals and B2B companies.',
    posted: '2 days ago',
    detailedDescription: 'Create thought-leadership content and engaging posts for LinkedIn profiles and company pages targeting professional audiences.',
    requirements: ['Strong writing skills', 'Active on LinkedIn', 'Understanding of B2B space', 'Professional tone'],
    responsibilities: ['Write 10-15 LinkedIn posts weekly', 'Research industry topics', 'Adapt to different voices', 'Engage with comments', 'Track post performance'],
    contactEmail: 'write@professionalpost.in',
    pay: '₹9,500'
  },
  {
    id: '30',
    title: 'WhatsApp Business Manager',
    company: 'ChatComm Solutions',
    location: 'Delhi NCR',
    duration: '3 weeks',
    skills: ['WhatsApp Business', 'Communication', 'Customer Service', 'CRM'],
    description: 'Manage WhatsApp Business accounts for local retailers and service providers.',
    posted: '1 week ago',
    detailedDescription: 'Handle customer inquiries, send broadcast messages, and manage catalogs on WhatsApp Business for small businesses.',
    requirements: ['Familiarity with WhatsApp Business', 'Quick response time', 'Good communication', 'Customer service mindset'],
    responsibilities: ['Respond to customer messages', 'Send promotional broadcasts', 'Update product catalogs', 'Tag and organize chats', 'Track conversion rates'],
    contactEmail: 'whatsapp@chatcomm.in',
    pay: '₹6,500'
  },
  {
    id: '31',
    title: 'React.js Frontend Developer',
    company: 'WebStack Technologies',
    location: 'Bengaluru',
    duration: '6 weeks',
    skills: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Git'],
    description: 'Build responsive web applications using React.js for startup clients.',
    posted: '2 days ago',
    detailedDescription: 'Join our development team and work on real React projects. You\'ll create reusable components, integrate APIs, and build modern web interfaces.',
    requirements: ['React basics', 'JavaScript fundamentals', 'HTML/CSS knowledge', 'Git version control', 'Problem-solving skills'],
    responsibilities: ['Develop React components', 'Integrate REST APIs', 'Write clean code', 'Fix bugs and issues', 'Participate in code reviews'],
    contactEmail: 'dev@webstacktech.in',
    pay: '₹15,000'
  },
  {
    id: '32',
    title: 'Data Science Intern',
    company: 'DataMinds Analytics',
    location: 'Pune',
    duration: '6 weeks',
    skills: ['Python', 'Pandas', 'Data Analysis', 'Visualization', 'SQL'],
    description: 'Analyze datasets and create visualizations for business insights.',
    posted: '4 days ago',
    detailedDescription: 'Work with real-world datasets to extract insights. You\'ll clean data, perform analysis, and create visualizations using Python libraries.',
    requirements: ['Python programming', 'Pandas/NumPy basics', 'SQL fundamentals', 'Statistical thinking', 'Jupyter Notebooks'],
    responsibilities: ['Clean and preprocess data', 'Perform exploratory analysis', 'Create data visualizations', 'Build simple ML models', 'Present findings'],
    contactEmail: 'data@dataminds.in',
    pay: '₹14,000'
  },
  {
    id: '33',
    title: 'Android App Development',
    company: 'MobileFirst Studios',
    location: 'Hyderabad',
    duration: '6 weeks',
    skills: ['Android', 'Java', 'Kotlin', 'Android Studio', 'XML'],
    description: 'Develop Android applications for local businesses and startups.',
    posted: '3 days ago',
    detailedDescription: 'Build native Android apps from scratch. Work on UI design, API integration, and database implementation for real client projects.',
    requirements: ['Java/Kotlin basics', 'Android Studio familiarity', 'OOP concepts', 'Basic XML knowledge', 'Eagerness to learn'],
    responsibilities: ['Build app screens', 'Implement features', 'Integrate APIs', 'Test on devices', 'Fix bugs and crashes'],
    contactEmail: 'android@mobilefirst.in',
    pay: '₹16,000'
  },
  {
    id: '34',
    title: 'Database Administrator Intern',
    company: 'DataVault Solutions',
    location: 'Chennai',
    duration: '5 weeks',
    skills: ['MySQL', 'PostgreSQL', 'SQL', 'Database Design', 'Backup'],
    description: 'Manage databases, perform backups, and optimize queries for SME clients.',
    posted: '5 days ago',
    detailedDescription: 'Learn database administration by maintaining MySQL/PostgreSQL databases for small businesses. Handle backups, optimization, and basic security.',
    requirements: ['SQL knowledge', 'Database concepts', 'Basic Linux commands', 'Attention to detail', 'Problem-solving skills'],
    responsibilities: ['Write SQL queries', 'Perform database backups', 'Optimize slow queries', 'Monitor database health', 'Document procedures'],
    contactEmail: 'dba@datavault.in',
    pay: '₹12,000'
  },
  {
    id: '35',
    title: 'Machine Learning Intern',
    company: 'AI Labs India',
    location: 'Bengaluru',
    duration: '6 weeks',
    skills: ['Python', 'Machine Learning', 'Scikit-learn', 'TensorFlow', 'Math'],
    description: 'Build and train machine learning models for predictive analytics projects.',
    posted: '1 day ago',
    detailedDescription: 'Work on supervised and unsupervised learning projects. Train models for classification, regression, and clustering tasks using real datasets.',
    requirements: ['Python proficiency', 'ML basics', 'Linear algebra basics', 'Statistics fundamentals', 'Scikit-learn knowledge'],
    responsibilities: ['Prepare training datasets', 'Build ML models', 'Tune hyperparameters', 'Evaluate model performance', 'Document experiments'],
    contactEmail: 'ml@ailabs.in',
    pay: '₹17,000'
  },
  {
    id: '36',
    title: 'DevOps Intern',
    company: 'CloudOps Technologies',
    location: 'Pune',
    duration: '5 weeks',
    skills: ['Linux', 'Docker', 'Git', 'CI/CD', 'Bash Scripting'],
    description: 'Support DevOps operations including deployments, monitoring, and automation.',
    posted: '6 days ago',
    detailedDescription: 'Learn DevOps practices by working with Docker containers, CI/CD pipelines, and cloud infrastructure for web applications.',
    requirements: ['Linux command line', 'Basic networking', 'Git fundamentals', 'Scripting basics', 'Willingness to learn'],
    responsibilities: ['Deploy applications', 'Write automation scripts', 'Monitor server health', 'Maintain Docker containers', 'Assist with CI/CD'],
    contactEmail: 'devops@cloudops.in',
    pay: '₹13,500'
  },
  {
    id: '37',
    title: 'Cybersecurity Analyst Intern',
    company: 'SecureNet Solutions',
    location: 'Mumbai',
    duration: '5 weeks',
    skills: ['Network Security', 'Ethical Hacking', 'Linux', 'Security Tools'],
    description: 'Assist with security audits and vulnerability assessments for client systems.',
    posted: '3 days ago',
    detailedDescription: 'Learn cybersecurity by conducting security assessments, identifying vulnerabilities, and helping secure client networks and applications.',
    requirements: ['Basic networking concepts', 'Linux familiarity', 'Interest in security', 'Ethical hacking basics', 'Analytical thinking'],
    responsibilities: ['Scan for vulnerabilities', 'Analyze security logs', 'Document findings', 'Test security patches', 'Research threats'],
    contactEmail: 'security@securenet.in',
    pay: '₹14,500'
  },
  {
    id: '38',
    title: 'Node.js Backend Developer',
    company: 'ServerSide Labs',
    location: 'Bengaluru',
    duration: '6 weeks',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'REST API', 'JavaScript'],
    description: 'Develop REST APIs and backend services using Node.js and Express.',
    posted: '2 days ago',
    detailedDescription: 'Build scalable backend services for web and mobile apps. Work with databases, authentication, and API development.',
    requirements: ['JavaScript proficiency', 'Node.js basics', 'REST API concepts', 'Database fundamentals', 'Git knowledge'],
    responsibilities: ['Build REST APIs', 'Implement authentication', 'Database integration', 'Write API documentation', 'Test endpoints'],
    contactEmail: 'backend@serversidelabs.in',
    pay: '₹15,500'
  },
  {
    id: '39',
    title: 'Flutter App Developer',
    company: 'CrossPlatform Apps',
    location: 'Hyderabad',
    duration: '6 weeks',
    skills: ['Flutter', 'Dart', 'Mobile Development', 'Firebase', 'UI Design'],
    description: 'Create cross-platform mobile apps using Flutter framework.',
    posted: '4 days ago',
    detailedDescription: 'Build beautiful mobile apps that work on both iOS and Android using Flutter. Implement features, integrate APIs, and deploy to stores.',
    requirements: ['Dart programming', 'Flutter basics', 'Mobile UI concepts', 'API integration knowledge', 'Problem-solving skills'],
    responsibilities: ['Develop Flutter widgets', 'Implement app features', 'Integrate Firebase', 'Test on devices', 'Fix UI/UX issues'],
    contactEmail: 'flutter@crossplatform.in',
    pay: '₹16,500'
  },
  {
    id: '40',
    title: 'Cloud Computing Intern',
    company: 'SkyTech Cloud',
    location: 'Delhi NCR',
    duration: '5 weeks',
    skills: ['AWS', 'Cloud Computing', 'EC2', 'S3', 'Networking'],
    description: 'Work with AWS services to deploy and manage cloud infrastructure.',
    posted: '1 week ago',
    detailedDescription: 'Get hands-on experience with Amazon Web Services. Deploy applications, manage storage, and monitor cloud resources for client projects.',
    requirements: ['Basic cloud concepts', 'Linux fundamentals', 'Networking basics', 'Eagerness to learn AWS', 'Problem-solving skills'],
    responsibilities: ['Deploy EC2 instances', 'Configure S3 storage', 'Monitor cloud resources', 'Manage IAM policies', 'Document setups'],
    contactEmail: 'cloud@skytech.in',
    pay: '₹14,000'
  },
  {
    id: '41',
    title: 'Full Stack Developer Intern',
    company: 'CodeCraft Solutions',
    location: 'Pune',
    duration: '6 weeks',
    skills: ['MERN Stack', 'React', 'Node.js', 'MongoDB', 'Express'],
    description: 'Build full-stack web applications using the MERN stack for startups.',
    posted: '3 days ago',
    detailedDescription: 'Work on complete web applications from frontend to backend. Build responsive UIs with React and robust APIs with Node.js.',
    requirements: ['React knowledge', 'Node.js basics', 'MongoDB fundamentals', 'REST API understanding', 'Git proficiency'],
    responsibilities: ['Develop frontend and backend', 'Create database schemas', 'Build REST APIs', 'Implement authentication', 'Deploy applications'],
    contactEmail: 'fullstack@codecraft.in',
    pay: '₹18,000'
  },
  {
    id: '42',
    title: 'IoT Developer Intern',
    company: 'SmartDevices Lab',
    location: 'Bengaluru',
    duration: '5 weeks',
    skills: ['Arduino', 'Raspberry Pi', 'Python', 'Sensors', 'IoT'],
    description: 'Develop IoT solutions using microcontrollers and sensors for smart devices.',
    posted: '5 days ago',
    detailedDescription: 'Build Internet of Things projects for home automation and industrial monitoring. Work with sensors, microcontrollers, and cloud connectivity.',
    requirements: ['Arduino/Raspberry Pi basics', 'Python/C++ knowledge', 'Electronics fundamentals', 'Problem-solving skills', 'Hands-on mindset'],
    responsibilities: ['Program microcontrollers', 'Interface sensors', 'Collect sensor data', 'Build prototypes', 'Test IoT systems'],
    contactEmail: 'iot@smartdevices.in',
    pay: '₹13,000'
  },
  {
    id: '43',
    title: 'Game Development Intern',
    company: 'PixelPlay Studios',
    location: 'Mumbai',
    duration: '6 weeks',
    skills: ['Unity', 'C#', 'Game Design', '2D/3D Graphics', 'Physics'],
    description: 'Create 2D/3D games using Unity engine for mobile and desktop platforms.',
    posted: '2 days ago',
    detailedDescription: 'Join our indie game studio and build games from concept to launch. Work on gameplay mechanics, physics, UI, and game logic.',
    requirements: ['Unity basics', 'C# programming', 'Game design concepts', 'Creative thinking', 'Problem-solving skills'],
    responsibilities: ['Develop game mechanics', 'Implement UI elements', 'Add physics and animations', 'Test gameplay', 'Fix bugs'],
    contactEmail: 'games@pixelplay.in',
    pay: '₹15,000'
  },
  {
    id: '44',
    title: 'Blockchain Developer Intern',
    company: 'ChainTech India',
    location: 'Bengaluru',
    duration: '6 weeks',
    skills: ['Blockchain', 'Solidity', 'Ethereum', 'Smart Contracts', 'Web3'],
    description: 'Develop smart contracts and decentralized applications on Ethereum.',
    posted: '4 days ago',
    detailedDescription: 'Learn blockchain development by building smart contracts and dApps. Work with Solidity, Web3.js, and Ethereum test networks.',
    requirements: ['Programming fundamentals', 'JavaScript knowledge', 'Blockchain basics', 'Logical thinking', 'Interest in Web3'],
    responsibilities: ['Write smart contracts', 'Test on test networks', 'Build dApp frontend', 'Debug contracts', 'Document code'],
    contactEmail: 'blockchain@chaintech.in',
    pay: '₹19,000'
  },
  {
    id: '45',
    title: 'AI Chatbot Developer',
    company: 'BotGenius AI',
    location: 'Hyderabad',
    duration: '5 weeks',
    skills: ['Python', 'NLP', 'Dialogflow', 'Chatbots', 'Machine Learning'],
    description: 'Build conversational AI chatbots for customer service automation.',
    posted: '1 day ago',
    detailedDescription: 'Create intelligent chatbots using NLP and machine learning. Integrate with websites and messaging platforms for businesses.',
    requirements: ['Python programming', 'NLP basics', 'API integration', 'Logical thinking', 'Interest in AI'],
    responsibilities: ['Train chatbot models', 'Design conversation flows', 'Integrate with platforms', 'Test chatbot responses', 'Optimize accuracy'],
    contactEmail: 'ai@botgenius.in',
    pay: '₹16,000'
  }
];

interface BrowseViewProps {
  onInternshipClick: (internship: Internship) => void;
  internships: Internship[];
}

function locationsFor(location: string) {
  return location.replace(/\s*\(Hybrid\)$/i, '').split(',').map(city => city.trim()).filter(Boolean);
}

export function BrowseView({ onInternshipClick, internships }: BrowseViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const allLocations = Array.from(new Set(internships.flatMap(i => locationsFor(i.location)))).sort();

  const allSkills = Array.from(
    new Set(internships.flatMap(i => i.skills))
  ).sort();

  const filteredInternships = internships.filter(internship => {
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch = [internship.title, internship.company, internship.location, internship.description].some(field => field.toLowerCase().includes(query));

    const matchesSkill =
      selectedSkill === 'all' ||
      internship.skills.includes(selectedSkill);

    const matchesLocation = selectedLocation === 'all' || locationsFor(internship.location).includes(selectedLocation);
    return matchesSearch && matchesSkill && matchesLocation;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <GlassHeading icon={Briefcase} title="Browse internships" description={`${archiveLabel}. Archived listings aren’t open for applications here. New SkillNest preview posts also appear in this catalog.`} />

      <div className={`${glassPanel} mb-6 flex flex-wrap gap-3 p-3 sm:p-4`}>
        <div className="relative min-w-0 flex-[1_1_16rem]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by role, company, or location"
            aria-label="Search by role, company, or location"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>

        <div className="relative min-w-0 flex-[0_1_14rem]">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <select
            aria-label="Filter by location"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full border border-gray-300 rounded-lg bg-white py-3 pl-10 pr-3"
          >
            <option value="all">All locations</option>
            {allLocations.map(location => <option key={location} value={location}>{location}</option>)}
          </select>
        </div>
        {allSkills.length > 0 && <div className="relative min-w-0 flex-[0_1_14rem]">
          <select
            aria-label="Filter by skill"
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="w-full border border-gray-300 rounded-lg bg-white p-3"
          >
            <option value="all">All Skills</option>
            {allSkills.map(skill => (
              <option key={skill} value={skill}>{skill}</option>
            ))}
          </select>
        </div>}
      </div>

      <div className="mb-4 text-sm text-gray-600">
        {filteredInternships.length} {filteredInternships.length === 1 ? 'opportunity' : 'opportunities'} found
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredInternships.map((internship) => (
          <InternshipCard
            key={internship.id}
            {...internship}
            onClick={() => onInternshipClick(internship)}
          />
        ))}
      </div>

      {filteredInternships.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No internships match your search criteria.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedSkill('all');
              setSelectedLocation('all');
            }}
            className="mt-4 text-blue-600 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
