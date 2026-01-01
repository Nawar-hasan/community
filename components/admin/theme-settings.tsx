"use client"

import { Palette, Sun, Moon, Droplets, Sparkles, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function ThemeSettings() {
  const colorPresets = [
    { name: "البنفسجي (الافتراضي)", primary: "#8b5cf6", secondary: "#d946ef" },
    { name: "الأزرق", primary: "#3b82f6", secondary: "#06b6d4" },
    { name: "الأخضر", primary: "#10b981", secondary: "#14b8a6" },
    { name: "البرتقالي", primary: "#f97316", secondary: "#f59e0b" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
            إعدادات الثيم
          </h1>
          <p className="text-muted-foreground">تخصيص المظهر والألوان للمنصة</p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-primary to-accent">
          <Save className="h-4 w-4" />
          حفظ التغييرات
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-2 mb-6">
            <Palette className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">الألوان الأساسية</h2>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">اللون الأساسي</Label>
              <div className="flex gap-3">
                <Input type="color" defaultValue="#8b5cf6" className="w-20 h-12 cursor-pointer" />
                <Input type="text" defaultValue="#8b5cf6" className="flex-1" />
              </div>
            </div>

            <div>
              <Label className="mb-2 block">اللون الثانوي</Label>
              <div className="flex gap-3">
                <Input type="color" defaultValue="#d946ef" className="w-20 h-12 cursor-pointer" />
                <Input type="text" defaultValue="#d946ef" className="flex-1" />
              </div>
            </div>

            <div>
              <Label className="mb-2 block">لون الخلفية</Label>
              <div className="flex gap-3">
                <Input type="color" defaultValue="#0a0a0a" className="w-20 h-12 cursor-pointer" />
                <Input type="text" defaultValue="#0a0a0a" className="flex-1" />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Label className="mb-3 block">القوالب الجاهزة</Label>
            <div className="grid grid-cols-2 gap-3">
              {colorPresets.map((preset, index) => (
                <button
                  key={index}
                  className="p-3 rounded-lg border border-primary/20 hover:border-primary/50 transition-all text-right"
                >
                  <div className="flex gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full" style={{ backgroundColor: preset.primary }}></div>
                    <div className="w-8 h-8 rounded-full" style={{ backgroundColor: preset.secondary }}></div>
                  </div>
                  <p className="text-sm font-medium">{preset.name}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-2 mb-6">
            <Sun className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold">وضع العرض</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
              <div className="flex items-center gap-3">
                <Sun className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">الوضع النهاري</p>
                  <p className="text-sm text-muted-foreground">خلفية فاتحة ونصوص داكنة</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
              <div className="flex items-center gap-3">
                <Moon className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">الوضع الليلي</p>
                  <p className="text-sm text-muted-foreground">خلفية داكنة ونصوص فاتحة</p>
                </div>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
              <div className="flex items-center gap-3">
                <Droplets className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">تأثير البلازما</p>
                  <p className="text-sm text-muted-foreground">خلفية متحركة بتأثير البلازما</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">التأثيرات المتقدمة</p>
                  <p className="text-sm text-muted-foreground">أنيميشنات وظلال وتأثيرات hover</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
        <div className="flex items-center gap-2 mb-6">
          <Palette className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold">معاينة الثيم</h2>
        </div>

        <div className="p-8 bg-primary/5 rounded-xl">
          <div className="max-w-md mx-auto space-y-4">
            <div className="p-4 bg-card rounded-lg border border-primary/20 floating-card">
              <h3 className="font-bold mb-2">عنوان تجريبي</h3>
              <p className="text-sm text-muted-foreground mb-3">
                هذا نص تجريبي لمعاينة كيف ستظهر الألوان والخطوط في التصميم النهائي
              </p>
              <div className="flex gap-2">
                <Button size="sm" className="bg-gradient-to-r from-primary to-accent">
                  زر أساسي
                </Button>
                <Button size="sm" variant="outline" className="bg-transparent">
                  زر ثانوي
                </Button>
              </div>
            </div>

            <div className="flex gap-2">
              <div className="flex-1 p-3 bg-primary/20 rounded-lg text-center">
                <p className="text-sm font-medium">كارد 1</p>
              </div>
              <div className="flex-1 p-3 bg-accent/20 rounded-lg text-center">
                <p className="text-sm font-medium">كارد 2</p>
              </div>
              <div className="flex-1 p-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg text-center">
                <p className="text-sm font-medium">كارد 3</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
        <div className="flex items-center gap-2 mb-6">
          <Palette className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold">إعدادات إضافية</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
            <div>
              <p className="font-medium">زوايا مستديرة</p>
              <p className="text-sm text-muted-foreground">حواف دائرية للعناصر</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
            <div>
              <p className="font-medium">الظلال</p>
              <p className="text-sm text-muted-foreground">ظلال للكاردات والأزرار</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
            <div>
              <p className="font-medium">الشفافية</p>
              <p className="text-sm text-muted-foreground">خلفيات شفافة مع blur</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
            <div>
              <p className="font-medium">التدرجات اللونية</p>
              <p className="text-sm text-muted-foreground">gradients للعناصر</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </div>
    </div>
  )
}
