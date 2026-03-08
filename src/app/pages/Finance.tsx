import { motion } from "motion/react";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  CreditCard,
  Wallet,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const revenueData = [
  { month: "Сен", revenue: 185000, expenses: 45000 },
  { month: "Окт", revenue: 198000, expenses: 47000 },
  { month: "Ноя", revenue: 215000, expenses: 48000 },
  { month: "Дек", revenue: 227000, expenses: 52000 },
  { month: "Янв", revenue: 235000, expenses: 49000 },
  { month: "Фев", revenue: 245000, expenses: 51000 },
];

const serviceData = [
  { name: "Персональные тренировки", value: 145000, color: "#3b82f6" },
  { name: "Групповые занятия", value: 65000, color: "#10b981" },
  { name: "Онлайн консультации", value: 25000, color: "#8b5cf6" },
  { name: "Программы питания", value: 10000, color: "#f59e0b" },
];

const recentTransactions = [
  {
    id: 1,
    client: "Анна Петрова",
    service: "Персональная тренировка",
    amount: 2500,
    date: "5 марта 2026",
    status: "completed",
  },
  {
    id: 2,
    client: "Дмитрий Соколов",
    service: "Абонемент 8 занятий",
    amount: 18000,
    date: "4 марта 2026",
    status: "completed",
  },
  {
    id: 3,
    client: "Елена Волкова",
    service: "Персональная тренировка",
    amount: 2500,
    date: "3 марта 2026",
    status: "completed",
  },
  {
    id: 4,
    client: "Игорь Смирнов",
    service: "Онлайн консультация",
    amount: 1500,
    date: "2 марта 2026",
    status: "pending",
  },
  {
    id: 5,
    client: "Мария Кузнецова",
    service: "Групповое занятие",
    amount: 800,
    date: "1 марта 2026",
    status: "completed",
  },
];

const upcomingPayments = [
  {
    id: 1,
    client: "Анна Петрова",
    service: "Абонемент 12 занятий",
    amount: 25000,
    dueDate: "10 марта 2026",
  },
  {
    id: 2,
    client: "Алексей Новиков",
    service: "Персональная тренировка",
    amount: 2500,
    dueDate: "12 марта 2026",
  },
];

export default function Finance() {
  const totalRevenue = revenueData[revenueData.length - 1].revenue;
  const previousRevenue = revenueData[revenueData.length - 2].revenue;
  const revenueChange = ((totalRevenue - previousRevenue) / previousRevenue * 100).toFixed(1);

  const totalExpenses = revenueData[revenueData.length - 1].expenses;
  const netIncome = totalRevenue - totalExpenses;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Финансы</h1>
          <p className="text-zinc-600 mt-2">Отслеживайте доходы и расходы</p>
        </div>
        <div className="flex gap-3">
          <Select defaultValue="february">
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="january">Январь 2026</SelectItem>
              <SelectItem value="february">Февраль 2026</SelectItem>
              <SelectItem value="march">Март 2026</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Экспорт
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                </div>
                <Badge className="bg-green-100 text-green-700 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +{revenueChange}%
                </Badge>
              </div>
              <div>
                <p className="text-sm text-zinc-600">Доход за месяц</p>
                <p className="text-2xl font-bold text-zinc-900 mt-1">
                  ₽{totalRevenue.toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
                  <TrendingDown className="w-6 h-6 text-red-600" />
                </div>
                <Badge variant="secondary">Расходы</Badge>
              </div>
              <div>
                <p className="text-sm text-zinc-600">Расходы за месяц</p>
                <p className="text-2xl font-bold text-zinc-900 mt-1">
                  ₽{totalExpenses.toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-green-600" />
                </div>
                <Badge className="bg-green-100 text-green-700">Чистая прибыль</Badge>
              </div>
              <div>
                <p className="text-sm text-zinc-600">Чистый доход</p>
                <p className="text-2xl font-bold text-green-600 mt-1">
                  ₽{netIncome.toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
                <Badge variant="secondary">Средний чек</Badge>
              </div>
              <div>
                <p className="text-sm text-zinc-600">Средний доход/день</p>
                <p className="text-2xl font-bold text-zinc-900 mt-1">
                  ₽{Math.round(totalRevenue / 28).toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Доходы и расходы
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#71717a" />
                  <YAxis stroke="#71717a" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="revenue" name="Доходы" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="expenses" name="Расходы" fill="#ef4444" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Service Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                Распределение по услугам
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={serviceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ₽${entry.value.toLocaleString()}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {serviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-purple-600" />
              Последние транзакции
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="recent">
              <TabsList className="mb-4">
                <TabsTrigger value="recent">Последние</TabsTrigger>
                <TabsTrigger value="upcoming">Ожидаемые</TabsTrigger>
              </TabsList>

              <TabsContent value="recent" className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-zinc-200">
                        <th className="text-left py-3 px-4 text-sm font-medium text-zinc-600">
                          Клиент
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-zinc-600">
                          Услуга
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-zinc-600">
                          Дата
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-zinc-600">
                          Сумма
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-zinc-600">
                          Статус
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentTransactions.map((transaction) => (
                        <tr key={transaction.id} className="border-b border-zinc-100 hover:bg-zinc-50">
                          <td className="py-4 px-4">
                            <p className="font-medium text-zinc-900">{transaction.client}</p>
                          </td>
                          <td className="py-4 px-4">
                            <p className="text-sm text-zinc-600">{transaction.service}</p>
                          </td>
                          <td className="py-4 px-4">
                            <p className="text-sm text-zinc-600">{transaction.date}</p>
                          </td>
                          <td className="py-4 px-4 text-right">
                            <p className="font-medium text-zinc-900">
                              ₽{transaction.amount.toLocaleString()}
                            </p>
                          </td>
                          <td className="py-4 px-4 text-right">
                            <Badge
                              className={
                                transaction.status === "completed"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }
                            >
                              {transaction.status === "completed" ? "Оплачено" : "Ожидается"}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="upcoming" className="space-y-4">
                {upcomingPayments.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-zinc-50"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-zinc-900">{payment.client}</p>
                      <p className="text-sm text-zinc-600 mt-1">{payment.service}</p>
                      <p className="text-xs text-zinc-500 mt-1">
                        Ожидается: {payment.dueDate}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-zinc-900">
                        ₽{payment.amount.toLocaleString()}
                      </p>
                      <Button size="sm" variant="outline" className="mt-2">
                        Напомнить
                      </Button>
                    </div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
