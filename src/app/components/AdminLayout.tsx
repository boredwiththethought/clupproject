import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Calendar,
  BarChart3,
  CreditCard,
  Settings,
  Shield,
  Menu,
  X,
  LogOut,
  Home,
} from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { icon: LayoutDashboard, label: "Главная", path: "/admin" },
    { icon: UserCheck, label: "Тренеры", path: "/admin/trainers" },
    { icon: Users, label: "Клиенты", path: "/admin/clients" },
    { icon: Calendar, label: "Расписание", path: "/admin/schedule" },
    { icon: BarChart3, label: "Аналитика", path: "/admin/analytics" },
    { icon: CreditCard, label: "Абонементы", path: "/admin/plans" },
    { icon: Settings, label: "Настройки", path: "/admin/settings" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white border-r border-zinc-200 px-6 pb-4">
          {/* Logo */}
          <div className="flex h-20 shrink-0 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-zinc-900">FitClub Pro</h1>
                <p className="text-xs text-zinc-500">Админ панель</p>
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
                            ? "bg-purple-50 text-purple-700"
                            : "text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
                        }
                      `}
                    >
                      <Icon
                        className={`h-5 w-5 shrink-0 ${
                          isActive ? "text-purple-700" : "text-zinc-500 group-hover:text-zinc-700"
                        }`}
                      />
                      <span className="flex-1">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Admin Info */}
            <div className="mt-auto pt-4 border-t border-zinc-200">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-50">
                <Avatar>
                  <AvatarImage src="https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcyOTIxNTI2fDA&ixlib=rb-4.1.0&q=80&w=1080" />
                  <AvatarFallback>ЕП</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zinc-900 truncate">
                    Елена Петрова
                  </p>
                  <p className="text-xs text-zinc-500 truncate">Администратор</p>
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
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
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
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white" />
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
                                ? "bg-purple-50 text-purple-700"
                                : "text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
                            }
                          `}
                        >
                          <Icon
                            className={`h-5 w-5 shrink-0 ${
                              isActive ? "text-purple-700" : "text-zinc-500 group-hover:text-zinc-700"
                            }`}
                          />
                          <span className="flex-1">{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Mobile Admin Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-zinc-200 bg-white">
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-50">
                  <Avatar>
                    <AvatarImage src="https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcyOTIxNTI2fDA&ixlib=rb-4.1.0&q=80&w=1080" />
                    <AvatarFallback>ЕП</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-zinc-900 truncate">
                      Елена Петрова
                    </p>
                    <p className="text-xs text-zinc-500 truncate">Администратор</p>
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