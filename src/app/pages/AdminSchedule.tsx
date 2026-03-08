import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Calendar as CalendarIcon, Clock, Users, MapPin, Edit, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

const weekDays = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"];
const timeSlots = [
  "06:00", "07:00", "08:00", "09:00", "10:00", "11:00",
  "12:00", "13:00", "14:00", "15:00", "16:00", "17:00",
  "18:00", "19:00", "20:00", "21:00", "22:00",
];

const scheduleData = [
  {
    id: 1,
    day: "Понедельник",
    time: "08:00",
    title: "Силовая тренировка",
    trainer: "Александр Иванов",
    trainerImage: "https://images.unsplash.com/photo-1750698545009-679820502908?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMG1hbGUlMjBjb2FjaCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjkyMTUyNnww&ixlib=rb-4.1.0&q=80&w=1080",
    room: "Зал №1",
    capacity: 12,
    enrolled: 10,
    type: "group",
  },
  {
    id: 2,
    day: "Понедельник",
    time: "10:00",
    title: "Йога для начинающих",
    trainer: "Елена Морозова",
    trainerImage: "https://images.unsplash.com/photo-1671581084718-c4c04fc00250?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3R1ZGlvJTIwZml0bmVzcyUyMGNsYXNzfGVufDF8fHx8MTc3Mjg2NDY4MXww&ixlib=rb-4.1.0&q=80&w=1080",
    room: "Студия йоги",
    capacity: 15,
    enrolled: 15,
    type: "group",
  },
  {
    id: 3,
    day: "Понедельник",
    time: "18:00",
    title: "Кроссфит",
    trainer: "Игорь Петров",
    trainerImage: "https://images.unsplash.com/photo-1623874514711-0f321325f318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjB3ZWlnaHQlMjB0cmFpbmluZyUyMHBvd2VybGlmdGluZ3xlbnwxfHx8fDE3NzI5MjE1MjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    room: "Зал №2",
    capacity: 10,
    enrolled: 8,
    type: "group",
  },
  {
    id: 4,
    day: "Вторник",
    time: "09:00",
    title: "Персональная тренировка",
    trainer: "Мария Волкова",
    trainerImage: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5lciUyMGZlbWFsZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzI5MjE1MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    room: "Зал №1",
    capacity: 1,
    enrolled: 1,
    type: "personal",
  },
  {
    id: 5,
    day: "Вторник",
    time: "19:00",
    title: "Групповая тренировка",
    trainer: "Дмитрий Соколов",
    trainerImage: "https://images.unsplash.com/photo-1758875569414-120ebc62ada3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjBjb2FjaGluZyUyMGNsaWVudCUyMGd5bXxlbnwxfHx8fDE3NzI5MjE1MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    room: "Зал №3",
    capacity: 14,
    enrolled: 12,
    type: "group",
  },
  {
    id: 6,
    day: "Среда",
    time: "08:00",
    title: "Утренняя йога",
    trainer: "Елена Морозова",
    trainerImage: "https://images.unsplash.com/photo-1671581084718-c4c04fc00250?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3R1ZGlvJTIwZml0bmVzcyUyMGNsYXNzfGVufDF8fHx8MTc3Mjg2NDY4MXww&ixlib=rb-4.1.0&q=80&w=1080",
    room: "Студия йоги",
    capacity: 15,
    enrolled: 13,
    type: "group",
  },
];

const statsData = [
  {
    title: "Всего занятий",
    value: "87",
    subtitle: "на этой неделе",
    color: "purple",
    icon: CalendarIcon,
  },
  {
    title: "Средняя загрузка",
    value: "82%",
    subtitle: "занято мест",
    color: "blue",
    icon: Users,
  },
  {
    title: "Активных залов",
    value: "5",
    subtitle: "доступно",
    color: "green",
    icon: MapPin,
  },
  {
    title: "Пиковое время",
    value: "18:00",
    subtitle: "максимум записей",
    color: "orange",
    icon: Clock,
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

export default function AdminSchedule() {
  const [selectedDay, setSelectedDay] = useState("Понедельник");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const daySchedule = scheduleData.filter((item) => item.day === selectedDay);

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
            <h1 className="text-3xl font-bold text-zinc-900">Управление расписанием</h1>
            <p className="text-zinc-600 mt-1">Планирование занятий и управление залами</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Добавить занятие
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Новое занятие</DialogTitle>
                <DialogDescription>
                  Добавьте новое занятие в расписание
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="class-title">Название занятия</Label>
                  <Input id="class-title" placeholder="Групповая тренировка" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="day">День недели</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите день" />
                      </SelectTrigger>
                      <SelectContent>
                        {weekDays.map((day) => (
                          <SelectItem key={day} value={day}>
                            {day}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Время</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите время" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="trainer">Тренер</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите тренера" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Александр Иванов</SelectItem>
                      <SelectItem value="2">Мария Волкова</SelectItem>
                      <SelectItem value="3">Дмитрий Соколов</SelectItem>
                      <SelectItem value="4">Елена Морозова</SelectItem>
                      <SelectItem value="5">Игорь Петров</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="room">Зал</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите зал" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Зал №1</SelectItem>
                        <SelectItem value="2">Зал №2</SelectItem>
                        <SelectItem value="3">Зал №3</SelectItem>
                        <SelectItem value="yoga">Студия йоги</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="capacity">Вместимость</Label>
                    <Input id="capacity" type="number" placeholder="12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Тип занятия</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите тип" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="group">Групповое</SelectItem>
                      <SelectItem value="personal">Персональное</SelectItem>
                    </SelectContent>
                  </Select>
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
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            purple: "bg-purple-500",
            blue: "bg-blue-500",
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
                    <p className="text-xs text-zinc-500 mt-1">{stat.subtitle}</p>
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

      {/* Day Selector */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-2 overflow-x-auto">
              {weekDays.map((day) => (
                <Button
                  key={day}
                  variant={selectedDay === day ? "default" : "outline"}
                  className={
                    selectedDay === day
                      ? "bg-purple-600 hover:bg-purple-700 whitespace-nowrap"
                      : "whitespace-nowrap"
                  }
                  onClick={() => setSelectedDay(day)}
                >
                  {day}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Schedule for Selected Day */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Расписание: {selectedDay}</CardTitle>
          </CardHeader>
          <CardContent>
            {daySchedule.length === 0 ? (
              <div className="text-center py-12">
                <CalendarIcon className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
                <p className="text-zinc-600">Нет занятий на этот день</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setIsAddDialogOpen(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Добавить занятие
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {daySchedule.map((session) => (
                  <div
                    key={session.id}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 border border-zinc-200 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center">
                          <div>
                            <p className="text-xs text-purple-600 font-medium">
                              {session.time.split(":")[0]}
                            </p>
                            <p className="text-lg font-bold text-purple-700">
                              {session.time.split(":")[1]}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-zinc-900">{session.title}</h3>
                          <Badge
                            variant="secondary"
                            className={
                              session.type === "group"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-purple-100 text-purple-700"
                            }
                          >
                            {session.type === "group" ? "Групповое" : "Персональное"}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-600">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-6 h-6">
                              <AvatarImage src={session.trainerImage} />
                              <AvatarFallback>
                                {session.trainer
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span>{session.trainer}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{session.room}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>
                              {session.enrolled}/{session.capacity}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right mr-2">
                        <div className="text-sm font-medium text-zinc-900">
                          {Math.round((session.enrolled / session.capacity) * 100)}%
                        </div>
                        <div className="text-xs text-zinc-500">заполнено</div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-1" />
                        Изменить
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
