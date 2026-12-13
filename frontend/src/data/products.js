import inviteMeLogo from '../assests/products/InviteMe.png';
import finpilotLogo from '../assests/products/finpilot.png';

export const products = [
  {
    name: 'InviteMe',
    logo: inviteMeLogo,
    category: 'DIGITAL INVITATIONS & EVENTS',
    description:
      'Create beautiful digital invitations, share them with guests, and keep every RSVP in one calm, organized place.',
    features: [
      'Create and share personalized digital invitations',
      'Keep event information together in one place',
      'Track guest RSVPs and responses',
    ],
    website: 'https://inviteme.codeprolk.com',
    accent: 'invite',
    preview: {
      label: 'A THOUGHTFUL EVENT EXPERIENCE',
      title: 'Bring everyone to the moment.',
      detail: 'A personal invitation, with every response in its place.',
      panelTitle: 'Event page',
      rows: ['A page made for your event', 'Share with your guests', 'RSVPs, gathered together'],
    },
  },
  {
    name: 'FinPilot AI',
    logo: finpilotLogo,
    category: 'AI-POWERED FINANCE ASSISTANT',
    description:
      'Your AI-powered finance assistant for tracking, planning, and managing business finances with greater clarity.',
    features: [
      'Track income, expenses, receivables, and payables',
      'Get AI CFO insights and assistant support',
      'Review cash flow, profit, and monthly reports',
    ],
    website: 'https://finpilot.codeprolk.com',
    accent: 'finpilot',
    preview: {
      label: 'YOUR FINANCES, IN CONTEXT',
      title: 'Know where your business stands.',
      detail: 'Track the numbers. Ask better questions. Plan your next move.',
      panelTitle: 'Business finance',
      rows: ['Income & expenses', 'Cash flow & profit', 'AI CFO insights'],
    },
  },
];
