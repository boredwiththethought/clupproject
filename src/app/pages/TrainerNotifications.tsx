import { motion } from "motion/react";
import {
  Bell,
  Calendar,
  CreditCard,
  MessageSquare,
  UserPlus,
  Check,
  X,
  Clock,
  Settings,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";

const notifications = [
  {
    id: 1,
    type: "session",
    icon: Calendar,
    title: "Новая запись на занятие",
    message: "Анна Петрова записалась на персональную тренировку",
    time: "5 минут назад",
    isNew: true,
    color: "blue",
  },
  {
    id: 2,
    type: "payment",
    icon: CreditCard,
    title: "Получен платеж",
    message: "Дмитрий Соколов оплатил абонемент на 8 занятий - ₽18,000",
    time: "1 час назад",
    isNew: true,
    color: "green",
  },
  {
    id: 3,
    type: "message",
    icon: MessageSquare,
    title: "Новое сообщение",
    message: "Елена Волкова: 'Добрый день! Можно перенести занятие на час позже?'",
    time: "2 часа назад",
    isNew: true,
    color: "purple",
  },
  {
    id: 4,
    type: "client",
    icon: UserPlus,
    title: "Новый клиент",
    message: "Игорь Смирнов присоединился к вашим клиентам",
    time: "3 часа назад",
    isNew: false,
    color: "blue",
  },
  {
    id: 5,
    type: "session",
    icon: Calendar,
    title: "Напоминание о занятии",
    message: "Через 30 минут занятие с Марией Кузнецовой",
    time: "5 часов назад",
    isNew: false,
    color: "orange",
  },
  {
    id: 6,
    type: "payment",
    icon: CreditCard,
    title: "Получен платеж",
    message: "Анна Петрова оплатила персональную тренировку - ₽2,500",
    time: "1 день назад",
    isNew: false,
    color: "green",
  },
  {
    id: 7,
    type: "session",
    icon: Calendar,
    title: "Отмена занятия",
    message: "Алексей Новиков отменил занятие на 7 марта",
    time: "1 день назад",
    isNew: false,
    color: "red",
  },
  {
    id: 8,
    type: "message",
    icon: MessageSquare,
    title: "Новое сообщение",
    message: "Мария Кузнецова: 'Спасибо за отличную тренировку!'",
    time: "2 дня назад",
    isNew: false,
    color: "purple",
  },
];

const iconColors = {
  blue: "bg-blue-50 text-blue-600",
  green: "bg-green-50 text-green-600",
  purple: "bg-purple-50 text-purple-600",
  orange: "bg-orange-50 text-orange-600",
  red: "bg-red-50 text-red-600",
};

export default function TrainerNotifications() {
  const newNotifications = notifications.filter((n) => n.isNew);
  const oldNotifications = notifications.filter((n) => !n.isNew);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Уведомления</h1>
          <p className="text-zinc-600 mt-2">
            У вас {newNotifications.length} новых уведомлений
          </p>
        </div>
        <Button variant="outline">
          <Check className="w-4 h-4 mr-2" />
          Отметить все как прочитанные
        </Button>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-600">Новые</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">
                    {newNotifications.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Bell className="w-6 h-6 text-blue-600" />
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
                  <p className="text-sm text-zinc-600">Занятия</p>
                  <p className="text-2xl font-bold text-zinc-900 mt-1">
                    {notifications.filter((n) => n.type === "session").length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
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
                  <p className="text-sm text-zinc-600">Платежи</p>
                  <p className="text-2xl font-bold text-zinc-900 mt-1">
                    {notifications.filter((n) => n.type === "payment").length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-green-600" />
                </div>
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
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-600">Сообщения</p>
                  <p className="text-2xl font-bold text-zinc-900 mt-1">
                    {notifications.filter((n) => n.type === "message").length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">
              Все ({notifications.length})
            </TabsTrigger>
            <TabsTrigger value="new">
              Новые ({newNotifications.length})
            </TabsTrigger>
            <TabsTrigger value="settings">Настройки</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4 mt-6">
            {notifications.length > 0 ? (
              notifications.map((notification, index) => {
                const Icon = notification.icon;
                const colorClass =
                  iconColors[notification.color as keyof typeof iconColors];

                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        notification.isNew ? "border-l-4 border-l-blue-500" : ""
                      }`}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <h3 className="font-semibold text-zinc-900">
                                  {notification.title}
                                  {notification.isNew && (
                                    <Badge className="ml-2 bg-blue-100 text-blue-700">
                                      Новое
                                    </Badge>
                                  )}
                                </h3>
                                <p className="text-zinc-600 mt-1">{notification.message}</p>
                                <div className="flex items-center gap-2 mt-2 text-sm text-zinc-500">
                                  <Clock className="w-4 h-4" />
                                  {notification.time}
                                </div>
                              </div>
                              <div className="flex gap-2 shrink-0">
                                <Button size="icon" variant="ghost" className="h-8 w-8">
                                  <Check className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="h-8 w-8 text-red-600 hover:text-red-700"
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Bell className="w-12 h-12 text-zinc-400 mx-auto mb-4" />
                  <p className="text-zinc-600">Нет уведомлений</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="new" className="space-y-4 mt-6">
            {newNotifications.length > 0 ? (
              newNotifications.map((notification, index) => {
                const Icon = notification.icon;
                const colorClass =
                  iconColors[notification.color as keyof typeof iconColors];

                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="cursor-pointer transition-all hover:shadow-md border-l-4 border-l-blue-500">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <h3 className="font-semibold text-zinc-900">
                                  {notification.title}
                                </h3>
                                <p className="text-zinc-600 mt-1">{notification.message}</p>
                                <div className="flex items-center gap-2 mt-2 text-sm text-zinc-500">
                                  <Clock className="w-4 h-4" />
                                  {notification.time}
                                </div>
                              </div>
                              <div className="flex gap-2 shrink-0">
                                <Button size="icon" variant="ghost" className="h-8 w-8">
                                  <Check className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="h-8 w-8 text-red-600 hover:text-red-700"
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Bell className="w-12 h-12 text-zinc-400 mx-auto mb-4" />
                  <p className="text-zinc-600">Нет новых уведомлений</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-600" />
                  Настройки уведомлений
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-zinc-900">Email уведомления</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="email-sessions" className="flex-1 cursor-pointer">
                        <div>
                          <p className="font-medium text-zinc-900">Новые записи на занятия</p>
                          <p className="text-sm text-zinc-600">
                            Получать уведомления о новых записях клиентов
                          </p>
                        </div>
                      </Label>
                      <Switch id="email-sessions" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="email-payments" className="flex-1 cursor-pointer">
                        <div>
                          <p className="font-medium text-zinc-900">Платежи</p>
                          <p className="text-sm text-zinc-600">
                            Уведомления о полученных платежах
                          </p>
                        </div>
                      </Label>
                      <Switch id="email-payments" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="email-messages" className="flex-1 cursor-pointer">
                        <div>
                          <p className="font-medium text-zinc-900">Сообщения</p>
                          <p className="text-sm text-zinc-600">
                            Новые сообщения от клиентов
                          </p>
                        </div>
                      </Label>
                      <Switch id="email-messages" defaultChecked />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-zinc-200">
                  <h4 className="font-semibold text-zinc-900">Push уведомления</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="push-reminders" className="flex-1 cursor-pointer">
                        <div>
                          <p className="font-medium text-zinc-900">Напоминания о занятиях</p>
                          <p className="text-sm text-zinc-600">
                            За 30 минут до начала занятия
                          </p>
                        </div>
                      </Label>
                      <Switch id="push-reminders" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="push-cancellations" className="flex-1 cursor-pointer">
                        <div>
                          <p className="font-medium text-zinc-900">Отмены занятий</p>
                          <p className="text-sm text-zinc-600">
                            Когда клиент отменяет занятие
                          </p>
                        </div>
                      </Label>
                      <Switch id="push-cancellations" defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
