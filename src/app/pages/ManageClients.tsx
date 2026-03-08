import { useState } from "react";
import { motion } from "motion/react";
import {
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Mail,
  Phone,
  Calendar,
  CreditCard,
  TrendingUp,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const clientsData = [
  {
    id: 1,
    name: "Алексей Смирнов",
    email: "a.smirnov@email.ru",
    phone: "+7 (999) 111-22-33",
    membership: "Премиум",
    trainer: "Александр Иванов",
    joinDate: "15.01.2026",
    expiryDate: "15.04.2026",
    visits: 28,
    status: "active",
    revenue: "15,000₽",
  },
  {
    id: 2,
    name: "Мария Петрова",
    email: "m.petrova@email.ru",
    phone: "+7 (999) 222-33-44",
    membership: "Стандарт",
    trainer: "Мария Волкова",
    joinDate: "10.12.2025",
    expiryDate: "10.03.2026",
    visits: 42,
    status: "active",
    revenue: "12,000₽",
  },
  {
    id: 3,
    name: "Дмитрий Козлов",
    email: "d.kozlov@email.ru",
    phone: "+7 (999) 333-44-55",
    membership: "Премиум",
    trainer: "Дмитрий Соколов",
    joinDate: "05.02.2026",
    expiryDate: "05.05.2026",
    visits: 18,
    status: "active",
    revenue: "15,000₽",
  },
  {
    id: 4,
    name: "Анна Волкова",
    email: "a.volkova@email.ru",
    phone: "+7 (999) 444-55-66",
    membership: "Базовый",
    trainer: "Елена Морозова",
    joinDate: "20.11.2025",
    expiryDate: "20.02.2026",
    visits: 35,
    status: "expiring",
    revenue: "6,000₽",
  },
  {
    id: 5,
    name: "Сергей Новиков",
    email: "s.novikov@email.ru",
    phone: "+7 (999) 555-66-77",
    membership: "Стандарт",
    trainer: "Игорь Петров",
    joinDate: "01.01.2026",
    expiryDate: "15.03.2026",
    visits: 24,
    status: "active",
    revenue: "12,000₽",
  },
  {
    id: 6,
    name: "Елена Соколова",
    email: "e.sokolova@email.ru",
    phone: "+7 (999) 666-77-88",
    membership: "Премиум",
    trainer: "Александр Иванов",
    joinDate: "12.12.2025",
    expiryDate: "28.02.2026",
    visits: 48,
    status: "expiring",
    revenue: "15,000₽",
  },
  {
    id: 7,
    name: "Игорь Морозов",
    email: "i.morozov@email.ru",
    phone: "+7 (999) 777-88-99",
    membership: "Стандарт",
    trainer: "Мария Волкова",
    joinDate: "25.01.2026",
    expiryDate: "25.04.2026",
    visits: 16,
    status: "active",
    revenue: "12,000₽",
  },
  {
    id: 8,
    name: "Ольга Иванова",
    email: "o.ivanova@email.ru",
    phone: "+7 (999) 888-99-00",
    membership: "Базовый",
    trainer: "Елена Морозова",
    joinDate: "08.02.2026",
    expiryDate: "08.05.2026",
    visits: 12,
    status: "active",
    revenue: "6,000₽",
  },
];

const statsData = [
  {
    title: "Всего клиентов",
    value: "248",
    change: "+24 за месяц",
    icon: Users,
    color: "blue",
  },
  {
    title: "Активных абонементов",
    value: "232",
    change: "93% от общего",
    icon: TrendingUp,
    color: "green",
  },
  {
    title: "Истекают в этом месяце",
    value: "42",
    change: "Требуют внимания",
    icon: Calendar,
    color: "orange",
  },
  {
    title: "Общий доход",
    value: "₽2.8M",
    change: "+18% к прошлому",
    icon: CreditCard,
    color: "purple",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function ManageClients() {
  const [searchQuery, setSearchQuery] = useState("");
  const [membershipFilter, setMembershipFilter] = useState("all");

  const filteredClients = clientsData.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMembership =
      membershipFilter === "all" || client.membership === membershipFilter;
    return matchesSearch && matchesMembership;
  });

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Управление клиентами</h1>
          <p className="text-zinc-600 mt-1">Управление клиентской базой и абонементами</p>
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
            green: "bg-green-500",
            orange: "bg-orange-500",
            purple: "bg-purple-500",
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

      {/* Filters */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <Input
                  placeholder="Поиск по имени или email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={membershipFilter} onValueChange={setMembershipFilter}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все абонементы</SelectItem>
                  <SelectItem value="Премиум">Премиум</SelectItem>
                  <SelectItem value="Стандарт">Стандарт</SelectItem>
                  <SelectItem value="Базовый">Базовый</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Фильтры
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Clients Table */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Список клиентов ({filteredClients.length})</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Клиент</TableHead>
                  <TableHead>Контакты</TableHead>
                  <TableHead>Абонемент</TableHead>
                  <TableHead>Тренер</TableHead>
                  <TableHead>Срок действия</TableHead>
                  <TableHead>Посещения</TableHead>
                  <TableHead>Доход</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead className="text-right">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.map((client) => (
                  <TableRow key={client.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback>
                            {client.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-zinc-900">{client.name}</p>
                          <p className="text-xs text-zinc-500">
                            С {client.joinDate}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-zinc-600">
                          <Mail className="w-3 h-3" />
                          <span className="truncate max-w-[150px]">
                            {client.email}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-zinc-600">
                          <Phone className="w-3 h-3" />
                          <span>{client.phone}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={
                          client.membership === "Премиум"
                            ? "bg-purple-100 text-purple-700"
                            : client.membership === "Стандарт"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                        }
                      >
                        {client.membership}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm text-zinc-700">{client.trainer}</p>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm text-zinc-700">{client.expiryDate}</p>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm font-medium text-zinc-900">
                        {client.visits}
                      </p>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm font-medium text-zinc-900">
                        {client.revenue}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={client.status === "active" ? "default" : "secondary"}
                        className={
                          client.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }
                      >
                        {client.status === "active" ? "Активен" : "Истекает"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Редактировать
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Mail className="w-4 h-4 mr-2" />
                            Отправить письмо
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <CreditCard className="w-4 h-4 mr-2" />
                            Продлить абонемент
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Удалить
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
