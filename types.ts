export interface ChatMessage {
  id: string;
  text: string;
  element: HTMLElement;
  timestamp: number;
}

export interface NavigationState {
  isOpen: boolean;
  messages: ChatMessage[];
}

export enum SelectorType {
  USER_MESSAGE = 'user-message',
  MODEL_MESSAGE = 'model-message',
  SCROLL_CONTAINER = 'scroll-container'
}
