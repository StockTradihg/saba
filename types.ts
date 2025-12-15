export interface User {
  id: string;
  email: string;
  businessName: string;
  n8nWebhookUrl?: string;
}

export type ChannelType = 'facebook' | 'instagram';

export interface ChannelConnection {
  id: string;
  channelType: ChannelType;
  pageId: string;
  pageName: string;
  isActive: boolean;
  connectedAt: string; // ISO Date string
}

export interface MessageLog {
  id: string;
  channelType: ChannelType;
  direction: 'inbound' | 'outbound';
  senderId: string; // Name or ID
  messageText: string;
  createdAt: string; // ISO Date string
  status: 'sent' | 'received' | 'pending' | 'failed';
}

export interface DashboardStats {
  messagesToday: number;
  autoRepliesSent: number;
  responseRate: number; // Percentage
  savedTimeMinutes: number;
}

export interface ChartDataPoint {
  date: string;
  messages: number;
  replies: number;
}