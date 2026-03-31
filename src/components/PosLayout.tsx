import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { GlowCard } from "@/src/components/GlowCard";
import { Plus, Search, Trash2, ShoppingCart, Users, Truck, Package, BarChart, Menu, ClipboardList, Wallet, ArrowRightLeft, Coffee, ShoppingBag, Box, Zap, Star, Tag, Gift, Smartphone, Headphones } from "lucide-react";

const sidebarItems = [
  { name: "Hızlı Satış", icon: ShoppingCart },
  { name: "Müşteri siparişleri", icon: ClipboardList },
  { name: "Kasalar", icon: Wallet },
  { name: "Alış - Satışlar", icon: ArrowRightLeft },
  { name: "Müşteriler", icon: Users },
  { name: "Tedarikçi ve Alışlar", icon: Truck },
  { name: "Stoklar", icon: Package },
  { name: "Raporlar", icon: BarChart },
];

const products = [
  { id: 1, name: "Ürün A", price: 50 },
  { id: 2, name: "Ürün B", price: 75 },
  { id: 3, name: "Ürün C", price: 100 },
];

export default function PosLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [cart, setCart] = useState<{ id: number; name: string; price: number; quantity: number }[]>([]);

  const addToCart = (product: typeof products[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <div className={`bg-white border-r p-4 flex flex-col gap-2 transition-all duration-300 ${isSidebarOpen ? "w-64" : "w-16"}`}>
        <div className="flex items-center justify-between mb-6">
          {isSidebarOpen && <h2 className="text-xl font-bold px-2">Tan Oto Pos</h2>}
          <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>
        {sidebarItems.map((item) => (
          <Button key={item.name} variant="ghost" className={`justify-start gap-3 ${!isSidebarOpen && "justify-center"}`}>
            <item.icon className="h-5 w-5" />
            {isSidebarOpen && <span>{item.name}</span>}
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 flex gap-4 overflow-hidden">
        {/* Center Column: Search & Quick Buttons */}
        <div className="flex-1 flex flex-col gap-4 overflow-hidden">
          <div className="flex-1 flex flex-col p-4 gap-4">
            <div className="flex gap-2">
              <Input placeholder="Ürün ara..." className="flex-1" />
              <Button><Search className="h-4 w-4" /></Button>
            </div>
            {/* Customer & Register */}
            <div className="flex gap-2">
              <Select>
                <SelectTrigger className="flex-1 gap-2 border-primary text-primary font-medium">
                  <Wallet className="h-4 w-4" />
                  <SelectValue placeholder="Kasa Seç" />
                </SelectTrigger>
                <SelectContent><SelectItem value="1">Kasa 1</SelectItem></SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="flex-1 gap-2 border-primary text-primary font-medium">
                  <Users className="h-4 w-4" />
                  <SelectValue placeholder="Müşteri Seç" />
                </SelectTrigger>
                <SelectContent><SelectItem value="1">Müşteri 1</SelectItem></SelectContent>
              </Select>
              <Button variant="outline" size="icon" className="border-primary text-primary"><Plus className="h-4 w-4" /></Button>
            </div>
            <div className="grid grid-cols-3 gap-4 flex-1">
              {[
                { name: "Ürün 1", color: "bg-red-500/20", icon: Coffee, iconColor: "text-red-600", glowColor: "red" as const },
                { name: "Ürün 2", color: "bg-blue-500/20", icon: ShoppingBag, iconColor: "text-blue-600", glowColor: "blue" as const },
                { name: "Ürün 3", color: "bg-green-500/20", icon: Box, iconColor: "text-green-600", glowColor: "green" as const },
                { name: "Ürün 4", color: "bg-yellow-500/20", icon: Zap, iconColor: "text-yellow-600", glowColor: "orange" as const },
                { name: "Ürün 5", color: "bg-purple-500/20", icon: Star, iconColor: "text-purple-600", glowColor: "purple" as const },
                { name: "Ürün 6", color: "bg-orange-500/20", icon: Tag, iconColor: "text-orange-600", glowColor: "orange" as const },
                { name: "Ürün 7", color: "bg-pink-500/20", icon: Gift, iconColor: "text-pink-600", glowColor: "purple" as const },
                { name: "Ürün 8", color: "bg-teal-500/20", icon: Smartphone, iconColor: "text-teal-600", glowColor: "green" as const },
                { name: "Ürün 9", color: "bg-indigo-500/20", icon: Headphones, iconColor: "text-indigo-600", glowColor: "blue" as const },
              ].map((item) => (
                <GlowCard
                  key={item.name}
                  glowColor={item.glowColor}
                  customSize={true}
                  className={`h-full flex flex-col items-center justify-center gap-2 bg-white/60 border border-white/40 shadow-md hover:shadow-lg transition-all text-gray-900 font-medium cursor-pointer rounded-xl`}
                >
                  <item.icon className={`h-8 w-8 ${item.iconColor}`} />
                  {item.name}
                </GlowCard>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Cart & Summary */}
        <div className="w-96 flex flex-col gap-4">
          {/* Cart & Summary */}
          <Card className="flex-1 flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Sepet
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden flex flex-col gap-4">
              <ScrollArea className="flex-1 border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[60%]"><div className="flex items-center gap-2"><Package className="h-4 w-4" /> Ürün</div></TableHead>
                      <TableHead className="w-[15%]"><div className="flex items-center gap-2"><ShoppingCart className="h-4 w-4" /> Adet</div></TableHead>
                      <TableHead className="w-[25%]"><div className="flex items-center gap-2"><Wallet className="h-4 w-4" /> Fiyat</div></TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cart.map(item => (
                      <TableRow key={item.id}>
                        <TableCell>{item.name}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell>{item.price * item.quantity} TL</TableCell>
                        <TableCell><Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-red-500" /></Button></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Toplam:</span>
                <span>{cart.reduce((sum, item) => sum + item.price * item.quantity, 0)} TL</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button>Ödeme</Button>
                <Button variant="secondary">Beklet</Button>
                <Button variant="destructive">İptal</Button>
                <Button variant="outline">Yazdır</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
