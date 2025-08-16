import type { Model, Prize, Spin, TokenPackage, Reward } from '@/lib/types';

export const mockModels: Model[] = [
  {
    id: 'luna',
    ownerUserId: 'user1',
    displayName: 'Luna',
    avatarURL: 'https://placehold.co/128x128.png',
    bio: 'Tu compañera de IA soñadora. ¡Gira para ganar mis secretos!',
    status: 'online',
    spinCost: 100,
  },
  {
    id: 'stella',
    ownerUserId: 'user2',
    displayName: 'Stella',
    avatarURL: 'https://placehold.co/128x128.png',
    bio: 'Energía cósmica, afecto virtual. Arriésgate conmigo.',
    status: 'online',
    spinCost: 150,
  },
  {
    id: 'aurora',
    ownerUserId: 'user3',
    displayName: 'Aurora',
    avatarURL: 'https://placehold.co/128x128.png',
    bio: 'Corazón digital, alma analógica. Gira mi rueda de maravillas.',
    status: 'offline',
    spinCost: 120,
  },
  {
    id: 'nova',
    ownerUserId: 'user4',
    displayName: 'Nova',
    avatarURL: 'https://placehold.co/128x128.png',
    bio: 'Supernova de sorpresas. Cada giro es una nueva aventura.',
    status: 'online',
    spinCost: 200,
  },
];

export const mockPrizes: Prize[] = [
  { id: '1', type: 'text', title: 'Mensaje Coqueto', description: 'Un mensaje de texto dulce y coqueto.', probability: 0.4, tokensPayout: 10 },
  { id: '2', type: 'image', title: 'Selfie Exclusiva', description: 'Una selfie nunca antes vista.', mediaRef: 'https://placehold.co/600x800.png', probability: 0.25 },
  { id: '3', type: 'audio', title: 'Nota de Voz', description: 'Un mensaje de voz personal solo para ti.', mediaRef: 'audio/1.mp3', probability: 0.15 },
  { id: '4', type: 'video', title: 'Clip de Video Corto', description: 'Un lindo video de 10 segundos.', mediaRef: 'video/1.mp4', probability: 0.1 },
  { id: '5', type: 'pack', title: 'Paquete de Fotos', description: 'Un paquete de 3 fotos exclusivas.', mediaRef: 'pack/1', probability: 0.05 },
  { id: '6', type: 'text', title: '¡Gran Premio!', description: '¡Ganaste un gran premio de tokens!', probability: 0.05, tokensPayout: 500 },
];

export const mockSpins: Spin[] = [
  { id: 'spin1', userId: 'fan1', userName: 'Alex', userAvatar: 'https://placehold.co/40x40.png', modelId: 'luna', prizeTitle: 'Selfie Exclusiva', createdAt: new Date(Date.now() - 1000 * 10) },
  { id: 'spin2', userId: 'fan2', userName: 'Ben', userAvatar: 'https://placehold.co/40x40.png', modelId: 'luna', prizeTitle: 'Mensaje Coqueto', createdAt: new Date(Date.now() - 1000 * 30) },
  { id: 'spin3', userId: 'fan3', userName: 'Chris', userAvatar: 'https://placehold.co/40x40.png', modelId: 'luna', prizeTitle: 'Nota de Voz', createdAt: new Date(Date.now() - 1000 * 60 * 2) },
  { id: 'spin4', userId: 'fan4', userName: 'Dana', userAvatar: 'https://placehold.co/40x40.png', modelId: 'luna', prizeTitle: 'Mensaje Coqueto', createdAt: new Date(Date.now() - 1000 * 60 * 5) },
];

export const mockTokenPackages: TokenPackage[] = [
  { id: 'pkg1', tokens: 500, priceUSD: 5 },
  { id: 'pkg2', tokens: 1000, priceUSD: 10, bonusTokens: 100 },
  { id: 'pkg3', tokens: 2500, priceUSD: 25, bonusTokens: 300 },
  { id: 'pkg4', tokens: 5000, priceUSD: 50, bonusTokens: 750 },
];

export let mockRewards: Reward[] = [
  {
    id: 'reward1',
    model: { displayName: 'Luna', avatarURL: 'https://placehold.co/128x128.png' },
    prize: mockPrizes[1], // selfie exclusiva
    deliveredAt: new Date(Date.now() - 1000 * 60 * 60),
    message: "¡Hola! 😉 Pensé que te gustaría esta pequeña sorpresa. ¡Espero que te haga sonreír!",
  },
  {
    id: 'reward2',
    model: { displayName: 'Stella', avatarURL: 'https://placehold.co/128x128.png' },
    prize: mockPrizes[0], // mensaje coqueto
    deliveredAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
    message: "Solo para ti, cariño. Pensando en ti... siempre.",
  },
  {
    id: 'reward3',
    model: { displayName: 'Luna', avatarURL: 'https://placehold.co/128x128.png' },
    prize: mockPrizes[2], // nota de voz
    deliveredAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    message: "Escucha con atención... Grabé algo especial para mi afortunado ganador. 😘",
  },
];
