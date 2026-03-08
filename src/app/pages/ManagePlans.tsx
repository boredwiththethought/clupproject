import { useState } from "react";
import { motion } from "motion/react";
import {
  Plus,
  Edit,
  Trash2,
  Check,
  Star,
  Users,
  TrendingUp,
  DollarSign,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const plansData = [
  {
    id: 1,
    name: "Базовый",
    price: 2500,
    duration: "1 месяц",
    subscribers: 40,
    revenue: "100,000₽",
    popular: false,
    features: [
      "Доступ в тренажерный зал",
      "Раздевалка и душ",
      "Wi-Fi",
      "Консультация тренера (1 раз)",
    ],
    color: "green",
  },
  {
    id: 2,
    name: "Стандарт",
    price: 4500,
    duration: "1 месяц",
    subscribers: 123,
    revenue: "553,500₽",
    popular: true,
    features: [
      "Все из Базового",
      "Групповые тренировки",
      "Сауна и хамам",
      "Бесплатный гостевой визит (1 раз/мес)",
      "Скидка на спортпит 10%",
    ],
    color: "blue",
  },
  {
    id: 3,
    name: "Премиум",
    price: 7500,
    duration: "1 месяц",
    subscribers: 85,
    revenue: "637,500₽",
    popular: false,
    features: [
      "Все из Стандарт",
      "Персональные тренировки (4 шт)",
      "Индивидуальная программа питания",
      "Массаж (2 сеанса)",
      "Приоритетное бронирование",
      "Скидка на спортпит 20%",
      "Полотенце и халат",
    ],
    color: "purple",
  },
  {
    id: 4,
    name: "Корпоративный",
    price: 3500,
    duration: "1 месяц",
    subscribers: 28,
    revenue: "98,000₽",
    popular: false,
    features: [
      "Доступ в тренажерный зал",
      "Групповые тренировки",
      "Раздевалка и душ",
      "Специальные условия для компаний",
      "Скидка от 5 человек",
    ],
    color: "orange",
  },
];

const statsData = [
  {
    title: "Активных абонементов",
    value: "276",
    change: "+18 за неделю",
    icon: Users,
    color: "blue",
  },
  {
    title: "Общий доход",
    value: "₽1.39M",
    change: "+12% к прошлому",
    icon: DollarSign,
    color: "purple",
  },
  {
    title: "Средний чек",
    value: "₽5,035",
    change: "+₽320",
    icon: TrendingUp,
    color: "green",
  },
  {
    title: "Конверсия продаж",
    value: "78%",
    change: "+5% к прошлому",
    icon: Star,
    color: "orange",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function ManagePlans() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900">Управление абонементами</h1>
            <p className="text-zinc-600 mt-1">Тарифные планы и подписки</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Добавить тариф
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Создать новый тариф</DialogTitle>
                <DialogDescription>
                  Настройте параметры нового тарифного плана
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="plan-name">Название тарифа</Label>
                    <Input id="plan-name" placeholder="VIP абонемент" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Цена (₽)</Label>
                    <Input id="price" type="number" placeholder="5000" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Длительность</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите период" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1month">1 месяц</SelectItem>
                        <SelectItem value="3months">3 месяца</SelectItem>
                        <SelectItem value="6months">6 месяцев</SelectItem>
                        <SelectItem value="1year">1 год</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="color">Цвет</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите цвет" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="blue">Синий</SelectItem>
                        <SelectItem value="purple">Фиолетовый</SelectItem>
                        <SelectItem value="green">Зеленый</SelectItem>
                        <SelectItem value="orange">Оранжевый</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Описание</Label>
                  <Textarea
                    id="description"
                    placeholder="Краткое описание тарифа и его преимуществ..."
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="features">Возможности (по одной на строку)</Label>
                  <Textarea
                    id="features"
                    placeholder="Доступ �� тренажерный зал&#10;Групповые тренировки&#10;Персональный тренер"
                    rows={5}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Отмена
                </Button>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  Создать тариф
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: "bg-blue-500",
            purple: "bg-purple-500",
            green: "bg-green-500",
            orange: "bg-orange-500",
          };

          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-zinc-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-zinc-900 mt-1">{stat.value}</p>
                    <p className="text-xs text-zinc-500 mt-1">{stat.change}</p>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-xl ${
                      colorClasses[stat.color as keyof typeof colorClasses]
                    } flex items-center justify-center`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </motion.div>

      {/* Plans Grid */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {plansData.map((plan) => {
          const colorClasses = {
            blue: {
              bg: "bg-blue-500",
              text: "text-blue-700",
              border: "border-blue-200",
              bgLight: "bg-blue-50",
            },
            purple: {
              bg: "bg-purple-500",
              text: "text-purple-700",
              border: "border-purple-200",
              bgLight: "bg-purple-50",
            },
            green: {
              bg: "bg-green-500",
              text: "text-green-700",
              border: "border-green-200",
              bgLight: "bg-green-50",
            },
            orange: {
              bg: "bg-orange-500",
              text: "text-orange-700",
              border: "border-orange-200",
              bgLight: "bg-orange-50",
            },
          };

          const colors = colorClasses[plan.color as keyof typeof colorClasses];

          return (
            <motion.div key={plan.id} variants={itemVariants}>
              <Card
                className={`overflow-hidden hover:shadow-lg transition-shadow ${
                  plan.popular ? `border-2 ${colors.border}` : ""
                }`}
              >
                {plan.popular && (
                  <div className={`${colors.bg} text-white text-center py-2 text-sm font-medium`}>
                    🔥 Популярный выбор
                  </div>
                )}
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-zinc-900">{plan.name}</h3>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-zinc-900">
                        ₽{plan.price.toLocaleString()}
                      </span>
                      <span className="text-zinc-600 ml-1">/ {plan.duration}</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-full ${colors.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm text-zinc-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className={`p-4 rounded-lg ${colors.bgLight} mb-4`}>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-xs text-zinc-600">Подписчики</p>
                        <p className={`text-lg font-bold ${colors.text} mt-1`}>
                          {plan.subscribers}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-600">Доход/мес</p>
                        <p className={`text-lg font-bold ${colors.text} mt-1`}>
                          {plan.revenue}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="w-4 h-4 mr-2" />
                      Изменить
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Plan Comparison */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Сравнение тарифов</CardTitle>
            <CardDescription>Детальное сравнение всех доступных планов</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-200">
                  <th className="text-left py-3 px-4 font-medium text-zinc-900">
                    Возможность
                  </th>
                  {plansData.map((plan) => (
                    <th
                      key={plan.id}
                      className="text-center py-3 px-4 font-medium text-zinc-900"
                    >
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-200">
                  <td className="py-3 px-4 text-sm text-zinc-700">Тренажерный зал</td>
                  <td className="py-3 px-4 text-center">
                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-3 px-4 text-sm text-zinc-700">Групповые тренировки</td>
                  <td className="py-3 px-4 text-center text-zinc-400">—</td>
                  <td className="py-3 px-4 text-center">
                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-3 px-4 text-sm text-zinc-700">Персональный тренер</td>
                  <td className="py-3 px-4 text-center text-zinc-400">1 раз</td>
                  <td className="py-3 px-4 text-center text-zinc-400">—</td>
                  <td className="py-3 px-4 text-center text-zinc-900">4 шт/мес</td>
                  <td className="py-3 px-4 text-center text-zinc-400">—</td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-3 px-4 text-sm text-zinc-700">Сауна и хамам</td>
                  <td className="py-3 px-4 text-center text-zinc-400">—</td>
                  <td className="py-3 px-4 text-center">
                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Check className="w-5 h-5 text-green-600 mx-auto" />
                  </td>
                  <td className="py-3 px-4 text-center text-zinc-400">—</td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-3 px-4 text-sm text-zinc-700">Скидка на спортпит</td>
                  <td className="py-3 px-4 text-center text-zinc-400">—</td>
                  <td className="py-3 px-4 text-center text-zinc-900">10%</td>
                  <td className="py-3 px-4 text-center text-zinc-900">20%</td>
                  <td className="py-3 px-4 text-center text-zinc-400">—</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-sm text-zinc-700">Массаж</td>
                  <td className="py-3 px-4 text-center text-zinc-400">—</td>
                  <td className="py-3 px-4 text-center text-zinc-400">—</td>
                  <td className="py-3 px-4 text-center text-zinc-900">2 сеанса/мес</td>
                  <td className="py-3 px-4 text-center text-zinc-400">—</td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
