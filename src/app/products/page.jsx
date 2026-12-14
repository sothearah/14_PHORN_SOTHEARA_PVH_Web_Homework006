"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import njzImage from "@/app/Image/njz01.webp";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUpRight, BanIcon, Icon, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import productsData from "@/data/products.json";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // The class API (homework-api.noevchanmakara.site) no longer exists,
    // so the page uses sample data in the same format.
    setProducts(productsData.payload);
    setLoading(false);
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="p-6">
      {/* header and searchbar */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">List of All Products</h1>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="search"
            placeholder="Search products..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* body */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-3 text-center text-muted-foreground py-10">
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <BanIcon />
                </EmptyMedia>
                <EmptyTitle className="text-3xl font-bold text-black">
                  Oops! Page not found.
                </EmptyTitle>
                <EmptyDescription>
                  The page you are looking for might have been removed, had its
                  name changed, or is temporarily unavailable. Don't worry, our
                  products are still here!
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <div className="flex gap-4">
                  <Button className="bg-blue-500 text-white border-black font-bold">Back to home Page</Button>
                  <Button className="bg-white text-black border-black font-bold">Broswer products</Button>
                </div>
                <p>Need help?<span className="text-blue-700">Contact Support</span></p>
              </EmptyContent>
            </Empty>
          </div>
        ) : (
          filtered.map((product) => (
            <Card key={product.productId}>
              <div className="relative w-full h-48 bg-gray-100">
                <Image
                  src={njzImage}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-t-lg"
                />
              </div>

              <CardHeader>
                <p className="text-blue-500 text-[14px] font-bold">
                  FLAGSHIP SERIES
                </p>
                <div className="flex justify-between">
                  <CardTitle className="font-extrabold text-xl">
                    {product.name}
                  </CardTitle>
                  <p className="text-lg font-bold text-primary">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
                <CardDescription className="line-clamp-2">
                  {product.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="w-full px-4 py-2">
                  <button className="flex items-center justify-center gap-2 w-full bg-primary font-semibold text-white px-4 py-2 rounded-2xl transition-all hover:opacity-90">
                    <span>View Product</span>
                    <ArrowUpRight size={20} />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
