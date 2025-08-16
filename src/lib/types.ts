export interface Model {
  id: string;
  ownerUserId: string;
  displayName: string;
  avatarURL: string;
  bio: string;
  status: 'online' | 'offline';
  spinCost: number;
}

export type PrizeType = 'text' | 'audio' | 'image' | 'video' | 'pack';

export interface Prize {
  id: string;
  type: PrizeType;
  title: string;
  description: string;
  mediaRef?: string;
  tokensPayout?: number;
  probability: number;
  stock?: number;
}

export interface Spin {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  modelId: string;
  prizeTitle: string;
  createdAt: Date;
}

export interface Reward {
  id: string;
  model: Pick<Model, 'displayName' | 'avatarURL'>;
  prize: Prize;
  deliveredAt: Date;
  message: string;
}

export interface TokenPackage {
  id:string;
  tokens: number;
  priceUSD: number;
  bonusTokens?: number;
}
