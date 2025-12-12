export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string; // Emoji or URL
  color: string; // Tailwind color class prefix (e.g., 'emerald', 'blue')
  systemInstruction: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface ChatSession {
  agentId: string;
  messages: Message[];
}