import { handleChat } from '../server/chat.js';

export function POST(req: Request) {
  return handleChat(req);
}
