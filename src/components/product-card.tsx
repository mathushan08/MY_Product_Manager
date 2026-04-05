"use client";

import { Product } from "@/types";
import { Button } from "./ui/button";
import { Edit2, Trash2, CameraOff, Tag } from "lucide-react";
import { useProducts } from "@/context/ProductContext";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { useState } from "react";
import { ProductForm } from "./product-form";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { deleteProduct } = useProducts();
  const [isEditOpen, setIsEditOpen] = useState(false);

  const stockVal = product.stock || 0;

  const handleDelete = () => {
    deleteProduct(product.id);
    toast.success("Product deleted successfully");
  };

  return (
    <div className="group relative flex flex-col h-full bg-card border border-border rounded-[16px] overflow-hidden transition-all duration-200 ease hover:-translate-y-[2px] hover:border-primary hover:shadow-[0_4px_20px_rgba(59,130,246,0.12)]">
      
      {/* Image Container: 190px tall */}
      <div className="h-[190px] w-full bg-background relative flex-shrink-0 border-b border-border rounded-t-[12px]">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover rounded-t-[12px]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-background border-b border-dashed border-border rounded-t-[12px]">
            <div className="w-[48px] h-[48px] rounded-[50%] flex flex-col items-center justify-center font-heading font-bold text-xl bg-muted/50 text-primary">
               {product.name.charAt(0).toUpperCase()}
            </div>
          </div>
        )}
        
        {/* Absolute Top-Left Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.category && (
            <div className="bg-[rgba(255,255,255,0.9)] px-[10px] py-[3px] rounded-[20px] flex items-center shadow-sm">
               <span className="text-[11px] uppercase font-mono text-card-foreground">{product.category}</span>
            </div>
          )}
        </div>

        {/* Absolute Top-Right Badges */}
        <div className="absolute top-3 right-3">
          {stockVal > 10 ? (
            <div className="bg-[rgba(255,255,255,0.9)] px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
               <span className="text-[10px] uppercase font-mono tracking-wider text-card-foreground">In Stock</span>
            </div>
          ) : stockVal > 0 ? (
            <div className="bg-[rgba(255,255,255,0.9)] px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
               <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
               <span className="text-[10px] uppercase font-mono tracking-wider text-card-foreground">Low Stock</span>
            </div>
          ) : (
            <div className="bg-[rgba(255,255,255,0.9)] px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
               <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
               <span className="text-[10px] uppercase font-mono tracking-wider text-card-foreground">Out</span>
            </div>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-[15px] font-[500] leading-tight text-card-foreground line-clamp-2 mb-1">
          {product.name}
        </h3>
        
        <span className="font-mono font-[600] text-primary text-[17px] mb-2 whitespace-nowrap">
          LKR {product.price.toFixed(2)}
        </span>
        
        <p className="line-clamp-3 text-[13px] text-muted-foreground break-words flex-grow">
          {product.description || "No description provided."}
        </p>
        
        <div className="mt-4 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
          <span className="text-[11px] font-mono text-muted-foreground uppercase">
             Added {new Date(product.createdAt).toLocaleDateString()}
          </span>
          
          <div className="flex gap-1.5">
            <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
              <DialogTrigger
                render={
                  <Button variant="ghost" title="Edit Product" className="h-[32px] w-auto px-2.5 rounded-[6px] text-muted-foreground hover:text-primary hover:bg-muted/50 flex items-center gap-1.5">
                    <Edit2 className="h-[14px] w-[14px]" />
                    <span className="text-[12px] font-[500]">Edit</span>
                  </Button>
                }
              />
              <DialogContent className="sm:max-w-[460px] bg-card border-0 !rounded-[20px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] text-left">
                <DialogHeader>
                  <DialogTitle className="font-heading text-[1.1rem] font-[600] text-foreground text-left">Edit Product</DialogTitle>
                </DialogHeader>
                <div className="mt-2 text-left">
                  <ProductForm
                    productToEdit={product}
                    onSuccess={() => setIsEditOpen(false)}
                  />
                </div>
              </DialogContent>
            </Dialog>

            <Button
              variant="ghost"
              title="Delete Product"
              className="h-[32px] w-auto px-2.5 rounded-[6px] text-muted-foreground hover:text-[#EF4444] hover:bg-[#FEF2F2] flex items-center gap-1.5"
              onClick={handleDelete}
            >
              <Trash2 className="h-[14px] w-[14px]" />
              <span className="text-[12px] font-[500]">Delete</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
