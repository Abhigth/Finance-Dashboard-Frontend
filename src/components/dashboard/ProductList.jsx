import { Card } from '../ui/Card';
import { products } from '../../data/products';
import { formatCurrency } from '../../utils/formatCurrency';

export const ProductList = () => {
  return (
    <Card title="Popular Products">
      <div className="flex flex-col gap-4 mt-2">
        {products.slice(0, 3).map((product) => (
          <div key={product.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-[var(--bg-card-hover)] transition-colors group cursor-pointer border border-transparent hover:border-[var(--border)]">
            <div className="flex items-center gap-3">
              {/* Product Thumbnail Placeholder */}
              <div 
                className="w-11 h-11 rounded-lg flex items-center justify-center font-bold text-white shadow-inner shrink-0" 
                style={{ backgroundColor: product.imageColor }}
              >
                {product.name.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="font-geist font-medium text-sm text-[var(--text-primary)] group-hover:text-white transition-colors">{product.name}</span>
                <span className="font-geist text-xs text-[var(--text-secondary)]">{product.subtitle}</span>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                {product.price > 0 ? formatCurrency(product.price) : 'Free'}
              </span>
              <span className={`text-[0.65rem] uppercase tracking-wider font-mono font-bold px-2 py-0.5 rounded-sm ${
                product.status === 'Active' 
                  ? 'bg-[var(--badge-green-bg)] text-[var(--badge-green-text)]' 
                  : 'bg-[var(--badge-red-bg)] text-[var(--badge-red-text)]'
              }`}>
                {product.status}
              </span>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-geist font-medium transition-colors border-t border-[var(--border)]">
        View all products
      </button>
    </Card>
  );
};
