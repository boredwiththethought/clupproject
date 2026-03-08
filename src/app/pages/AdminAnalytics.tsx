import { motion } from "motion/react";
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Calendar,
  Award,
  Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

const revenueGrowthData = [
  { month: "Янв", revenue: 850000, forecast: 820000, clients: 215 },
  { month: "Фев", revenue: 920000, forecast: 890000, clients: 225 },
  { month: "Мар", revenue: 1050000, forecast: 950000, clients: 238 },
  { month: "Апр", revenue: 980000, forecast: 1020000, clients: 242 },
  { month: "Май", revenue: 1150000, forecast: 1090000, clients: 248 },
  { month: "Июн", revenue: 1200000, forecast: 1150000, clients: 248 },
];

const servicesData = [
  { month: "Янв", personal: 450000, group: 280000, yoga: 120000 },
  { month: "Фев", personal: 480000, group: 310000, yoga: 130000 },
  { month: "Мар", personal: 550000, group: 350000, yoga: 150000 },
  { month: "Апр", personal: 520000, group: 320000, yoga: 140000 },
  { month: "Май", personal: 600000, group: 380000, yoga: 170000 },
  { month: "Июн", personal: 630000, group: 400000, yoga: 170000 },
];

const performanceData = [
  { category: "Удержание клиентов", value: 92, fullMark: 100 },
  { category: "Удовлетворенность", value: 88, fullMark: 100 },
  { category: "Занятость залов", value: 75, fullMark: 100 },
  { category: "Продления", value: 85, fullMark: 100 },
  { category: "Новые клиенты", value: 78, fullMark: 100 },
  { category: "Рейтинг", value: 94, fullMark: 100 },
];

const hourlyAttendanceData = [
  { hour: "06:00", attendance: 15 },
  { hour: "08:00", attendance: 45 },
  { hour: "10:00", attendance: 35 },
  { hour: "12:00", attendance: 28 },
  { hour: "14:00", attendance: 22 },
  { hour: "16:00", attendance: 30 },
  { hour: "18:00", attendance: 65 },
  { hour: "20:00", attendance: 58 },
  { hour: "22:00", attendance: 25 },
];

const kpiData = [
  {
    title: "Средний чек",
    value: "₽4,850",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    color: "purple",
  },
  {
    title: "LTV клиента",
    value: "₽58,200",
    change: "+8.3%",
    trend: "up",
    icon: TrendingUp,
    color: "green",
  },
  {
    title: "Удержание",
    value: "92%",
    change: "+3.2%",
    trend: "up",
    icon: Users,
    color: "blue",
  },
  {
    title: "Занятость",
    value: "75%",
    change: "-2.1%",
    trend: "down",
    icon: Calendar,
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

export default function AdminAnalytics() {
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
            <h1 className="text-3xl font-bold text-zinc-900">Аналитика и отчеты</h1>
            <p className="text-zinc-600 mt-1">
              Детальная статистика работы фитнес-клуба
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Select defaultValue="6months">
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">Последний месяц</SelectItem>
                <SelectItem value="3months">Последние 3 месяца</SelectItem>
                <SelectItem value="6months">Последние 6 месяцев</SelectItem>
                <SelectItem value="1year">Последний год</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Экспорт
            </Button>
          </div>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          const colorClasses = {
            purple: "bg-purple-500",
            green: "bg-green-500",
            blue: "bg-blue-500",
            orange: "bg-orange-500",
          };

          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-zinc-600">{kpi.title}</p>
                    <p className="text-2xl font-bold text-zinc-900 mt-1">{kpi.value}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {kpi.trend === "up" ? (
                        <TrendingUp className="w-3 h-3 text-green-600" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-600" />
                      )}
                      <span
                        className={`text-xs ${
                          kpi.trend === "up" ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {kpi.change}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-xl ${
                      colorClasses[kpi.color as keyof typeof colorClasses]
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

      {/* Revenue Growth */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Рост доходов и клиентской базы</CardTitle>
            <CardDescription>
              Динамика выручки в сравнении с прогнозом и число клиентов
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={revenueGrowthData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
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
                <Legend />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                  name="Фактическая выручка"
                />
                <Area
                  type="monotone"
                  dataKey="forecast"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fillOpacity={1}
                  fill="url(#colorForecast)"
                  name="Прогноз"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Services Revenue and Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Доходы по услугам</CardTitle>
              <CardDescription>Распределение выручки по типам тренировок</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={servicesData}>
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
                  <Legend />
                  <Bar
                    dataKey="personal"
                    fill="#8b5cf6"
                    radius={[4, 4, 0, 0]}
                    name="Персональные"
                  />
                  <Bar
                    dataKey="group"
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                    name="Групповые"
                  />
                  <Bar dataKey="yoga" fill="#10b981" radius={[4, 4, 0, 0]} name="Йога" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Показатели эффективности</CardTitle>
              <CardDescription>Ключевые метрики работы клуба</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={performanceData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="category" tick={{ fontSize: 11 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Radar
                    name="Показатели"
                    dataKey="value"
                    stroke="#8b5cf6"
                    fill="#8b5cf6"
                    fillOpacity={0.6}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Hourly Attendance */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Посещаемость по часам</CardTitle>
            <CardDescription>Распределение посетителей в течение дня</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hourlyAttendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="hour" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="attendance"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  dot={{ fill: "#8b5cf6", r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Посещения"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Insights */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Ключевые выводы</CardTitle>
            <CardDescription>Рекомендации на основе данных</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-zinc-900">Рост персональных тренировок</p>
                  <p className="text-sm text-zinc-600 mt-1">
                    Доход от персональных тренировок вырос на 18% за последний квартал.
                    Рекомендуется нанять дополнительного тренера.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-zinc-900">Высокое удержание клиентов</p>
                  <p className="text-sm text-zinc-600 mt-1">
                    92% клиентов продлевают абонементы - отличный показатель
                    удовлетворенности сервисом.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-lg">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-zinc-900">Пиковые часы 18:00-20:00</p>
                  <p className="text-sm text-zinc-600 mt-1">
                    Высокая загруженность в вечерние часы. Рассмотрите возможность
                    расширения вечернего расписания или введения скидок в менее
                    загруженные часы.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
