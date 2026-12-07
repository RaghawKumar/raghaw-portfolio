export const profile = {
  name: 'Raghaw Kumar', brand: 'raghaw.', role: 'Mobile Application Developer',
  intro: 'I build thoughtful mobile products, from the first interface to the systems that make them work.',
  email: 'raghawkumar.codes@gmail.com', location: 'India', availability: 'Open to opportunities',
  linkedin: 'https://www.linkedin.com/in/raghaw-kumar/', github: 'https://github.com/',
};
export const projects = [
  { slug:'piggyback', name:'Piggyback', category:'Full Stack', type:'Logistics marketplace', summary:'A logistics marketplace connecting people who need things moved with trusted carriers.', stack:['Flutter','Node.js','Stripe'], number:'01', accent:'#d6ff2f', scope:'Mobile product · Payments · Marketplace', links:[] },
  { slug:'mindto', name:'Mindto', category:'Flutter', type:'Mobile application', summary:'A mobile app available on the Apple App Store.', stack:['Flutter'], number:'02', accent:'#f8b5a8', scope:'Mobile product', links:[{label:'App Store',url:'https://apps.apple.com/in/app/mindto/id6747712201'}] },
  { slug:'flowysis', name:'Flowysis', category:'React Native', type:'Childcare management', summary:'A childcare management app available on Google Play and the Apple App Store.', stack:['React Native','Apple Pay','Firebase'], number:'03', accent:'#f8b5a8', scope:'Mobile product · Payments', links:[{label:'Google Play',url:'https://play.google.com/store/apps/details?id=com.childcaresms&pcampaignid=web_share'},{label:'App Store',url:'https://apps.apple.com/in/app/flowysis/id6756605730'}] },
  { slug:'el-manantial', name:'El Manantial', category:'Flutter', type:'Property management', summary:'A property management platform with owner, tenant and staff apps available on Google Play and the Apple App Store.', stack:['Flutter','Melos','Dart'], number:'04', accent:'#c7c9ff', scope:'Multi-app architecture · Mobile', links:[{label:'Owner · Google Play',url:'https://play.google.com/store/apps/details?id=com.elmanantial.owner&pcampaignid=web_share'},{label:'Owner · App Store',url:'https://apps.apple.com/in/app/el-manantial-owner/id6805005297'},{label:'Tenant · Google Play',url:'https://play.google.com/store/apps/details?id=com.elmanantial.resident&pcampaignid=web_share'},{label:'Tenant · App Store',url:'https://apps.apple.com/in/app/el-manantial-tenant/id6805013007'},{label:'Staff · Google Play',url:'https://play.google.com/store/apps/details?id=com.elmanantial.staff&pcampaignid=web_share'},{label:'Staff · App Store',url:'https://apps.apple.com/in/app/el-manantial-staff/id6802244130'}] },
  { slug:'meax', name:'MEAX LLC', category:'React Native', type:'Delivery marketplace', summary:'A delivery marketplace experience built for dependable ordering and fulfillment.', stack:['Expo','Firebase','React Native'], number:'05', accent:'#ffc768', scope:'Mobile product · Real-time data', links:[] },
  { slug:'ma3', name:'MA3', category:'React Native', type:'Ride-sharing platform', summary:'A location-led ride-sharing product with apps available on Google Play and the Apple App Store.', stack:['React Native','Maps','Socket.IO'], number:'06', accent:'#9fe2d2', scope:'Maps · Real-time services', links:[{label:'Google Play',url:'https://play.google.com/store/apps/details?id=co.ma3llc&pcampaignid=web_share'},{label:'App Store',url:'https://apps.apple.com/us/app/ma3/id6762648482'}] },
  { slug:'barci-repairs', name:'Barci Repairs', category:'Flutter', type:'Service management', summary:'A service workflow app helping customers and teams keep repair jobs moving.', stack:['Flutter','REST APIs','Firebase'], number:'07', accent:'#f5a9d5', scope:'Mobile product · API integration', links:[{label:'Google Play',url:'https://play.google.com/store/apps/details?id=com.barcirepairs.app&pcampaignid=web_share'},{label:'App Store',url:'https://apps.apple.com/in/app/barci-repairs/id6763990593'}] },
];
export const skills = [
  {title:'Mobile development', items:['Flutter','Dart','React Native','Expo','Swift','Java']},
  {title:'Backend & APIs', items:['Node.js','Express.js','Spring Boot','REST APIs']},
  {title:'Data & state', items:['PostgreSQL','Prisma','Firebase','BLoC','Provider','Riverpod']},
  {title:'Cloud & delivery', items:['AWS','GCP','Docker','GitHub','App Store Connect','Google Play Console','EAS','Xcode']},
  {title:'Payments & real-time', items:['Stripe','Apple Pay','Telr','Socket.IO','Twilio','FCM','Google Maps']},
];
export const experience = [
  {role:'Mobile Application Developer', org:'Mobrilz Pvt. Ltd.', detail:'Cross-platform development, native SDK integrations, payment workflows, application maintenance and production deployments.', date:'Professional experience'},
  {role:'Software Development Intern', org:'Internship experience', detail:'Mobile development, API integration, debugging and software engineering fundamentals.', date:'Internship'},
  {role:'B.Tech, Computer Science & Engineering', org:'Education', detail:'Academic foundation in software engineering and computer science.', date:'Education'},
];
export const services = [
  ['Mobile app development','Cross-platform Android and iOS applications built around real user needs.'],['Backend & API integration','Authentication, REST APIs and reliable connections to your services.'],['Payments','Payment experiences with Stripe, Apple Pay and Telr.'],['Real-time features','Chat, push notifications, live updates and location services.'],['App Store deployment','Release preparation, signing, testing and production launches.'],['App maintenance','Fixes, performance improvements and considered product evolution.'],
];
export const posts = [
  {slug:'flutter-clean-architecture',title:'Flutter Clean Architecture, in practice',category:'Flutter',excerpt:'A practical way to organize a Flutter app so features stay understandable as the product grows.'},
  {slug:'native-apple-pay-react-native',title:'Integrating native Apple Pay in React Native',category:'Payments',excerpt:'The moving parts behind a polished payment flow, from native setup to a useful failure state.'},
  {slug:'choosing-state-management',title:'Choosing state management for a Flutter app',category:'Architecture',excerpt:'A grounded way to think about BLoC, Riverpod and the needs of the product in front of you.'},
  {slug:'shipping-mobile-apps',title:'What it takes to ship a mobile app',category:'Delivery',excerpt:'A look at the details that make the difference between a build and a dependable release.'},
];
