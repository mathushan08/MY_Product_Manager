/* eslint-disable @next/next/no-img-element */
"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Product } from "@/types";
import { useProducts } from "@/context/ProductContext";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Image as ImageIcon } from "lucide-react";

// Updated schema to include stock and validate max description length
const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  price: z.preprocess(
    (val) => (val === "" || val === undefined ? undefined : Number(val)),
    z.number({ error: "Price is required" }).positive("Price must be greater than 0")
  ),
  stock: z.preprocess(
    (val) => (val === "" || val === undefined ? undefined : Number(val)),
    z.number({ error: "Stock is required" }).min(0, "Stock cannot be negative")
  ),
  category: z.string().optional(),
  description: z.string().max(200, "Description cannot exceed 200 characters").optional(),
  imageUrl: z
    .string()
    .refine(
      (val) => val === "" || /^(https?:\/\/|\/)/.test(val),
      "Must be a valid URL or local path (e.g. /images/...)"
    )
    .optional()
    .or(z.literal("")),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface ProductFormProps {
  productToEdit?: Product;
  onSuccess?: () => void;
}

export function ProductForm({ productToEdit, onSuccess }: ProductFormProps) {
  const { addProduct, updateProduct } = useProducts();

  const form = useForm<ProductFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(productSchema) as any,
    defaultValues: {
      name: productToEdit?.name ?? "",
      price: productToEdit?.price ?? (undefined as unknown as number),
      stock: productToEdit?.stock ?? (undefined as unknown as number),
      category: productToEdit?.category ?? "",
      description: productToEdit?.description ?? "",
      imageUrl: productToEdit?.imageUrl ?? "",
    },
  });

  const watchImageUrl = useWatch({
    control: form.control,
    name: "imageUrl",
  });

  const watchDescription = useWatch({
    control: form.control,
    name: "description",
    defaultValue: "",
  });

  const onSubmit = (data: ProductFormValues) => {
    const payload = {
      name: data.name,
      price: data.price as number,
      stock: data.stock as number,
      category: data.category || undefined,
      description: data.description,
      imageUrl: data.imageUrl || undefined,
    };

    if (productToEdit) {
      updateProduct(productToEdit.id, payload);
      toast.success("Product updated successfully!");
    } else {
      addProduct(payload);
      toast.success("Product created successfully!");
      form.reset();
    }

    onSuccess?.();
  };

  const labelClasses = "block text-[13px] font-[500] text-card-foreground mb-2";
  const inputClasses = "flex w-full bg-card border-[1px] border-border rounded-[10px] px-[12px] py-[12px] h-auto text-[14px] text-card-foreground placeholder:text-muted-foreground transition-all focus-visible:border-primary focus-visible:ring-0 focus-visible:shadow-[0_0_0_3px_rgba(59,130,246,0.15)] outline-none";

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="prod-name" className={labelClasses}>Product Name *</Label>
        <Input
          id="prod-name"
          {...form.register("name")}
          placeholder="e.g. Wireless Headphones"
          className={inputClasses}
        />
        {form.formState.errors.name && (
          <p className="text-[12px] text-[#EF4444] mt-1">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="prod-price" className={labelClasses}>Price (LKR) *</Label>
          <Input
            id="prod-price"
            type="number"
            step="0.01"
            min="0.01"
            {...form.register("price")}
            placeholder="99.99"
            className={`font-mono ${inputClasses}`}
          />
          {form.formState.errors.price && (
            <p className="text-[12px] text-[#EF4444] mt-1">
              {form.formState.errors.price.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="prod-stock" className={labelClasses}>Stock *</Label>
          <Input
            id="prod-stock"
            type="number"
            min="0"
            {...form.register("stock")}
            placeholder="0"
            className={`font-mono ${inputClasses}`}
          />
          {form.formState.errors.stock && (
            <p className="text-[12px] text-[#EF4444] mt-1">
              {form.formState.errors.stock.message}
            </p>
          )}
        </div>
        
        <div className="space-y-1.5">
          <Label htmlFor="prod-category" className={labelClasses}>Category</Label>
          <Input
            id="prod-category"
            {...form.register("category")}
            placeholder="e.g. AI"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between items-center mb-2">
          <Label htmlFor="prod-description" className={`${labelClasses} mb-0`}>Description</Label>
          <span className={`text-[10px] font-mono ${watchDescription && watchDescription.length > 200 ? 'text-[#EF4444] font-bold' : 'text-muted-foreground'}`}>
            {watchDescription?.length || 0} / 200
          </span>
        </div>
        <Textarea
          id="prod-description"
          {...form.register("description")}
          placeholder="Describe the product..."
          rows={3}
          className={`${inputClasses} resize-none`}
        />
        {form.formState.errors.description && (
          <p className="text-[12px] text-[#EF4444] mt-1">
            {form.formState.errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="prod-image" className={labelClasses}>Image URL</Label>
        <div className="flex gap-3">
           <div className="flex-1">
             <Input
               id="prod-image"
               {...form.register("imageUrl")}
               placeholder="https://example.com/image.jpg"
               className={inputClasses}
             />
             {form.formState.errors.imageUrl && (
               <p className="text-xs text-destructive mt-1 font-medium">
                 {form.formState.errors.imageUrl.message}
               </p>
             )}
           </div>
           
             <div className="w-12 h-auto rounded-[10px] border border-border bg-card overflow-hidden flex-shrink-0 flex items-center justify-center aspect-square">
             {watchImageUrl && (watchImageUrl.startsWith("http") || watchImageUrl.startsWith("/")) ? (
                <img src={watchImageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
             ) : (
                <ImageIcon className="w-4 h-4 text-muted-foreground" />
             )}
           </div>
        </div>
      </div>

      <Button type="submit" className="w-full h-auto py-[0.55rem] px-[1.25rem] rounded-[10px] text-[15px] bg-primary text-white hover:bg-primary/90 shadow-[0_4px_14px_rgba(59,130,246,0.35)] hover:shadow-[0_4px_14px_rgba(59,130,246,0.5)] transition-all font-medium mt-6">
        {productToEdit ? "Update Product" : "Save Product"}
      </Button>
    </form>
  );
}
