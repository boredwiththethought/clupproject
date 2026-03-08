import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Search, Dumbbell, Clock, Target, Edit, Trash2, Copy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const programs = [
  {
    id: 1,
    name: "Программа похудения для начинающих",
    type: "weight-loss",
    level: "beginner",
    duration: "8 недель",
    exercises: 12,
    clients: 8,
    description: "Комплексная программа для снижения веса с акцентом на кардио и функциональные упражнения",
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    name: "Силовая программа для роста массы",
    type: "strength",
    level: "intermediate",
    duration: "12 недель",
    exercises: 18,
    clients: 12,
    description: "Интенсивная силовая программа с прогрессивной нагрузкой для набора мышечной массы",
    image: "https://images.unsplash.com/photo-1689007669034-9ef988d89742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwbWFuJTIwd29ya291dHxlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    name: "Функциональный тренинг",
    type: "functional",
    level: "all",
    duration: "6 недель",
    exercises: 15,
    clients: 15,
    description: "Развитие функциональной силы, координации и выносливости для повседневной активности",
    image: "https://images.unsplash.com/photo-1758798458123-7b4fbcc92c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3JvdXAlMjBjbGFzc3xlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    name: "Кардио и выносливость",
    type: "cardio",
    level: "intermediate",
    duration: "10 недель",
    exercises: 10,
    clients: 6,
    description: "Программа для улучшения сердечно-сосудистой системы и развития выносливости",
    image: "https://images.unsplash.com/photo-1648863397001-cd77a7e98bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwd29tYW4lMjBmaXRuZXNzfGVufDF8fHx8MTc3MjcxMTE3OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 5,
    name: "Продвинутая силовая тренировка",
    type: "strength",
    level: "advanced",
    duration: "16 недель",
    exercises: 24,
    clients: 4,
    description: "Программа для опытных атлетов с фокусом на максимальную силу и мощность",
    image: "https://images.unsplash.com/photo-1689007669034-9ef988d89742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwbWFuJTIwd29ya291dHxlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 6,
    name: "Поддержание формы",
    type: "maintenance",
    level: "all",
    duration: "Постоянно",
    exercises: 8,
    clients: 10,
    description: "Сбалансированная программа для поддержания текущего уровня физической формы",
    image: "https://images.unsplash.com/photo-1758798458123-7b4fbcc92c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwZ3JvdXAlMjBjbGFzc3xlbnwxfHx8fDE3NzI3MTExNzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const exerciseTemplates = [
  { name: "Приседания", sets: "3-4", reps: "10-12", rest: "60 сек" },
  { name: "Жим лёжа", sets: "3-4", reps: "8-10", rest: "90 сек" },
  { name: "Становая тяга", sets: "3", reps: "6-8", rest: "120 сек" },
  { name: "Подтягивания", sets: "3-4", reps: "8-12", rest: "60 сек" },
  { name: "Планка", sets: "3", reps: "30-60 сек", rest: "45 сек" },
];

const typeLabels = {
  "weight-loss": { label: "Похудение", color: "bg-red-100 text-red-700" },
  strength: { label: "Силовая", color: "bg-blue-100 text-blue-700" },
  functional: { label: "Функциональная", color: "bg-purple-100 text-purple-700" },
  cardio: { label: "Кардио", color: "bg-green-100 text-green-700" },
  maintenance: { label: "Поддержание", color: "bg-yellow-100 text-yellow-700" },
};

const levelLabels = {
  beginner: { label: "Начинающий", color: "bg-zinc-100 text-zinc-700" },
  intermediate: { label: "Средний", color: "bg-zinc-100 text-zinc-700" },
  advanced: { label: "Продвинутый", color: "bg-zinc-100 text-zinc-700" },
  all: { label: "Все уровни", color: "bg-zinc-100 text-zinc-700" },
};

export default function TrainingPrograms() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  const filteredPrograms = programs.filter((program) => {
    const matchesSearch = program.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || program.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Программы тренировок</h1>
          <p className="text-zinc-600 mt-2">
            Создавайте и управляйте программами тренировок для ваших клиентов
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Создать программу
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Новая программа тренировок</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Название программы</Label>
                <Input id="name" placeholder="Например: Программа похудения" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Тип программы</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите тип" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weight-loss">Похудение</SelectItem>
                      <SelectItem value="strength">Силовая</SelectItem>
                      <SelectItem value="functional">Функциональная</SelectItem>
                      <SelectItem value="cardio">Кардио</SelectItem>
                      <SelectItem value="maintenance">Поддержание</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="level">Уровень</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите уровень" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Начинающий</SelectItem>
                      <SelectItem value="intermediate">Средний</SelectItem>
                      <SelectItem value="advanced">Продвинутый</SelectItem>
                      <SelectItem value="all">Все уровни</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Длительность</Label>
                <Input id="duration" placeholder="Например: 8 недель" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Описание</Label>
                <Textarea
                  id="description"
                  placeholder="Опишите программу тренировок..."
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label>Упражнения (шаблоны)</Label>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {exerciseTemplates.map((exercise, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 rounded bg-zinc-50">
                      <input type="checkbox" className="rounded" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-zinc-900">{exercise.name}</p>
                        <p className="text-xs text-zinc-600">
                          {exercise.sets} подходов × {exercise.reps} повторений
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Создать программу
              </Button>
            </div>
          </DialogContent>
        </Dialog>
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
                  <p className="text-sm text-zinc-600">Всего программ</p>
                  <p className="text-3xl font-bold text-zinc-900 mt-1">{programs.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Dumbbell className="w-6 h-6 text-blue-600" />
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
                  <p className="text-sm text-zinc-600">Активных клиентов</p>
                  <p className="text-3xl font-bold text-green-600 mt-1">
                    {programs.reduce((sum, p) => sum + p.clients, 0)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-green-600" />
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
                  <p className="text-sm text-zinc-600">Всего упражнений</p>
                  <p className="text-3xl font-bold text-purple-600 mt-1">
                    {programs.reduce((sum, p) => sum + p.exercises, 0)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-purple-600" />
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
            placeholder="Поиск программ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Tabs value={filterType} onValueChange={setFilterType} className="w-full sm:w-auto">
          <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6">
            <TabsTrigger value="all">Все</TabsTrigger>
            <TabsTrigger value="weight-loss">Похудение</TabsTrigger>
            <TabsTrigger value="strength">Силовая</TabsTrigger>
            <TabsTrigger value="functional">Функц.</TabsTrigger>
            <TabsTrigger value="cardio">Кардио</TabsTrigger>
            <TabsTrigger value="maintenance">Поддерж.</TabsTrigger>
          </TabsList>
        </Tabs>
      </motion.div>

      {/* Programs Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPrograms.map((program, index) => {
          const typeInfo = typeLabels[program.type as keyof typeof typeLabels];
          const levelInfo = levelLabels[program.level as keyof typeof levelLabels];

          return (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 flex gap-2">
                    <Badge className={typeInfo.color}>{typeInfo.label}</Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-zinc-900 line-clamp-2">
                        {program.name}
                      </h3>
                      <p className="text-sm text-zinc-600 mt-2 line-clamp-2">
                        {program.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={levelInfo.color}>
                        {levelInfo.label}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div className="text-center p-2 rounded-lg bg-zinc-50">
                        <Clock className="w-4 h-4 text-zinc-500 mx-auto mb-1" />
                        <p className="font-medium text-zinc-900">{program.duration}</p>
                      </div>
                      <div className="text-center p-2 rounded-lg bg-zinc-50">
                        <Dumbbell className="w-4 h-4 text-zinc-500 mx-auto mb-1" />
                        <p className="font-medium text-zinc-900">{program.exercises} упр.</p>
                      </div>
                      <div className="text-center p-2 rounded-lg bg-zinc-50">
                        <Target className="w-4 h-4 text-zinc-500 mx-auto mb-1" />
                        <p className="font-medium text-zinc-900">{program.clients} клиентов</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="w-3 h-3 mr-1" />
                        Редактировать
                      </Button>
                      <Button variant="outline" size="sm">
                        <Copy className="w-3 h-3" />
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
