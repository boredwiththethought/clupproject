import { motion } from "motion/react";
import { Users, Calendar, TrendingUp, DollarSign, Clock, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const statsData = [
  {
    title: "Активных клиентов",
    value: "42",
    change: "+12%",
    trend: "up",
    icon: Users,
    color: "blue",
  },
  {
    title: "Занятий в неделю",
    value: "28",
    change: "+5%",
    trend: "up",
    icon: Calendar,
    color: "green",
  },
  {
    title: "Доход за месяц",
    value: "₽245,000",
    change: "+18%",
    trend: "up",
    icon: DollarSign,
    color: "purple",
  },
  {
    title: "Рейтинг",
    value: "4.9",
    change: "+0.2",
    trend: "up",
    icon: Star,
    color: "yellow",
  },
];

const revenueData = [
  { name: "Янв", value: 185000 },
  { name: "Фев", value: 198000 },
  { name: "Мар", value: 215000 },
  { name: "Апр", value: 227000 },
  { name: "Май", value: 235000 },
  { name: "Июн", value: 245000 },
];

const sessionsData = [
  { name: "Пн", sessions: 4 },
  { name: "Вт", sessions: 5 },
  { name: "Ср", sessions: 6 },
  { name: "Чт", sessions: 4 },
  { name: "Пт", sessions: 7 },
  { name: "Сб", sessions: 3 },
  { name: "Вс", sessions: 2 },
];

const upcomingSessions = [
  {
    id: 1,
    client: "Анна Петрова",
    time: "09:00 - 10:00",
    type: "Персональная тренировка",
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    client: "Дмитрий Соколов",
    time: "10:30 - 11:30",
    type: "Силовая тренировка",
    image: "https://images.unsplash.com/photo-1689007669034-9ef988d89742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwbWFuJTIwd29ya291dHxlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    client: "Елена Волкова",
    time: "12:00 - 13:00",
    type: "Функциональный тренинг",
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const topClients = [
  {
    id: 1,
    name: "Анна Петрова",
    sessions: 24,
    progress: 87,
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    name: "Дмитрий Соколов",
    sessions: 20,
    progress: 75,
    image: "https://images.unsplash.com/photo-1689007669034-9ef988d89742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwbWFuJTIwd29ya291dHxlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    name: "Елена Волкова",
    sessions: 18,
    progress: 92,
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export default function TrainerDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-zinc-900">Добро пожаловать, Александр!</h1>
        <p className="text-zinc-600 mt-2">
          Вот обзор вашей активности на сегодня, {new Date().toLocaleDateString("ru-RU", { 
            weekday: "long", 
            year: "numeric", 
            month: "long", 
            day: "numeric" 
          })}
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: "bg-blue-50 text-blue-700",
            green: "bg-green-50 text-green-700",
            purple: "bg-purple-50 text-purple-700",
            yellow: "bg-yellow-50 text-yellow-700",
          }[stat.color];

          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-xl ${colorClasses} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge variant="secondary" className="text-green-700 bg-green-50">
                      {stat.change}
                    </Badge>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-zinc-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-zinc-900 mt-1">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Динамика дохода
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" stroke="#71717a" />
                  <YAxis stroke="#71717a" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sessions Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-green-600" />
                Занятия на неделе
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={sessionsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" stroke="#71717a" />
                  <YAxis stroke="#71717a" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="sessions" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upcoming Sessions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-600" />
                Предстоящие занятия
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingSessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50 hover:bg-zinc-100 transition-colors"
                  >
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={session.image} />
                      <AvatarFallback>{session.client[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-zinc-900">{session.client}</p>
                      <p className="text-sm text-zinc-600">{session.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-blue-600">{session.time}</p>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  Посмотреть все занятия
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Clients */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-600" />
                Лучшие клиенты
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topClients.map((client) => (
                  <div
                    key={client.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50 hover:bg-zinc-100 transition-colors"
                  >
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={client.image} />
                      <AvatarFallback>{client.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-zinc-900">{client.name}</p>
                      <p className="text-sm text-zinc-600">{client.sessions} занятий</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-zinc-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full transition-all"
                          style={{ width: `${client.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-green-600">{client.progress}%</span>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  Посмотреть всех клиентов
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
