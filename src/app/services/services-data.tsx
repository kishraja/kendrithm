
import { ReactElement } from "react";
import { Code, Search, LineChart, Users, BarChart, Smartphone } from 'lucide-react';

export interface Service {
    slug: string;
    title: string;
    icon: ReactElement;
    shortDescription: string;
    longDescription: string;
    features: {
        title: string;
        description: string;
    }[];
}

export const services: Service[] = [
    {
        slug: 'web-development',
        title: 'Web Design & Development',
        icon: <Code className="w-8 h-8 text-primary" />,
        shortDescription: 'Crafting beautiful, responsive, and high-performing websites.',
        longDescription: 'We build custom websites that not only look stunning but also drive business goals. From e-commerce platforms to corporate sites, our development process is focused on user experience, performance, and scalability.',
        features: [
            { title: 'Custom Design', description: 'Unique, brand-aligned designs that captivate your audience.' },
            { title: 'Responsive Development', description: 'Flawless performance on all devices, from desktops to smartphones.' },
            { title: 'E-commerce Solutions', description: 'Robust online stores to sell your products and services.' },
            { title: 'Website Maintenance', description: 'Ongoing support to keep your site secure, updated, and running smoothly.' },
        ],
    },
    {
        slug: 'seo',
        title: 'SEO Services',
        icon: <Search className="w-8 h-8 text-primary" />,
        shortDescription: 'Boosting your visibility on search engines to attract organic traffic.',
        longDescription: 'Our SEO strategies are designed to increase your website\'s rankings in search engine results, driving qualified organic traffic. We focus on sustainable, white-hat techniques for long-term success.',
        features: [
            { title: 'SEO Audit', description: 'A comprehensive analysis of your website to identify opportunities for improvement.' },
            { title: 'Keyword Research', description: 'Targeting the right keywords to attract your ideal customers.' },
            { title: 'On-Page Optimization', description: 'Optimizing content and HTML source code for search engines.' },
            { title: 'Off-Page Optimization', description: 'Building high-quality backlinks to increase your site\'s authority.' },
        ],
    },
    {
        slug: 'sem',
        title: 'SEM Services',
        icon: <LineChart className="w-8 h-8 text-primary" />,
        shortDescription: 'Strategic search engine marketing to drive targeted leads.',
        longDescription: 'Leverage the power of paid search advertising with our expert SEM services. We create, manage, and optimize campaigns on platforms like Google Ads to deliver immediate, targeted traffic and a high return on investment.',
        features: [
            { title: 'Campaign Strategy', description: 'Developing a tailored strategy based on your business objectives.' },
            { title: 'Ad Creation & Optimization', description: 'Crafting compelling ad copy and continuously improving performance.' },
            { title: 'Conversion Tracking', description: 'Measuring what matters to ensure your campaigns are driving results.' },
            { title: 'Transparent Reporting', description: 'Clear, concise reports to track your campaign\'s success.' },
        ],
    },
    {
        slug: 'smm',
        title: 'Social Media Marketing',
        icon: <Users className="w-8 h-8 text-primary" />,
        shortDescription: 'Engaging your audience and building a strong social media presence.',
        longDescription: 'We help you connect with your audience on social media platforms where they are most active. From content creation to community management, we build a strong, engaging brand presence.',
        features: [
            { title: 'Strategy & Audit', description: 'Analyzing your current presence and developing a roadmap for success.' },
            { title: 'Content Creation', description: 'Creating engaging content that resonates with your target audience.' },
            { title: 'Advertising Campaigns', description: 'Running targeted ad campaigns to reach new customers.' },
            { title: 'Community Engagement', description: 'Building relationships with your followers to foster loyalty.' },
        ],
    },
    {
        slug: 'performance-marketing',
        title: 'Performance Marketing',
        icon: <BarChart className="w-8 h-8 text-primary" />,
        shortDescription: 'Data-driven campaigns on Google & Meta for maximum ROI.',
        longDescription: 'Our performance marketing services are all about results. We use a data-first approach to run highly optimized ad campaigns across multiple platforms, including Google and Meta (Facebook & Instagram), ensuring every dollar you spend is maximized for ROI.',
        features: [
            { title: 'Google Ads Management', description: 'Expert management of your Google search, display, and video campaigns.' },
            { title: 'Meta Ads (Facebook & Instagram)', description: 'Targeted advertising on the world\'s largest social platforms.' },
            { title: 'Multi-platform Campaigns', description: 'Integrated campaigns that reach your customers wherever they are online.' },
            { title: 'A/B Testing & Optimization', description: 'Continuously testing and refining for peak campaign performance.' },
        ],
    },
    {
        slug: 'mobile-app-development',
        title: 'Mobile App Development',
        icon: <Smartphone className="w-8 h-8 text-primary" />,
        shortDescription: 'Building native and cross-platform mobile apps for iOS and Android.',
        longDescription: 'Turn your ideas into powerful mobile applications. We specialize in developing intuitive, high-performance mobile apps for both iOS and Android platforms, ensuring a seamless user experience that drives engagement and business value.',
        features: [
            { title: 'iOS & Android Development', description: 'Native app development for optimal performance and user experience.' },
            { title: 'Cross-Platform (React Native)', description: 'Efficient development using frameworks like React Native to reach a wider audience.' },
            { title: 'UI/UX Design for Mobile', description: 'Creating beautiful and intuitive interfaces that users love.' },
            { title: 'App Store Submission & Support', description: 'Guiding you through the app store submission process and providing ongoing support.' },
        ],
    }
];
