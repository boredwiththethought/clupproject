import { motion } from "motion/react";
import {
  Building2,
  Clock,
  Bell,
  Shield,
  Palette,
  Globe,
  Mail,
  CreditCard,
  Save,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Switch } from "../components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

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

export default function AdminSettings() {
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
            <h1 className="text-3xl font-bold text-zinc-900">Настройки системы</h1>
            <p className="text-zinc-600 mt-1">Управление параметрами фитнес-клуба</p>
          </div>
          <Button className="bg-purple-600 hover:bg-purple-700">
            <Save className="w-4 h-4 mr-2" />
            Сохранить изменения
          </Button>
        </div>
      </motion.div>

      {/* Settings Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6">
            <TabsTrigger value="general">Общие</TabsTrigger>
            <TabsTrigger value="schedule">Расписание</TabsTrigger>
            <TabsTrigger value="notifications">Уведомления</TabsTrigger>
            <TabsTrigger value="payments">Оплата</TabsTrigger>
            <TabsTrigger value="security">Безопасность</TabsTrigger>
            <TabsTrigger value="appearance">Внешний вид</TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle>Информация о клубе</CardTitle>
                    <CardDescription>Основные данные вашего фитнес-клуба</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="club-name">Название клуба</Label>
                    <Input id="club-name" defaultValue="FitClub Pro" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="club-email">Email</Label>
                    <Input id="club-email" type="email" defaultValue="info@fitclub.pro" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="club-phone">Телефон</Label>
                    <Input id="club-phone" defaultValue="+7 (495) 123-45-67" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="club-website">Веб-сайт</Label>
                    <Input id="club-website" defaultValue="https://fitclub.pro" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="club-address">Адрес</Label>
                  <Input
                    id="club-address"
                    defaultValue="г. Москва, ул. Тверская, д. 10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="club-description">Описание</Label>
                  <Textarea
                    id="club-description"
                    rows={4}
                    defaultValue="Современный фитнес-клуб с профессиональными тренерами и новейшим оборудованием. Мы предлагаем широкий спектр услуг для достижения ваших фитнес-целей."
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Globe className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle>Локализация</CardTitle>
                    <CardDescription>Настройки языка и региона</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="language">Язык системы</Label>
                    <Select defaultValue="ru">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ru">Русский</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Español</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Часовой пояс</Label>
                    <Select defaultValue="msk">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="msk">Москва (GMT+3)</SelectItem>
                        <SelectItem value="spb">Санкт-Петербург (GMT+3)</SelectItem>
                        <SelectItem value="ekb">Екатеринбург (GMT+5)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Валюта</Label>
                  <Select defaultValue="rub">
                    <SelectTrigger className="w-full md:w-1/2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rub">₽ Российский рубль</SelectItem>
                      <SelectItem value="usd">$ US Dollar</SelectItem>
                      <SelectItem value="eur">€ Euro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Schedule Settings */}
          <TabsContent value="schedule" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <CardTitle>Режим работы</CardTitle>
                    <CardDescription>Настройте часы работы клуба</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="open-time">Время открытия</Label>
                    <Input id="open-time" type="time" defaultValue="06:00" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="close-time">Время закрытия</Label>
                    <Input id="close-time" type="time" defaultValue="23:00" />
                  </div>
                </div>
                <Separator />
                <div className="space-y-4">
                  <Label>Рабочие дни</Label>
                  {[
                    "Понедельник",
                    "Вторник",
                    "Среда",
                    "Четверг",
                    "Пятница",
                    "Суббота",
                    "Воскресенье",
                  ].map((day) => (
                    <div key={day} className="flex items-center justify-between">
                      <span className="text-sm text-zinc-700">{day}</span>
                      <Switch defaultChecked />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Настройки бронирования</CardTitle>
                <CardDescription>Параметры записи на тренировки</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Онлайн-запись</Label>
                    <p className="text-sm text-zinc-500">
                      Разрешить клиентам записываться через сайт
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label htmlFor="advance-booking">
                    Бронирование заранее (дней)
                  </Label>
                  <Input id="advance-booking" type="number" defaultValue="14" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cancel-time">
                    Отмена за (часов до занятия)
                  </Label>
                  <Input id="cancel-time" type="number" defaultValue="2" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Автоподтверждение</Label>
                    <p className="text-sm text-zinc-500">
                      Автоматически подтверждать записи
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Settings */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Bell className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <CardTitle>Email уведомления</CardTitle>
                    <CardDescription>Настройки email-рассылок</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Новые регистрации</Label>
                    <p className="text-sm text-zinc-500">
                      Уведомлять о новых клиентах
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Новые записи</Label>
                    <p className="text-sm text-zinc-500">
                      Уведомлять о новых бронированиях
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Истекающие абонементы</Label>
                    <p className="text-sm text-zinc-500">
                      Напоминания об истекающих подписках
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Платежи</Label>
                    <p className="text-sm text-zinc-500">
                      Уведомления об оплатах
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle>Настройки SMTP</CardTitle>
                    <CardDescription>Конфигурация почтового сервера</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="smtp-host">SMTP Host</Label>
                    <Input id="smtp-host" defaultValue="smtp.gmail.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="smtp-port">SMTP Port</Label>
                    <Input id="smtp-port" defaultValue="587" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="smtp-user">Username</Label>
                    <Input id="smtp-user" defaultValue="notifications@fitclub.pro" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="smtp-pass">Password</Label>
                    <Input id="smtp-pass" type="password" defaultValue="••••••••" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payment Settings */}
          <TabsContent value="payments" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle>Платежные системы</CardTitle>
                    <CardDescription>Настройка методов оплаты</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Банковские карты</Label>
                    <p className="text-sm text-zinc-500">
                      Visa, Mastercard, МИР
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Онлайн-оплата</Label>
                    <p className="text-sm text-zinc-500">
                      Интеграция с платежными шлюзами
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Наличные</Label>
                    <p className="text-sm text-zinc-500">
                      Оплата на ресепшен
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label htmlFor="payment-provider">Платежный провайдер</Label>
                  <Select defaultValue="stripe">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="stripe">Stripe</SelectItem>
                      <SelectItem value="yookassa">ЮKassa</SelectItem>
                      <SelectItem value="paypal">PayPal</SelectItem>
                      <SelectItem value="cloudpayments">CloudPayments</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <CardTitle>Безопасность</CardTitle>
                    <CardDescription>Настройки безопасности системы</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Двухфакторная аутентификация</Label>
                    <p className="text-sm text-zinc-500">
                      Дополнительная защита аккаунта
                    </p>
                  </div>
                  <Switch />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Автовыход</Label>
                    <p className="text-sm text-zinc-500">
                      Выход после периода неактивности
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label htmlFor="session-timeout">
                    Таймаут сессии (минут)
                  </Label>
                  <Input id="session-timeout" type="number" defaultValue="30" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-policy">Политика паролей</Label>
                  <Select defaultValue="strong">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">Базовая (6+ символов)</SelectItem>
                      <SelectItem value="medium">Средняя (8+ символов, цифры)</SelectItem>
                      <SelectItem value="strong">Строгая (12+ символов, спецсимволы)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appearance Settings */}
          <TabsContent value="appearance" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                    <Palette className="w-5 h-5 text-pink-600" />
                  </div>
                  <div>
                    <CardTitle>Внешний вид</CardTitle>
                    <CardDescription>Настройте интерфейс под себя</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="theme">Тема</Label>
                  <Select defaultValue="light">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Светлая</SelectItem>
                      <SelectItem value="dark">Темная</SelectItem>
                      <SelectItem value="auto">Автоматически</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label htmlFor="accent-color">Акцентный цвет</Label>
                  <div className="flex gap-3">
                    <button className="w-12 h-12 rounded-lg bg-purple-600 border-2 border-purple-700" />
                    <button className="w-12 h-12 rounded-lg bg-blue-600 border-2 border-transparent hover:border-blue-700" />
                    <button className="w-12 h-12 rounded-lg bg-green-600 border-2 border-transparent hover:border-green-700" />
                    <button className="w-12 h-12 rounded-lg bg-orange-600 border-2 border-transparent hover:border-orange-700" />
                    <button className="w-12 h-12 rounded-lg bg-pink-600 border-2 border-transparent hover:border-pink-700" />
                  </div>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Анимации</Label>
                    <p className="text-sm text-zinc-500">
                      Включить плавные переходы
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}
