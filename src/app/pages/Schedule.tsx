import { useState } from "react";
import { motion } from "motion/react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

const weekDays = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"];
const timeSlots = Array.from({ length: 13 }, (_, i) => `${8 + i}:00`);

const sessions = [
  {
    id: 1,
    client: "Анна Петрова",
    day: 0,
    startTime: "09:00",
    endTime: "10:00",
    type: "Персональная тренировка",
    color: "blue",
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    client: "Дмитрий Соколов",
    day: 0,
    startTime: "11:00",
    endTime: "12:00",
    type: "Силовая тренировка",
    color: "green",
    image: "https://images.unsplash.com/photo-1689007669034-9ef988d89742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwbWFuJTIwd29ya291dHxlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    client: "Елена Волкова",
    day: 1,
    startTime: "10:00",
    endTime: "11:00",
    type: "Функциональный тренинг",
    color: "purple",
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    client: "Групповое занятие",
    day: 2,
    startTime: "18:00",
    endTime: "19:00",
    type: "Функциональный тренинг",
    color: "orange",
    isGroup: true,
    participants: 8,
    image: "https://images.unsplash.com/photo-1758798458123-7b4fbcc92c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3JvdXAlMjBjbGFzc3xlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 5,
    client: "Игорь Смирнов",
    day: 3,
    startTime: "09:00",
    endTime: "10:00",
    type: "Кардио тренировка",
    color: "red",
    image: "https://images.unsplash.com/photo-1689007669034-9ef988d89742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwbWFuJTIwd29ya291dHxlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 6,
    client: "Мария Кузнецова",
    day: 4,
    startTime: "14:00",
    endTime: "15:00",
    type: "Персональная тренировка",
    color: "blue",
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export default function Schedule() {
  const [currentWeek, setCurrentWeek] = useState(0);

  const getSessionsForSlot = (day: number, time: string) => {
    return sessions.filter((session) => session.day === day && session.startTime === time);
  };

  const colorClasses = {
    blue: "bg-blue-100 border-blue-300 hover:bg-blue-200",
    green: "bg-green-100 border-green-300 hover:bg-green-200",
    purple: "bg-purple-100 border-purple-300 hover:bg-purple-200",
    orange: "bg-orange-100 border-orange-300 hover:bg-orange-200",
    red: "bg-red-100 border-red-300 hover:bg-red-200",
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Расписание</h1>
          <p className="text-zinc-600 mt-2">Управляйте своими занятиями и встречами</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Добавить занятие
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Новое занятие</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="client">Клиент</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите клиента" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Анна Петрова</SelectItem>
                    <SelectItem value="2">Дмитрий Соколов</SelectItem>
                    <SelectItem value="3">Елена Волкова</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Дата</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Время</Label>
                  <Input type="time" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Тип тренировки</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите тип" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="personal">Персональная тренировка</SelectItem>
                    <SelectItem value="strength">Силовая тренировка</SelectItem>
                    <SelectItem value="cardio">Кардио тренировка</SelectItem>
                    <SelectItem value="functional">Функциональный тренинг</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">Создать занятие</Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Week Navigation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentWeek(currentWeek - 1)}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-3">
                <CalendarIcon className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-zinc-900">
                  5 марта - 11 марта 2026
                </span>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentWeek(currentWeek + 1)}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Desktop Schedule Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="hidden lg:block"
      >
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <div className="inline-block min-w-full align-middle">
                <div className="overflow-hidden">
                  <table className="min-w-full">
                    <thead>
                      <tr className="bg-zinc-50 border-b border-zinc-200">
                        <th className="sticky left-0 bg-zinc-50 px-4 py-3 text-left text-xs font-medium text-zinc-600 uppercase tracking-wider w-24">
                          Время
                        </th>
                        {weekDays.map((day, index) => (
                          <th
                            key={day}
                            className="px-4 py-3 text-left text-xs font-medium text-zinc-600 uppercase tracking-wider"
                          >
                            {day}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-zinc-200">
                      {timeSlots.map((time) => (
                        <tr key={time} className="hover:bg-zinc-50">
                          <td className="sticky left-0 bg-white px-4 py-4 whitespace-nowrap text-sm text-zinc-600 font-medium">
                            {time}
                          </td>
                          {weekDays.map((_, dayIndex) => {
                            const daysSessions = getSessionsForSlot(dayIndex, time);
                            return (
                              <td key={dayIndex} className="px-2 py-2">
                                {daysSessions.map((session) => (
                                  <motion.div
                                    key={session.id}
                                    whileHover={{ scale: 1.02 }}
                                    className={`p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                                      colorClasses[session.color as keyof typeof colorClasses]
                                    }`}
                                  >
                                    <div className="flex items-start gap-2">
                                      <Avatar className="h-8 w-8">
                                        <AvatarImage src={session.image} />
                                        <AvatarFallback>{session.client[0]}</AvatarFallback>
                                      </Avatar>
                                      <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-zinc-900 truncate">
                                          {session.client}
                                        </p>
                                        <p className="text-xs text-zinc-600 truncate">{session.type}</p>
                                        <div className="flex items-center gap-1 mt-1">
                                          <Clock className="w-3 h-3 text-zinc-500" />
                                          <span className="text-xs text-zinc-500">
                                            {session.startTime} - {session.endTime}
                                          </span>
                                        </div>
                                        {session.isGroup && (
                                          <div className="flex items-center gap-1 mt-1">
                                            <Users className="w-3 h-3 text-zinc-500" />
                                            <span className="text-xs text-zinc-500">
                                              {session.participants} чел.
                                            </span>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  </motion.div>
                                ))}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Mobile Schedule List */}
      <div className="lg:hidden space-y-4">
        {weekDays.map((day, dayIndex) => {
          const daySessions = sessions.filter((s) => s.day === dayIndex);
          if (daySessions.length === 0) return null;

          return (
            <motion.div
              key={day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: dayIndex * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{day}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {daySessions.map((session) => (
                    <div
                      key={session.id}
                      className={`p-4 rounded-lg border-2 ${
                        colorClasses[session.color as keyof typeof colorClasses]
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={session.image} />
                          <AvatarFallback>{session.client[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-zinc-900">{session.client}</p>
                          <p className="text-sm text-zinc-600">{session.type}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4 text-zinc-500" />
                              <span className="text-sm text-zinc-600">
                                {session.startTime} - {session.endTime}
                              </span>
                            </div>
                            {session.isGroup && (
                              <div className="flex items-center gap-1">
                                <Users className="w-4 h-4 text-zinc-500" />
                                <span className="text-sm text-zinc-600">
                                  {session.participants} чел.
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
