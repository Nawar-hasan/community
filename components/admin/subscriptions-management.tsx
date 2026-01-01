"use client"
import { CreditCard, Plus, Edit, Trash2, Users, DollarSign, TrendingUp, Award, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SubscriptionsManagement() {
  const plans = [
    {
      name: "باقة مجانية",
      nameEn: "Free",
      price: 0,
      currency: "$",
      period: "شهرياً",
      subscribers: 828,
      revenue: 0,
      color: "from-gray-500 to-gray-700",
      features: ["الوصول إلى المجتمع المجاني", "تفاعل مع المبدعين", "محتوى مجاني تحفيزي", "ورش عمل مجانية"],
    },
    {
      name: "باقة أساسية",
      nameEn: "Basic",
      price: 47,
      currency: "$",
      period: "شهرياً",
      subscribers: 334,
      revenue: 15698,
      color: "from-violet-500 to-violet-700",
      features: [
        "كل مميزات الباقة المجانية",
        "وصول كامل للمجتمع الاحترافي",
        "تواصل مباشر مع خبراء",
        "محتوى حصري متقدم",
        "فعاليات مغلقة",
        "دعم من المتخصصين",
      ],
    },
    {
      name: "باقة متقدمة",
      nameEn: "Premium",
      price: 197,
      currency: "$",
      period: "شهرياً",
      subscribers: 122,
      revenue: 24034,
      color: "from-purple-500 to-fuchsia-600",
      features: [
        "كل مميزات الباقة الأساسية",
        "دورة مدفوعة واحدة شهرياً",
        "اختيار من دورات متخصصة",
        "تعلم عملي مكثف",
        "شهادة عند إتمام الدورة",
        "أولوية في الدعم",
      ],
    },
  ]

  const transactions = [
    { user: "أحمد محمد", plan: "متقدمة", amount: 197, status: "مكتمل", date: "2024-12-26" },
    { user: "سارة أحمد", plan: "أساسية", amount: 47, status: "مكتمل", date: "2024-12-26" },
    { user: "محمد علي", plan: "متقدمة", amount: 197, status: "معلق", date: "2024-12-25" },
    { user: "فاطمة حسن", plan: "أساسية", amount: 47, status: "مكتمل", date: "2024-12-25" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
            الباقات والاشتراكات
          </h1>
          <p className="text-muted-foreground">إدارة خطط الاشتراك والعضويات</p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-primary to-accent">
          <Plus className="h-4 w-4" />
          إضافة باقة جديدة
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500 to-purple-700">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">$39,732</p>
              <p className="text-sm text-muted-foreground">الإيرادات الشهرية</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-violet-500 to-violet-700">
              <Users className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">456</p>
              <p className="text-sm text-muted-foreground">مشتركين مدفوعين</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-fuchsia-500 to-fuchsia-700">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">+23%</p>
              <p className="text-sm text-muted-foreground">نمو الاشتراكات</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600">
              <Award className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">$87</p>
              <p className="text-sm text-muted-foreground">متوسط القيمة</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card hover:scale-105 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg bg-gradient-to-br ${plan.color}`}>
                <CreditCard className="h-6 w-6 text-white" />
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <Edit className="h-4 w-4" />
                </Button>
                {plan.price > 0 && (
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                )}
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{plan.nameEn}</p>

            <div className="mb-6">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="text-lg text-muted-foreground">{plan.currency}</span>
              <span className="text-sm text-muted-foreground mr-2">{plan.period}</span>
            </div>

            <div className="space-y-3 mb-6">
              {plan.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-primary/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">المشتركون</span>
                <span className="font-bold text-primary">{plan.subscribers}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">الإيرادات</span>
                <span className="font-bold text-green-500">${plan.revenue.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-card/60 backdrop-blur-lg rounded-xl border border-primary/20 floating-card">
        <h2 className="text-xl font-bold mb-4">آخر المعاملات</h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary/20">
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">المستخدم</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">الباقة</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">المبلغ</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">الحالة</th>
                <th className="text-right p-3 text-sm font-medium text-muted-foreground">التاريخ</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction, index) => (
                <tr key={index} className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                  <td className="p-3 font-medium">{transaction.user}</td>
                  <td className="p-3">
                    <span className="px-3 py-1 bg-primary/20 rounded-full text-sm">{transaction.plan}</span>
                  </td>
                  <td className="p-3 font-medium text-green-500">${transaction.amount}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        transaction.status === "مكتمل"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-orange-500/20 text-orange-400"
                      }`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                  <td className="p-3 text-sm text-muted-foreground">{transaction.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
