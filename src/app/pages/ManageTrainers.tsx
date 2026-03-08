import { useState } from "react";
import { motion } from "motion/react";
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Mail,
  Phone,
  Users,
  Star,
  TrendingUp,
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const trainersData = [
  {
    id: 1,
    name: "Александр Иванов",
    specialty: "Персональный тренинг",
    email: "a.ivanov@fitclub.ru",
    phone: "+7 (999) 123-45-67",
    clients: 42,
    rating: 4.9,
    revenue: "245,000₽",
    experience: "8 лет",
    status: "active",
    image: "https://images.unsplash.com/photo-1750698545009-679820502908?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMG1hbGUlMjBjb2FjaCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjkyMTUyNnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    name: "Мария Волкова",
    specialty: "Групповые тренировки",
    email: "m.volkova@fitclub.ru",
    phone: "+7 (999) 234-56-78",
    clients: 38,
    rating: 4.8,
    revenue: "198,000₽",
    experience: "6 лет",
    status: "active",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5lciUyMGZlbWFsZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzI5MjE1MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    name: "Дмитрий Соколов",
    specialty: "Силовой тренинг",
    email: "d.sokolov@fitclub.ru",
    phone: "+7 (999) 345-67-89",
    clients: 35,
    rating: 4.7,
    revenue: "186,000₽",
    experience: "10 лет",
    status: "active",
    image: "https://images.unsplash.com/photo-1758875569414-120ebc62ada3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjBjb2FjaGluZyUyMGNsaWVudCUyMGd5bXxlbnwxfHx8fDE3NzI5MjE1MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    name: "Елена Морозова",
    specialty: "Йога и растяжка",
    email: "e.morozova@fitclub.ru",
    phone: "+7 (999) 456-78-90",
    clients: 45,
    rating: 4.9,
    revenue: "165,000₽",
    experience: "7 лет",
    status: "active",
    image: "https://images.unsplash.com/photo-1671581084718-c4c04fc00250?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3R1ZGlvJTIwZml0bmVzcyUyMGNsYXNzfGVufDF8fHx8MTc3Mjg2NDY4MXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 5,
    name: "Игорь Петров",
    specialty: "Кроссфит",
    email: "i.petrov@fitclub.ru",
    phone: "+7 (999) 567-89-01",
    clients: 28,
    rating: 4.6,
    revenue: "142,000₽",
    experience: "5 лет",
    status: "vacation",
    image: "https://images.unsplash.com/photo-1623874514711-0f321325f318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjB3ZWlnaHQlMjB0cmFpbmluZyUyMHBvd2VybGlmdGluZ3xlbnwxfHx8fDE3NzI5MjE1MjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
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

export default function ManageTrainers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredTrainers = trainersData.filter(
    (trainer) =>
      trainer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trainer.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            <h1 className="text-3xl font-bold text-zinc-900">Управление тренерами</h1>
            <p className="text-zinc-600 mt-1">Управление персоналом и расписанием</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Добавить тренера
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Добавить нового тренера</DialogTitle>
                <DialogDescription>
                  Заполните информацию о новом тренере
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Имя и фамилия</Label>
                    <Input id="name" placeholder="Иван Иванов" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialty">Специализация</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите специализацию" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal">Персональный тренинг</SelectItem>
                        <SelectItem value="group">Групповые тренировки</SelectItem>
                        <SelectItem value="strength">Силовой тренинг</SelectItem>
                        <SelectItem value="yoga">Йога и растяжка</SelectItem>
                        <SelectItem value="crossfit">Кроссфит</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="email@fitclub.ru" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Телефон</Label>
                    <Input id="phone" placeholder="+7 (999) 123-45-67" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="experience">Опыт работы</Label>
                  <Input id="experience" placeholder="5 лет" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">О тренере</Label>
                  <Textarea
                    id="bio"
                    placeholder="Краткая информация о тренере, его достижениях и подходе к тренировкам..."
                    rows={4}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Отмена
                </Button>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  Добавить
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-600">Всего тренеров</p>
                  <p className="text-2xl font-bold text-zinc-900 mt-1">12</p>
                </div>
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-600">Активных</p>
                  <p className="text-2xl font-bold text-zinc-900 mt-1">11</p>
                </div>
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-600">Средний рейтинг</p>
                  <p className="text-2xl font-bold text-zinc-900 mt-1">4.8</p>
                </div>
                <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-600">Всего клиентов</p>
                  <p className="text-2xl font-bold text-zinc-900 mt-1">188</p>
                </div>
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div variants={itemVariants}>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <Input
              placeholder="Поиск по имени или специализации..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Фильтры
          </Button>
        </div>
      </motion.div>

      {/* Trainers Grid */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredTrainers.map((trainer) => (
          <motion.div key={trainer.id} variants={itemVariants}>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={trainer.image} />
                    <AvatarFallback>
                      {trainer.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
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
                        Отправить сообщение
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Удалить
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div>
                  <h3 className="font-semibold text-zinc-900">{trainer.name}</h3>
                  <p className="text-sm text-zinc-600 mt-1">{trainer.specialty}</p>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-zinc-600">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{trainer.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-zinc-600">
                    <Phone className="w-4 h-4" />
                    <span>{trainer.phone}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-zinc-200">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-sm text-zinc-600">Клиенты</p>
                      <p className="text-lg font-semibold text-zinc-900 mt-1">
                        {trainer.clients}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-zinc-600">Рейтинг</p>
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-lg font-semibold text-zinc-900">
                          {trainer.rating}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-zinc-600">Доход</p>
                      <p className="text-lg font-semibold text-zinc-900 mt-1 truncate">
                        {trainer.revenue}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <Badge
                    variant={trainer.status === "active" ? "default" : "secondary"}
                    className={
                      trainer.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }
                  >
                    {trainer.status === "active" ? "Активен" : "В отпуске"}
                  </Badge>
                </div>

                <Button variant="outline" className="w-full mt-4">
                  Подробнее
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
