import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, User, Send, X } from "lucide-react";

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIChat({ isOpen, onClose }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: 'assistant', content: 'Hello! I\'m your AI assistant. How can I help you with bug bounties, crypto tracking, or trading today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => {
      const userMessage: Message = {
        id: prev.length + 1,
        role: 'user',
        content: input
      };
      return [...prev, userMessage];
    });
    setInput('');
    
    setTimeout(() => {
      setMessages(prev => {
        const aiResponse: Message = {
          id: prev.length + 1,
          role: 'assistant',
          content: 'I\'m analyzing your request. This is a demo response - real AI integration coming soon!'
        };
        return [...prev, aiResponse];
      });
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96">
      <Card className="overflow-hidden shadow-2xl">
        <div className="bg-primary p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary-foreground" />
            <h3 className="font-semibold text-primary-foreground">AI Assistant</h3>
          </div>
          <Button 
            size="icon" 
            variant="ghost" 
            onClick={onClose}
            className="text-primary-foreground hover:bg-primary-foreground/10"
            data-testid="button-close-chat"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        <ScrollArea className="h-96 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="p-2 bg-ai-purple/10 text-ai-purple rounded-full h-fit">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-lg max-w-[80%] ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
                {message.role === 'user' && (
                  <div className="p-2 bg-secondary rounded-full h-fit">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              data-testid="input-chat-message"
            />
            <Button size="icon" onClick={handleSend} data-testid="button-send-message">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
