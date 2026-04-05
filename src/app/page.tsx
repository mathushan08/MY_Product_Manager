"use client";

import { useState, useEffect, useMemo } from "react";
import { Header } from "@/components/header";
import { useProducts } from "@/context/ProductContext";
import { ProductCard } from "@/components/product-card";
import { ProductForm } from "@/components/product-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, FilterX, Box, Coins, BarChart3, Trophy, LayoutGrid, List as ListIcon, Edit2, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export default function Home() {
  const { products, isLoaded, deleteProduct } = useProducts();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Keyboard shortcut for Cmd/Ctrl + N
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        setIsAddOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Derived state for categories and filters
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category).filter(Boolean) as string[]);
    return Array.from(cats);
  }, [products]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  // Calculate Stats
  const totalProducts = products.length;
  const inventoryValue = products.reduce((acc, curr) => acc + (curr.price * (curr.stock || 0)), 0); // Price * Stock
  const averagePrice = totalProducts > 0 ? products.reduce((acc, curr) => acc + curr.price, 0) / totalProducts : 0;
  const highestPrice = totalProducts > 0 ? Math.max(...products.map(p => p.price)) : 0;

  if (!isLoaded) {
    return (
      <div className="flex flex-col flex-1 bg-background min-h-screen relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_900px_300px_at_50%_-50px,rgba(59,130,246,0.05)_0%,transparent_70%)] pointer-events-none z-0" />
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8 relative z-10">
           {/* Skeleton Stats Strip */}
           <div className="h-[80px] bg-card/50 w-full animate-pulse rounded-xl border border-border mb-8" />
           <div className="h-14 w-full bg-card/50 animate-pulse rounded-xl mb-8" />
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">
             {[1,2,3,4,5,6,7,8].map(k => (
               <div key={k} className="bg-card/50 w-full h-[360px] rounded-2xl border border-border animate-pulse" />
             ))}
           </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 bg-background min-h-screen relative overflow-x-hidden">
      {/* Subtle radial glow at top-center */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_900px_300px_at_50%_-50px,rgba(59,130,246,0.05)_0%,transparent_70%)] pointer-events-none z-0" />
      
      <Header />

      {/* Unified Stats Strip */}
      <div className="w-full relative z-40 mb-8 mt-2">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-card rounded-[12px] border border-border border-l-[3px] border-l-[#3B82F6] p-5 relative overflow-hidden">
               <Box className="w-[20px] h-[20px] text-primary absolute top-4 right-4 opacity-15 scale-[1.5] origin-top-right" />
               <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-muted-foreground mb-2">Total Products</div>
               <div className="text-[1.6rem] font-heading font-[700] text-foreground leading-tight">{totalProducts}</div>
            </div>
            <div className="bg-card rounded-[12px] border border-border border-l-[3px] border-l-[#10B981] p-5 relative overflow-hidden">
               <Coins className="w-[20px] h-[20px] text-[#10B981] absolute top-4 right-4 opacity-15 scale-[1.5] origin-top-right" />
               <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-muted-foreground mb-2">Total Inv. Value</div>
               <div className="text-[1.6rem] font-heading font-[700] text-foreground leading-tight">LKR {inventoryValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
            </div>
            <div className="bg-card rounded-[12px] border border-border border-l-[3px] border-l-[#F59E0B] p-5 relative overflow-hidden">
               <BarChart3 className="w-[20px] h-[20px] text-[#F59E0B] absolute top-4 right-4 opacity-15 scale-[1.5] origin-top-right" />
               <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-muted-foreground mb-2">Average Price</div>
               <div className="text-[1.6rem] font-heading font-[700] text-foreground leading-tight">LKR {averagePrice.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
            </div>
            <div className="bg-card rounded-[12px] border border-border border-l-[3px] border-l-[#7C3AED] p-5 relative overflow-hidden">
               <Trophy className="w-[20px] h-[20px] text-[#7C3AED] absolute top-4 right-4 opacity-15 scale-[1.5] origin-top-right" />
               <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-muted-foreground mb-2">Highest Price</div>
               <div className="text-[1.6rem] font-heading font-[700] text-foreground leading-tight">LKR {highestPrice.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div className="flex items-center gap-3">
            <h1 className="text-[2rem] font-heading font-[700] tracking-[-0.03em] text-foreground">
              Product Inventory
            </h1>
            {totalProducts > 0 && (
              <span className="flex items-center justify-center px-2 py-0.5 rounded-full bg-card text-muted-foreground border border-border font-mono text-[11px] uppercase tracking-wider">
                {totalProducts} items
              </span>
            )}
          </div>

          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger
              render={
                <Button className="flex items-center gap-2 h-[42px] px-[1.25rem] rounded-[10px] text-[14px] font-[500] text-white bg-primary hover:bg-primary/90 shadow-[0_4px_14px_rgba(59,130,246,0.35)] hover:shadow-[0_4px_14px_rgba(59,130,246,0.5)] transition-all">
                  <Plus className="mr-2 h-4 w-4" /> Add Product
                  <span className="ml-[10px] text-[rgba(255,255,255,0.6)] font-mono text-[11px]">⌘N</span>
                </Button>
              }
            />
            <DialogContent className="sm:max-w-[460px] bg-card border-0 !rounded-[20px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] text-left">
              <DialogHeader>
                <DialogTitle className="font-heading text-[1.1rem] font-[600] text-foreground text-left">Add New Product</DialogTitle>
                <DialogDescription className="font-sans text-[13px] text-muted-foreground text-left">
                  Complete the inventory details below.
                </DialogDescription>
              </DialogHeader>
              <div className="mt-2">
                <ProductForm onSuccess={() => setIsAddOpen(false)} />
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Unified Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 bg-card p-3 rounded-[16px] border border-border shadow-sm items-center justify-between">
           <div className="flex w-full items-center gap-3">
             <div className="relative flex-1 max-w-sm group">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-muted-foreground transition-colors group-focus-within:text-primary" />
               <Input
                 id="search-input"
                 placeholder="Search products..."
                 className="pl-[38px] h-[40px] rounded-[10px] bg-card border-[1px] border-border transition-all focus-visible:border-primary focus-visible:ring-0 focus-visible:shadow-[0_0_0_3px_rgba(59,130,246,0.15)] font-sans text-[14px] text-card-foreground placeholder:text-muted-foreground outline-none"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
               />
             </div>
             {categories.length > 0 && (
               <div className="hidden md:flex flex-wrap gap-2 items-center pl-2 border-l border-border">
                 <button 
                   onClick={() => setSelectedCategory(null)}
                   className={`px-3 py-1.5 rounded-[10px] text-[13px] font-[500] transition-colors border-[1px] ${selectedCategory === null ? 'bg-primary text-[#FFFFFF] border-primary' : 'bg-card text-muted-foreground border-border hover:bg-muted/50'}`}
                 >
                   All
                 </button>
                 {categories.map(cat => (
                   <button 
                     key={cat}
                     onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                     className={`px-3 py-1.5 rounded-[10px] text-[13px] font-[500] transition-colors border-[1px] ${selectedCategory === cat ? 'bg-primary text-[#FFFFFF] border-primary' : 'bg-card text-muted-foreground border-border hover:bg-muted/50'}`}
                   >
                     {cat}
                   </button>
                 ))}
               </div>
             )}
           </div>

           <div className="flex items-center gap-1.5 ml-auto border border-border rounded-[10px] p-1 bg-card shrink-0">
              <Button 
                variant="ghost" 
                size="icon" 
                className={`w-8 h-8 rounded-[6px] transition-colors ${viewMode === 'grid' ? 'bg-muted/50 text-primary' : 'text-muted-foreground hover:bg-background'}`}
                onClick={() => setViewMode('grid')}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className={`w-8 h-8 rounded-[6px] transition-colors ${viewMode === 'list' ? 'bg-muted/50 text-primary' : 'text-muted-foreground hover:bg-background'}`}
                onClick={() => setViewMode('list')}
                title="List View"
              >
                <ListIcon className="w-4 h-4" />
              </Button>
           </div>
        </div>

        {/* Content Body */}
        {filteredProducts.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr pb-12">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-[16px] border border-border bg-card overflow-hidden">
               <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border bg-background">
                      <th className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground px-4 py-3 font-semibold">Product</th>
                      <th className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground px-4 py-3 font-semibold">Category</th>
                      <th className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground px-4 py-3 font-semibold">Price</th>
                      <th className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground px-4 py-3 font-semibold">Stock</th>
                      <th className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground px-4 py-3 font-semibold hidden md:table-cell">Added</th>
                      <th className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground px-4 py-3 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map(product => {
                      const stockVal = product.stock || 0;
                      return (
                        <tr key={product.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                               {product.imageUrl ? (
                                  <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded-lg object-cover border border-border" />
                               ) : (
                                  <div className="w-10 h-10 rounded-lg flex items-center justify-center font-heading font-bold text-sm bg-muted/50 text-primary border border-border">
                                    {product.name.charAt(0).toUpperCase()}
                                  </div>
                               )}
                               <div className="font-[500] text-[15px] text-card-foreground max-w-[150px] truncate" title={product.name}>{product.name}</div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                             {product.category ? (
                               <span className="inline-flex items-center px-2 py-0.5 rounded-[4px] text-[11px] font-medium bg-background text-card-foreground border border-border">
                                 {product.category}
                               </span>
                             ) : (
                               <span className="text-muted-foreground text-sm">—</span>
                             )}
                          </td>
                          <td className="px-4 py-4">
                            <span className="font-mono text-primary font-[600] text-[16px]">LKR {product.price.toFixed(2)}</span>
                          </td>
                          <td className="px-4 py-4">
                              {stockVal > 10 ? (
                                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-[6px] text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                  {stockVal}
                                </span>
                              ) : stockVal > 0 ? (
                                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-[6px] text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                                  {stockVal}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-[6px] text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
                                  <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                                  Out
                                </span>
                              )}
                          </td>
                          <td className="px-4 py-4 hidden md:table-cell text-muted-foreground text-[13px]">
                             {new Date(product.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-4 text-right">
                             <div className="flex justify-end gap-1">
                               <Dialog>
                                 <DialogTrigger
                                   render={
                                     <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10">
                                        <Edit2 className="w-4 h-4" />
                                     </Button>
                                   }
                                 />
                                 <DialogContent className="sm:max-w-[460px] bg-card border-0 !rounded-[20px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] text-left">
                                   <DialogHeader>
                                     <DialogTitle className="font-heading text-[1.1rem] font-[600] text-foreground text-left">Edit Product</DialogTitle>
                                   </DialogHeader>
                                   <div className="mt-2 text-left">
                                     <ProductForm productToEdit={product} />
                                   </div>
                                 </DialogContent>
                               </Dialog>
 
                               <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8 text-muted-foreground hover:text-[#EF4444] hover:bg-[#FEF2F2]"
                                  onClick={() => {
                                    deleteProduct(product.id);
                                    toast.success("Product deleted successfully");
                                  }}
                               >
                                  <Trash2 className="w-4 h-4" />
                               </Button>
                             </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
               </table>
            </div>
          )
        ) : (
          <div className="text-center py-28 px-4 border-[2px] border-dashed border-border rounded-[16px] bg-card flex flex-col items-center max-w-2xl mx-auto">
            <div className="mb-5 text-muted-foreground/50">
              <Box className="w-[64px] h-[64px] stroke-[1]" />
            </div>
            <h3 className="text-[18px] font-heading font-[600] mb-2 tracking-tight text-card-foreground">No products yet</h3>
            <p className="text-muted-foreground max-w-sm mx-auto mb-8 text-[13px] leading-relaxed">
              {searchQuery || selectedCategory
                ? "We couldn't track down any products matching your current filters."
                : "Your inventory is sparkling clean. Add an item to populate the dashboard."}
            </p>
            {!(searchQuery || selectedCategory) && (
              <Button
                id="add-first-product-btn"
                onClick={() => setIsAddOpen(true)}
                variant="outline"
                className="h-10 px-5 rounded-[10px] border border-primary bg-transparent text-primary hover:bg-muted/50 transition-all font-[500] text-[14px]"
              >
                Add your first product
              </Button>
            )}
            {(searchQuery || selectedCategory) && (
              <Button
                variant="ghost"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory(null);
                }}
                className="text-muted-foreground hover:text-card-foreground text-[13px]"
              >
                Clear all filters
              </Button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
