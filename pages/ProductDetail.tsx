import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Section, Button, Input, SectionHeader } from '../components/UI';
import { PRODUCTS } from '../data';
import { Download, Ruler, Info } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const [area, setArea] = useState('');
  const [tilesNeeded, setTilesNeeded] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <Layout>
        <section className="snap-section-cta">
          <p className="text-xl text-secondary">Product not found.</p>
        </section>
      </Layout>
    );
  }

  const handleCalculate = () => {
    const sqFt = parseFloat(area);
    if (!isNaN(sqFt)) {
      const coveragePerTile = 4; // sq ft example
      setTilesNeeded(Math.ceil(sqFt / coveragePerTile * 1.1)); // +10% wastage
    }
  };

  return (
    <Layout>
      {/* Product Detail Section - Full Viewport */}
      <section className="snap-section-content bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

            {/* Gallery Side */}
            <div className="space-y-4">
              <div className="aspect-square bg-white border border-gray-100 overflow-hidden rounded-2xl shadow-sm">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-white cursor-pointer border-2 border-transparent hover:border-primary transition-all rounded-xl overflow-hidden shadow-sm">
                    <img src={`https://picsum.photos/seed/${product.id}${i}/200/200`} className="w-full h-full object-cover" alt="Angle" />
                  </div>
                ))}
              </div>
            </div>

            {/* Details Side */}
            <div className="flex flex-col">
              <div className="mb-3">
                <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-[10px] font-bold uppercase tracking-widest text-secondary">{product.category.replace('-', ' ')}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-light mb-4 tracking-tight text-primary leading-tight">{product.name}</h1>
              <p className="text-secondary leading-relaxed mb-6 text-sm md:text-base font-light">
                {product.description}
              </p>

              <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-6 border-y border-gray-100 py-5">
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-secondary mb-1">Material</span>
                  <span className="font-medium text-sm text-primary">{product.specs.material}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-secondary mb-1">Finish</span>
                  <span className="font-medium text-sm text-primary">{product.specs.finish}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-secondary mb-1">Size</span>
                  <span className="font-medium text-sm text-primary">{product.specs.size}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-widest text-secondary mb-1">Thickness</span>
                  <span className="font-medium text-sm text-primary">{product.specs.thickness}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <Button onClick={() => window.open(`https://wa.me/15551234567?text=Enquiry for ${product.name}`, '_blank')} className="py-3 text-xs">Enquire Now</Button>
                <Button variant="secondary" className="py-3 text-xs">Bulk Order</Button>
              </div>

              {/* Calculator */}
              <div className="bg-white border border-gray-200 p-5 rounded-xl mb-4 shadow-sm">
                <div className="flex items-center mb-4 text-primary">
                  <Ruler size={16} className="mr-2" />
                  <h3 className="font-bold text-xs uppercase tracking-widest">Tile Calculator</h3>
                </div>
                <div className="flex gap-3 items-end">
                  <div className="flex-grow">
                    <label className="block text-[10px] text-secondary mb-2 pl-1 uppercase tracking-wide">Total Area (sq. ft)</label>
                    <Input
                      type="number"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g., 120"
                      className="bg-white border border-gray-200"
                    />
                  </div>
                  <Button variant="primary" onClick={handleCalculate} className="py-3 px-6 text-xs">Calculate</Button>
                </div>
                {tilesNeeded > 0 && (
                  <div className="mt-4 text-sm text-green-800 bg-green-50/50 p-4 rounded-lg border border-green-200/50">
                    Estimated requirement: <span className="font-bold">{tilesNeeded} tiles</span> (includes 10% wastage).
                  </div>
                )}
              </div>

              {/* Downloads */}
              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center text-xs font-bold tracking-wide hover:text-secondary transition-colors border border-gray-200 py-3 px-4 rounded-xl hover:bg-gray-50 text-primary bg-white">
                  <Download size={14} className="mr-2 text-secondary" />
                  Spec Sheet
                </button>
                <button className="flex-1 flex items-center justify-center text-xs font-bold tracking-wide hover:text-secondary transition-colors border border-gray-200 py-3 px-4 rounded-xl hover:bg-gray-50 text-primary bg-white">
                  <Info size={14} className="mr-2 text-secondary" />
                  Install Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications + Related Products - Full Viewport */}
      <Section variant="content" className="border-t border-gray-100">
        {/* Applications */}
        <div className="mb-10">
          <h3 className="text-lg font-light mb-4 text-primary">Ideal Applications</h3>
          <div className="flex flex-wrap gap-3">
            {product.applications.map(app => (
              <span key={app} className="px-5 py-2 bg-white rounded-full text-xs font-medium text-primary border border-gray-200 shadow-sm">
                {app}
              </span>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <SectionHeader title="You Might Also Like" compact />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map(p => (
            <Link key={p.id} to={`/products/${p.id}`} className="group block">
              <div className="aspect-square bg-white border border-gray-100 overflow-hidden mb-3 rounded-xl shadow-sm">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              </div>
              <h4 className="font-medium text-sm text-primary mb-0.5">{p.name}</h4>
              <p className="text-xs text-secondary">{p.category}</p>
            </Link>
          ))}
        </div>
      </Section>
    </Layout>
  );
};

export default ProductDetail;