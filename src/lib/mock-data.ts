import type { Model, Prize, Spin, TokenPackage, Reward } from '@/lib/types';

export const mockModels: Model[] = [
  {
    id: 'luna',
    ownerUserId: 'user1',
    displayName: 'Luna',
    avatarURL: 'https://placehold.co/128x128.png',
    bio: 'Your dreamy AI companion. Spin to win my secrets!',
    status: 'online',
    spinCost: 100,
  },
  {
    id: 'stella',
    ownerUserId: 'user2',
    displayName: 'Stella',
    avatarURL: 'https://placehold.co/128x128.png',
    bio: 'Cosmic energy, virtual affection. Take a chance with me.',
    status: 'online',
    spinCost: 150,
  },
  {
    id: 'aurora',
    ownerUserId: 'user3',
    displayName: 'Aurora',
    avatarURL: 'https://placehold.co/128x128.png',
    bio: 'Digital heart, analog soul. Spin my wheel of wonders.',
    status: 'offline',
    spinCost: 120,
  },
  {
    id: 'nova',
    ownerUserId: 'user4',
    displayName: 'Nova',
    avatarURL: 'https://placehold.co/128x128.png',
    bio: 'Supernova of surprises. Every spin is a new adventure.',
    status: 'online',
    spinCost: 200,
  },
];

export const mockPrizes: Prize[] = [
  { id: '1', type: 'text', title: 'Flirty Message', description: 'A sweet and flirty text message.', probability: 0.4, tokensPayout: 10 },
  { id: '2', type: 'image', title: 'Exclusive Selfie', description: 'A never-before-seen selfie.', mediaRef: 'https://placehold.co/600x800.png', probability: 0.25 },
  { id: '3', type: 'audio', title: 'Voice Note', description: 'A personal voice message just for you.', mediaRef: 'audio/1.mp3', probability: 0.15 },
  { id: '4', type: 'video', title: 'Short Video Clip', description: 'A cute 10-second video.', mediaRef: 'video/1.mp4', probability: 0.1 },
  { id: '5', type: 'pack', title: 'Photo Pack', description: 'A pack of 3 exclusive photos.', mediaRef: 'pack/1', probability: 0.05 },
  { id: '6', type: 'text', title: 'Big Win!', description: 'You won a big token prize!', probability: 0.05, tokensPayout: 500 },
];

export const mockSpins: Spin[] = [
  { id: 'spin1', userId: 'fan1', userName: 'Alex', userAvatar: 'https://placehold.co/40x40.png', modelId: 'luna', prizeTitle: 'Exclusive Selfie', createdAt: new Date(Date.now() - 1000 * 10) },
  { id: 'spin2', userId: 'fan2', userName: 'Ben', userAvatar: 'https://placehold.co/40x40.png', modelId: 'luna', prizeTitle: 'Flirty Message', createdAt: new Date(Date.now() - 1000 * 30) },
  { id: 'spin3', userId: 'fan3', userName: 'Chris', userAvatar: 'https://placehold.co/40x40.png', modelId: 'luna', prizeTitle: 'Voice Note', createdAt: new Date(Date.now() - 1000 * 60 * 2) },
  { id: 'spin4', userId: 'fan4', userName: 'Dana', userAvatar: 'https://placehold.co/40x40.png', modelId: 'luna', prizeTitle: 'Flirty Message', createdAt: new Date(Date.now() - 1000 * 60 * 5) },
];

export const mockTokenPackages: TokenPackage[] = [
  { id: 'pkg1', tokens: 500, priceUSD: 5 },
  { id: 'pkg2', tokens: 1000, priceUSD: 10, bonusTokens: 100 },
  { id: 'pkg3', tokens: 2500, priceUSD: 25, bonusTokens: 300 },
  { id: 'pkg4', tokens: 5000, priceUSD: 50, bonusTokens: 750 },
];

export const mockRewards: Reward[] = [
  {
    id: 'reward1',
    model: { displayName: 'Luna', avatarURL: 'https://placehold.co/128x128.png' },
    prize: mockPrizes[1], // exclusive selfie
    deliveredAt: new Date(Date.now() - 1000 * 60 * 60),
    message: "Hey you! 😉 Thought you'd like this little surprise. Hope it makes you smile!",
  },
  {
    id: 'reward2',
    model: { displayName: 'Stella', avatarURL: 'https://placehold.co/128x128.png' },
    prize: mockPrizes[0], // flirty message
    deliveredAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
    message: "Just for you, sweetheart. Thinking of you... always.",
  },
  {
    id: 'reward3',
    model: { displayName: 'Luna', avatarURL: 'https://placehold.co/128x128.png' },
    prize: mockPrizes[2], // voice note
    deliveredAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    message: "Listen closely... I recorded something special for my lucky winner. 😘",
  },
];
