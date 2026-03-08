import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Dumbbell,
  Wallet,
  Bell,
  User,
  Menu,
  X,
  LogOut,
  Home,
} from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";

interface TrainerLayoutProps {
  children: React.ReactNode;
}

export function TrainerLayout({ children }: TrainerLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { icon: LayoutDashboard, label: "Главная", path: "/trainer" },
    { icon: Calendar, label: "Расписание", path: "/trainer/schedule" },
    { icon: Users, label: "Клиенты", path: "/trainer/clients" },
    { icon: Dumbbell, label: "Программы", path: "/trainer/programs" },
    { icon: Wallet, label: "Финансы", path: "/trainer/finance" },
    { icon: Bell, label: "Уведомления", path: "/trainer/notifications", badge: 3 },
    { icon: User, label: "Профиль", path: "/trainer/profile" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white border-r border-zinc-200 px-6 pb-4">
          {/* Logo */}
          <div className="flex h-20 shrink-0 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-zinc-900">FitClub Pro</h1>
                <p className="text-xs text-zinc-500">Кабинет тренера</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => navigate("/")}
              title="На главную"
            >
              <Home className="h-4 w-4 text-zinc-500" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex flex-1 flex-col">
            <ul className="flex flex-1 flex-col gap-y-1">
              {navigationItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`
                        group flex gap-x-3 rounded-xl px-4 py-3 text-sm font-medium transition-all
                        ${
                          isActive
                            ? "bg-blue-50 text-blue-700"
                            : "text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
                        }
                      `}
                    >
                      <Icon
                        className={`h-5 w-5 shrink-0 ${
                          isActive ? "text-blue-700" : "text-zinc-500 group-hover:text-zinc-700"
                        }`}
                      />
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <Badge className="bg-red-500 text-white px-2 py-0.5 text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Trainer Info */}
            <div className="mt-auto pt-4 border-t border-zinc-200">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-50">
                <Avatar>
                  <AvatarImage src="https://images.unsplash.com/photo-1758875568756-37a9c5c1a4f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5lciUyMGNvYWNoaW5nJTIwZ3ltfGVufDF8fHx8MTc3MjcwNDI2OHww&ixlib=rb-4.1.0&q=80&w=1080" />
                  <AvatarFallback>АИ</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zinc-900 truncate">
                    Александр Иванов
                  </p>
                  <p className="text-xs text-zinc-500 truncate">Персональный тренер</p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <LogOut className="h-4 w-4 text-zinc-500" />
                </Button>
              </div>
            </div>
          </nav>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="sticky top-0 z-40 lg:hidden">
        <div className="flex h-16 items-center gap-x-4 border-b border-zinc-200 bg-white px-4 shadow-sm">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-zinc-700"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex-1 flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <Dumbbell className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-zinc-900">FitClub Pro</span>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-zinc-900/80 backdrop-blur-sm lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 w-full max-w-xs bg-white lg:hidden"
            >
              <div className="flex h-16 items-center justify-between px-6 border-b border-zinc-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                    <Dumbbell className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-semibold text-zinc-900">FitClub Pro</span>
                </div>
                <button
                  type="button"
                  className="-m-2.5 p-2.5 text-zinc-700"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="px-4 py-6">
                <ul className="space-y-1">
                  {navigationItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;
                    return (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`
                            group flex gap-x-3 rounded-xl px-4 py-3 text-sm font-medium transition-all
                            ${
                              isActive
                                ? "bg-blue-50 text-blue-700"
                                : "text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
                            }
                          `}
                        >
                          <Icon
                            className={`h-5 w-5 shrink-0 ${
                              isActive ? "text-blue-700" : "text-zinc-500 group-hover:text-zinc-700"
                            }`}
                          />
                          <span className="flex-1">{item.label}</span>
                          {item.badge && (
                            <Badge className="bg-red-500 text-white px-2 py-0.5 text-xs">
                              {item.badge}
                            </Badge>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Mobile Trainer Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-zinc-200 bg-white">
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-50">
                  <Avatar>
                    <AvatarImage src="https://images.unsplash.com/photo-1758875568756-37a9c5c1a4f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwdHJhaW5lciUyMGNvYWNoaW5nJTIwZ3ltfGVufDF8fHx8MTc3MjcwNDI2OHww&ixlib=rb-4.1.0&q=80&w=1080" />
                    <AvatarFallback>АИ</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-zinc-900 truncate">
                      Александр Иванов
                    </p>
                    <p className="text-xs text-zinc-500 truncate">Персональный тренер</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <LogOut className="h-4 w-4 text-zinc-500" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="lg:pl-72">
        <div className="px-4 py-6 sm:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
}