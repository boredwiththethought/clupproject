import { useState } from "react";
import { motion } from "motion/react";
import { Search, Filter, UserPlus, Mail, Phone, Calendar, TrendingUp, MoreVertical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const clients = [
  {
    id: 1,
    name: "Анна Петрова",
    email: "anna.petrova@email.com",
    phone: "+7 (999) 123-45-67",
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
    status: "active",
    sessions: 24,
    progress: 87,
    goal: "Похудение",
    joinDate: "15 января 2026",
    nextSession: "Завтра, 09:00",
  },
  {
    id: 2,
    name: "Дмитрий Соколов",
    email: "dmitry.sokolov@email.com",
    phone: "+7 (999) 234-56-78",
    image: "https://images.unsplash.com/photo-1689007669034-9ef988d89742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwbWFuJTIwd29ya291dHxlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    status: "active",
    sessions: 20,
    progress: 75,
    goal: "Набор мышечной массы",
    joinDate: "22 января 2026",
    nextSession: "Сегодня, 14:00",
  },
  {
    id: 3,
    name: "Елена Волкова",
    email: "elena.volkova@email.com",
    phone: "+7 (999) 345-67-89",
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
    status: "active",
    sessions: 18,
    progress: 92,
    goal: "Улучшение выносливости",
    joinDate: "5 февраля 2026",
    nextSession: "6 марта, 10:00",
  },
  {
    id: 4,
    name: "Игорь Смирнов",
    email: "igor.smirnov@email.com",
    phone: "+7 (999) 456-78-90",
    image: "https://images.unsplash.com/photo-1689007669034-9ef988d89742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwbWFuJTIwd29ya291dHxlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    status: "inactive",
    sessions: 12,
    progress: 45,
    goal: "Общая физическая подготовка",
    joinDate: "10 февраля 2026",
    nextSession: "Не запланировано",
  },
  {
    id: 5,
    name: "Мария Кузнецова",
    email: "maria.kuznetsova@email.com",
    phone: "+7 (999) 567-89-01",
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
    status: "active",
    sessions: 30,
    progress: 95,
    goal: "Поддержание формы",
    joinDate: "3 января 2026",
    nextSession: "7 марта, 11:00",
  },
  {
    id: 6,
    name: "Алексей Новиков",
    email: "alexey.novikov@email.com",
    phone: "+7 (999) 678-90-12",
    image: "https://images.unsplash.com/photo-1689007669034-9ef988d89742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwbWFuJTIwd29ya291dHxlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    status: "active",
    sessions: 15,
    progress: 68,
    goal: "Реабилитация",
    joinDate: "18 февраля 2026",
    nextSession: "8 марта, 15:00",
  },
];

export default function Clients() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedClient, setSelectedClient] = useState(clients[0]);

  const filteredClients = clients.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterStatus === "all" ||
      (filterStatus === "active" && client.status === "active") ||
      (filterStatus === "inactive" && client.status === "inactive");
    return matchesSearch && matchesFilter;
  });

  const activeClients = clients.filter((c) => c.status === "active").length;
  const inactiveClients = clients.filter((c) => c.status === "inactive").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Клиенты</h1>
          <p className="text-zinc-600 mt-2">
            Управляйте своими клиентами и отслеживайте их прогресс
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <UserPlus className="w-4 h-4 mr-2" />
          Добавить клиента
        </Button>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-600">Всего клиентов</p>
                  <p className="text-3xl font-bold text-zinc-900 mt-1">{clients.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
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
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-600">Активные</p>
                  <p className="text-3xl font-bold text-green-600 mt-1">{activeClients}</p>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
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
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-600">Неактивные</p>
                  <p className="text-3xl font-bold text-zinc-900 mt-1">{inactiveClients}</p>
                </div>
                <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-zinc-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <Input
            placeholder="Поиск клиентов..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Tabs value={filterStatus} onValueChange={setFilterStatus} className="w-full sm:w-auto">
          <TabsList>
            <TabsTrigger value="all">Все</TabsTrigger>
            <TabsTrigger value="active">Активные</TabsTrigger>
            <TabsTrigger value="inactive">Неактивные</TabsTrigger>
          </TabsList>
        </Tabs>
      </motion.div>

      {/* Clients Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredClients.map((client, index) => (
          <motion.div
            key={client.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
          >
            <Dialog>
              <DialogTrigger asChild>
                <Card
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedClient(client)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={client.image} />
                        <AvatarFallback>{client.name[0]}</AvatarFallback>
                      </Avatar>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Редактировать</DropdownMenuItem>
                          <DropdownMenuItem>Написать сообщение</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Удалить</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold text-zinc-900">{client.name}</h3>
                        <p className="text-sm text-zinc-600">{client.goal}</p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-zinc-600">Прогресс</span>
                          <span className="font-medium text-zinc-900">{client.progress}%</span>
                        </div>
                        <Progress value={client.progress} className="h-2" />
                      </div>

                      <div className="flex items-center justify-between text-sm pt-2">
                        <span className="text-zinc-600">{client.sessions} занятий</span>
                        <Badge
                          variant={client.status === "active" ? "default" : "secondary"}
                          className={
                            client.status === "active"
                              ? "bg-green-100 text-green-700 hover:bg-green-100"
                              : ""
                          }
                        >
                          {client.status === "active" ? "Активен" : "Неактивен"}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Профиль клиента</DialogTitle>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={selectedClient.image} />
                      <AvatarFallback>{selectedClient.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-zinc-900">{selectedClient.name}</h3>
                      <p className="text-zinc-600 mt-1">{selectedClient.goal}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge
                          variant={selectedClient.status === "active" ? "default" : "secondary"}
                          className={
                            selectedClient.status === "active"
                              ? "bg-green-100 text-green-700 hover:bg-green-100"
                              : ""
                          }
                        >
                          {selectedClient.status === "active" ? "Активен" : "Неактивен"}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-50">
                      <Mail className="w-5 h-5 text-zinc-500" />
                      <div>
                        <p className="text-sm text-zinc-600">Email</p>
                        <p className="font-medium text-zinc-900">{selectedClient.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-50">
                      <Phone className="w-5 h-5 text-zinc-500" />
                      <div>
                        <p className="text-sm text-zinc-600">Телефон</p>
                        <p className="font-medium text-zinc-900">{selectedClient.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-50">
                      <Calendar className="w-5 h-5 text-zinc-500" />
                      <div>
                        <p className="text-sm text-zinc-600">Дата присоединения</p>
                        <p className="font-medium text-zinc-900">{selectedClient.joinDate}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-zinc-900">Статистика</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-blue-50">
                        <p className="text-sm text-blue-600">Всего занятий</p>
                        <p className="text-2xl font-bold text-blue-700 mt-1">
                          {selectedClient.sessions}
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-green-50">
                        <p className="text-sm text-green-600">Прогресс</p>
                        <p className="text-2xl font-bold text-green-700 mt-1">
                          {selectedClient.progress}%
                        </p>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-purple-50">
                      <p className="text-sm text-purple-600">Следующее занятие</p>
                      <p className="font-medium text-purple-700 mt-1">
                        {selectedClient.nextSession}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                      <Mail className="w-4 h-4 mr-2" />
                      Написать
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Calendar className="w-4 h-4 mr-2" />
                      Записать на занятие
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
