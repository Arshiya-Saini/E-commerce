import { Facebook, Instagram, Mail, ShieldCheck, Truck, Twitter } from 'lucide-react';
import Logo from '../common/Logo.jsx';

const Footer = () => (
  <footer className="mt-20 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-ink">
    <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div>
        <Logo />
        <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-300">
          Velora blends premium marketplace design with AI-guided shopping, secure checkout, and admin-grade operations.
        </p>
        <div className="mt-6 flex gap-3 text-slate-500 dark:text-slate-300">
          <Instagram size={20} />
          <Twitter size={20} />
          <Facebook size={20} />
        </div>
      </div>
      <div>
        <h4 className="font-display font-bold text-ink dark:text-white">Shop</h4>
        <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <li>Fashion</li>
          <li>Electronics</li>
          <li>Home Luxe</li>
          <li>Beauty</li>
        </ul>
      </div>
      <div>
        <h4 className="font-display font-bold text-ink dark:text-white">Support</h4>
        <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <li>Order Tracking</li>
          <li>Returns</li>
          <li>Coupons</li>
          <li>Payment Help</li>
        </ul>
      </div>
      <div>
        <h4 className="font-display font-bold text-ink dark:text-white">Trust</h4>
        <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <p className="flex items-center gap-2"><ShieldCheck size={18} /> Secure JWT checkout</p>
          <p className="flex items-center gap-2"><Truck size={18} /> Free shipping over Rs. 5,000</p>
          <p className="flex items-center gap-2"><Mail size={18} /> hello@velora.example</p>
        </div>
      </div>
    </div>
    <div className="border-t border-slate-100 py-5 text-center text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
      Velora. Curated intelligence for every cart.
    </div>
  </footer>
);

export default Footer;
