import { Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import api from '../../api/axios.js';
import { getPrimaryImage } from '../../utils/formatters.js';

const ShopMateWidget = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi, I am ShopMate AI. I can recommend products, compare options, help with coupons, and explain orders or returns.'
    }
  ]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendMessage = async (event) => {
    event.preventDefault();
    const clean = message.trim();
    if (!clean) return;

    const sessionId = localStorage.getItem('velora_shopmate_session') || crypto.randomUUID();
    localStorage.setItem('velora_shopmate_session', sessionId);

    setMessages((current) => [...current, { role: 'user', content: clean }]);
    setMessage('');
    setLoading(true);

    try {
      const { data } = await api.post('/ai/chat', { message: clean, sessionId });
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content: data.reply,
          products: data.products,
          source: data.source
        }
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content:
            'I can still help in demo mode: try asking for sneakers, headphones, coupons, returns, or order tracking.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-4 flex h-[560px] max-h-[calc(100vh-110px)] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-glow dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-white dark:bg-white dark:text-ink">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-mint text-ink">
                <Bot size={20} />
              </span>
              <div>
                <p className="font-display font-bold">ShopMate AI</p>
                <p className="text-xs opacity-75">Recommendations and support</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4 dark:bg-ink">
            {messages.map((item, index) => (
              <div key={`${item.role}-${index}`} className={item.role === 'user' ? 'ml-auto max-w-[82%]' : 'mr-auto max-w-[90%]'}>
                <div
                  className={`rounded-lg px-4 py-3 text-sm leading-6 ${
                    item.role === 'user'
                      ? 'bg-violet text-white'
                      : 'bg-white text-slate-700 shadow-soft dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {item.content}
                </div>
                {item.products?.length > 0 && (
                  <div className="mt-2 grid gap-2">
                    {item.products.slice(0, 3).map((product) => (
                      <a
                        key={product._id}
                        href={`/products/${product.slug || product._id}`}
                        className="flex items-center gap-2 rounded-lg bg-white p-2 text-xs font-semibold text-ink shadow-soft dark:bg-slate-900 dark:text-white"
                      >
                        <img src={getPrimaryImage(product)} alt={product.name} className="h-10 w-10 rounded-md object-cover" />
                        {product.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="mr-auto flex max-w-[80%] items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm text-slate-500 shadow-soft dark:bg-slate-900 dark:text-slate-300">
                <Sparkles size={16} className="animate-pulse text-violet" /> Thinking...
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <form onSubmit={sendMessage} className="flex gap-2 border-t border-slate-200 p-3 dark:border-slate-800">
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask for recommendations..."
              className="h-11 min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm outline-none focus:border-violet dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <button
              type="submit"
              className="grid h-11 w-11 place-items-center rounded-lg bg-ink text-white transition hover:bg-violet dark:bg-white dark:text-ink"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="ml-auto grid h-14 w-14 place-items-center rounded-lg bg-ink text-white shadow-glow transition hover:bg-violet dark:bg-white dark:text-ink"
        aria-label="Open ShopMate AI"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};

export default ShopMateWidget;
