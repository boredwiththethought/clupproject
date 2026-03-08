import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Shield, Dumbbell, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 100,
    },
  },
};

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-50 flex items-center justify-center p-4"
      style={{
        backgroundImage: `url("https://images.unsplash.com/photo-1761971975769-97e598bf526b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwY2x1YiUyMGludGVyaW9yJTIwbW9kZXJuJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3MjkyMTUyMnww&ixlib=rb-4.1.0&q=80&w=1080")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-white/90 backdrop-blur-sm" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-5xl"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Dumbbell className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-zinc-900 mb-3">FitClub Pro</h1>
          <p className="text-xl text-zinc-600">
            Система управления фитнес-клубом
          </p>
        </motion.div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Admin Card */}
          <motion.div variants={itemVariants}>
            <Card className="overflow-hidden border-2 border-transparent hover:border-purple-200 transition-all hover:shadow-2xl group">
              <div className="bg-gradient-to-br from-purple-600 to-purple-700 p-8 text-white">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
                  <Shield className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold mb-2">Администратор</h2>
                <p className="text-purple-100">
                  Полный контроль над фитнес-клубом
                </p>
              </div>
              <CardContent className="p-8">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-purple-600" />
                    </div>
                    <span className="text-zinc-700">Управление тренерами и персоналом</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-purple-600" />
                    </div>
                    <span className="text-zinc-700">Контроль всех клиентов и абонементов</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-purple-600" />
                    </div>
                    <span className="text-zinc-700">Расширенная аналитика и отчеты</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-purple-600" />
                    </div>
                    <span className="text-zinc-700">Настройки системы и тарифов</span>
                  </li>
                </ul>
                <Button
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white group-hover:shadow-lg transition-all"
                  size="lg"
                  onClick={() => navigate("/admin")}
                >
                  Войти как администратор
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Trainer Card */}
          <motion.div variants={itemVariants}>
            <Card className="overflow-hidden border-2 border-transparent hover:border-blue-200 transition-all hover:shadow-2xl group">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 text-white">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
                  <Dumbbell className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold mb-2">Тренер</h2>
                <p className="text-blue-100">
                  Работа с клиентами и тренировками
                </p>
              </div>
              <CardContent className="p-8">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-blue-600" />
                    </div>
                    <span className="text-zinc-700">Управление своими клиентами</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-blue-600" />
                    </div>
                    <span className="text-zinc-700">Расписание и календарь тренировок</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-blue-600" />
                    </div>
                    <span className="text-zinc-700">Программы тренировок для клиентов</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-blue-600" />
                    </div>
                    <span className="text-zinc-700">Личная статистика и доход</span>
                  </li>
                </ul>
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white group-hover:shadow-lg transition-all"
                  size="lg"
                  onClick={() => navigate("/trainer")}
                >
                  Войти как тренер
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div variants={itemVariants} className="text-center mt-12">
          <p className="text-sm text-zinc-500">
            © 2026 FitClub Pro. Все права защищены.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
