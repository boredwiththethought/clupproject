import { motion } from "motion/react";
import {
  Users,
  UserCheck,
  TrendingUp,
  DollarSign,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const statsData = [
  {
    title: "Всего клиентов",
    value: "248",
    change: "+24 за месяц",
    trend: "up",
    icon: Users,
    color: "blue",
  },
  {
    title: "Активных тренеров",
    value: "12",
    change: "+2 за квартал",
    trend: "up",
    icon: UserCheck,
    color: "green",
  },
  {
    title: "Доход за месяц",
    value: "₽1.2M",
    change: "+28% к прошлому",
    trend: "up",
    icon: DollarSign,
    color: "purple",
  },
  {
    title: "Занятий сегодня",
    value: "87",
    change: "из 95 запланировано",
    trend: "neutral",
    icon: Calendar,
    color: "orange",
  },
];

const revenueData = [
  { month: "Янв", revenue: 850000, expenses: 320000, profit: 530000 },
  { month: "Фев", revenue: 920000, expenses: 340000, profit: 580000 },
  { month: "Мар", revenue: 1050000, expenses: 360000, profit: 690000 },
  { month: "Апр", revenue: 980000, expenses: 350000, profit: 630000 },
  { month: "Май", revenue: 1150000, expenses: 380000, profit: 770000 },
  { month: "Июн", revenue: 1200000, expenses: 390000, profit: 810000 },
];

const membershipData = [
  { name: "Премиум", value: 85, color: "#8b5cf6" },
  { name: "Стандарт", value: 123, color: "#3b82f6" },
  { name: "Базовый", value: 40, color: "#10b981" },
];

const recentActivities = [
  {
    id: 1,
    type: "new_member",
    title: "Новый клиент",
    description: "Мария Соколова оформила премиум абонемент",
    time: "5 мин назад",
    icon: Users,
    color: "blue",
  },
  {
    id: 2,
    type: "payment",
    title: "Оплата получена",
    description: "Иван Петров продлил абонемент на 3 месяца",
    time: "12 мин назад",
    icon: DollarSign,
    color: "green",
  },
  {
    id: 3,
    type: "schedule",
    title: "Изменение расписания",
    description: "Алексей Иванов перенес групповую тренировку",
    time: "25 мин назад",
    icon: Calendar,
    color: "orange",
  },
  {
    id: 4,
    type: "trainer",
    title: "Новый тренер",
    description: "Анна Волкова добавлена в систему",
    time: "1 час назад",
    icon: UserCheck,
    color: "purple",
  },
];

const topTrainers = [
  {
    id: 1,
    name: "Александр Иванов",
    specialty: "Персональный тренинг",
    clients: 42,
    rating: 4.9,
    revenue: "245,000₽",
    image: "https://images.unsplash.com/photo-1750698545009-679820502908?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMG1hbGUlMjBjb2FjaCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjkyMTUyNnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    name: "Мария Волкова",
    specialty: "Групповые тренировки",
    clients: 38,
    rating: 4.8,
    revenue: "198,000₽",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5lciUyMGZlbWFsZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzI5MjE1MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    name: "Дмитрий Соколов",
    specialty: "Силовой тренинг",
    clients: 35,
    rating: 4.7,
    revenue: "186,000₽",
    image: "https://images.unsplash.com/photo-1758875569414-120ebc62ada3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjBjb2FjaGluZyUyMGNsaWVudCUyMGd5bXxlbnwxfHx8fDE3NzI5MjE1MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

export default function AdminDashboard() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-bold text-zinc-900">Панель управления</h1>
        <p className="text-zinc-600 mt-1">
          Добро пожаловать! Вот обзор вашего фитнес-клуба
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: "bg-blue-500",
            green: "bg-green-500",
            purple: "bg-purple-500",
            orange: "bg-orange-500",
          };

          return (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-zinc-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-zinc-900 mt-1">
                      {stat.value}
                    </p>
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

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Финансовая статистика</CardTitle>
              <CardDescription>Доходы, расходы и прибыль за 6 месяцев</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                  <YAxis stroke="#71717a" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="revenue" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Membership Distribution */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Распределение абонементов</CardTitle>
              <CardDescription>Текущая структура клиентской базы</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={membershipData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {membershipData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {membershipData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-zinc-700">{item.name}</span>
                    </div>
                    <span className="text-sm font-medium text-zinc-900">
                      {item.value} чел.
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Последняя активность</CardTitle>
              <CardDescription>События за последние несколько часов</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const Icon = activity.icon;
                  const colorClasses = {
                    blue: "bg-blue-100 text-blue-700",
                    green: "bg-green-100 text-green-700",
                    orange: "bg-orange-100 text-orange-700",
                    purple: "bg-purple-100 text-purple-700",
                  };

                  return (
                    <div
                      key={activity.id}
                      className="flex items-start gap-4 p-3 rounded-lg hover:bg-zinc-50 transition-colors"
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          colorClasses[activity.color as keyof typeof colorClasses]
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-zinc-900">
                          {activity.title}
                        </p>
                        <p className="text-sm text-zinc-600 mt-0.5">
                          {activity.description}
                        </p>
                        <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Trainers */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Топ тренеров</CardTitle>
              <CardDescription>По доходу за месяц</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topTrainers.map((trainer, index) => (
                  <div
                    key={trainer.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="relative">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={trainer.image} />
                          <AvatarFallback>
                            {trainer.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-zinc-900 truncate">
                          {trainer.name}
                        </p>
                        <p className="text-xs text-zinc-500 truncate">
                          {trainer.clients} клиентов
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-zinc-900">
                        {trainer.revenue}
                      </p>
                      <div className="flex items-center gap-0.5 text-xs text-yellow-600">
                        <span>★</span>
                        <span>{trainer.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                Посмотреть всех
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
