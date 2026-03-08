import { motion } from "motion/react";
import { Camera, Mail, Phone, MapPin, Award, Clock, Edit2, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { useState } from "react";

const certifications = [
  { id: 1, name: "Сертифицированный персональный тренер", issuer: "ISSA", year: "2022" },
  { id: 2, name: "Специалист по питанию", issuer: "NASM", year: "2023" },
  { id: 3, name: "Тренер по функциональному тренингу", issuer: "CrossFit", year: "2024" },
];

const specializations = [
  "Силовые тренировки",
  "Похудение",
  "Функциональный тренинг",
  "Реабилитация",
  "Спортивное питание",
  "Групповые занятия",
];

const workingHours = [
  { day: "Понедельник", hours: "08:00 - 20:00" },
  { day: "Вторник", hours: "08:00 - 20:00" },
  { day: "Среда", hours: "08:00 - 20:00" },
  { day: "Четверг", hours: "08:00 - 20:00" },
  { day: "Пятница", hours: "08:00 - 18:00" },
  { day: "Суббота", hours: "10:00 - 16:00" },
  { day: "Воскресенье", hours: "Выходной" },
];

export default function TrainerProfile() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Профиль</h1>
          <p className="text-zinc-600 mt-2">Управляйте своей информацией и настройками</p>
        </div>
        <Button
          onClick={() => setIsEditing(!isEditing)}
          className={isEditing ? "bg-green-600 hover:bg-green-700" : ""}
        >
          {isEditing ? (
            <>
              <Save className="w-4 h-4 mr-2" />
              Сохранить
            </>
          ) : (
            <>
              <Edit2 className="w-4 h-4 mr-2" />
              Редактировать
            </>
          )}
        </Button>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <Avatar className="h-32 w-32">
                    <AvatarImage src="https://images.unsplash.com/photo-1758875568756-37a9c5c1a4f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5lciUyMGNvYWNoaW5nJTIwZ3ltfGVufDF8fHx8MTc3MjcwNDI2OHww&ixlib=rb-4.1.0&q=80&w=1080" />
                    <AvatarFallback>АИ</AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button
                      size="icon"
                      className="absolute bottom-0 right-0 rounded-full h-10 w-10 bg-blue-600 hover:bg-blue-700"
                    >
                      <Camera className="w-4 h-4" />
                    </Button>
                  )}
                </div>
                <h2 className="text-xl font-bold text-zinc-900 mt-4">Александр Иванов</h2>
                <p className="text-zinc-600 mt-1">Персональный тренер</p>
                <div className="flex items-center gap-2 mt-3">
                  <Badge className="bg-blue-100 text-blue-700">5 лет опыта</Badge>
                  <Badge className="bg-green-100 text-green-700">Рейтинг 4.9</Badge>
                </div>

                <div className="w-full mt-6 space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-50">
                    <Mail className="w-5 h-5 text-zinc-500" />
                    <div className="text-left flex-1">
                      <p className="text-xs text-zinc-600">Email</p>
                      <p className="text-sm font-medium text-zinc-900">
                        alexandr.ivanov@email.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-50">
                    <Phone className="w-5 h-5 text-zinc-500" />
                    <div className="text-left flex-1">
                      <p className="text-xs text-zinc-600">Телефон</p>
                      <p className="text-sm font-medium text-zinc-900">+7 (999) 123-45-67</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-zinc-50">
                    <MapPin className="w-5 h-5 text-zinc-500" />
                    <div className="text-left flex-1">
                      <p className="text-xs text-zinc-600">Локация</p>
                      <p className="text-sm font-medium text-zinc-900">Москва, Россия</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Tabs defaultValue="info" className="space-y-6">
            <TabsList>
              <TabsTrigger value="info">Информация</TabsTrigger>
              <TabsTrigger value="schedule">Расписание</TabsTrigger>
              <TabsTrigger value="certifications">Сертификаты</TabsTrigger>
            </TabsList>

            <TabsContent value="info" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Основная информация</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Имя</Label>
                      <Input
                        id="firstName"
                        defaultValue="Александр"
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Фамилия</Label>
                      <Input id="lastName" defaultValue="Иванов" disabled={!isEditing} />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        defaultValue="alexandr.ivanov@email.com"
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Телефон</Label>
                      <Input
                        id="phone"
                        defaultValue="+7 (999) 123-45-67"
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">О себе</Label>
                    <Textarea
                      id="bio"
                      rows={4}
                      defaultValue="Профессиональный тренер с 5-летним опытом работы. Специализируюсь на силовых тренировках, функциональном тренинге и работе с клиентами, стремящимися к похудению. Имею сертификаты ISSA и NASM. Помог более 100 клиентам достичь их фитнес-целей."
                      disabled={!isEditing}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-purple-600" />
                    Специализации
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {specializations.map((spec, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-blue-50 text-blue-700"
                      >
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="schedule" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    Рабочие часы
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {workingHours.map((schedule, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg bg-zinc-50"
                      >
                        <span className="font-medium text-zinc-900">{schedule.day}</span>
                        <span className="text-zinc-600">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Настройки доступности</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="sessionDuration">Длительность занятия (мин)</Label>
                    <Input
                      id="sessionDuration"
                      type="number"
                      defaultValue="60"
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="breakTime">Перерыв между занятиями (мин)</Label>
                    <Input
                      id="breakTime"
                      type="number"
                      defaultValue="15"
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxClients">Максимум клиентов в день</Label>
                    <Input
                      id="maxClients"
                      type="number"
                      defaultValue="8"
                      disabled={!isEditing}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="certifications" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-yellow-600" />
                      Сертификаты и квалификация
                    </CardTitle>
                    {isEditing && (
                      <Button size="sm" variant="outline">
                        Добавить сертификат
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {certifications.map((cert) => (
                      <div
                        key={cert.id}
                        className="p-4 rounded-lg border-2 border-zinc-200 hover:border-blue-300 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-zinc-900">{cert.name}</h4>
                            <p className="text-sm text-zinc-600 mt-1">
                              Выдан: {cert.issuer} • {cert.year}
                            </p>
                          </div>
                          <Badge className="bg-green-100 text-green-700">
                            Подтверждено
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Образование</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-zinc-50">
                      <h4 className="font-semibold text-zinc-900">
                        Российский государственный университет физической культуры
                      </h4>
                      <p className="text-sm text-zinc-600 mt-1">
                        Бакалавр • Физическая культура и спорт • 2017-2021
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
