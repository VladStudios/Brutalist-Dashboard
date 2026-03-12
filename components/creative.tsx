"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Award,
  Bell,
  BookOpen,
  Bookmark,
  Brush,
  Camera,
  ChevronDown,
  Cloud,
  Code,
  Crown,
  Download,
  FileText,
  Grid,
  Heart,
  Home,
  ImageIcon,
  Layers,
  LayoutGrid,
  Lightbulb,
  Menu,
  MessageSquare,
  Palette,
  PanelLeft,
  Play,
  Plus,
  Search,
  Settings,
  Share2,
  Sparkles,
  Star,
  Trash,
  TrendingUp,
  Users,
  Video,
  Wand2,
  Clock,
  Eye,
  Archive,
  ArrowUpDown,
  MoreHorizontal,
  Type,
  CuboidIcon,
  X,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

// Sample data for apps - using neon green cyberpunk theme
const apps = [
  {
    name: "PIXEL_MASTER",
    icon: <ImageIcon className="text-primary" />,
    description: "Advanced image editing and composition",
    category: "Creative",
    recent: true,
    new: false,
    progress: 100,
  },
  {
    name: "VECTOR_PRO",
    icon: <Brush className="text-primary" />,
    description: "Professional vector graphics creation",
    category: "Creative",
    recent: true,
    new: false,
    progress: 100,
  },
  {
    name: "VIDEO_STUDIO",
    icon: <Video className="text-primary" />,
    description: "Cinematic video editing and production",
    category: "Video",
    recent: true,
    new: false,
    progress: 100,
  },
  {
    name: "MOTION_FX",
    icon: <Sparkles className="text-cyan-400" />,
    description: "Stunning visual effects and animations",
    category: "Video",
    recent: false,
    new: false,
    progress: 100,
  },
  {
    name: "PAGE_CRAFT",
    icon: <Layers className="text-primary" />,
    description: "Professional page design and layout",
    category: "Creative",
    recent: false,
    new: false,
    progress: 100,
  },
  {
    name: "UX_FLOW",
    icon: <LayoutGrid className="text-cyan-400" />,
    description: "Intuitive user experience design",
    category: "Design",
    recent: false,
    new: true,
    progress: 85,
  },
  {
    name: "PHOTO_LAB",
    icon: <Camera className="text-primary" />,
    description: "Advanced photo editing and organization",
    category: "Photography",
    recent: false,
    new: false,
    progress: 100,
  },
  {
    name: "DOC_MASTER",
    icon: <FileText className="text-cyan-400" />,
    description: "Document editing and management",
    category: "Document",
    recent: false,
    new: false,
    progress: 100,
  },
  {
    name: "WEB_CANVAS",
    icon: <Code className="text-primary" />,
    description: "Web design and development",
    category: "Web",
    recent: false,
    new: true,
    progress: 70,
  },
  {
    name: "3D_STUDIO",
    icon: <CuboidIcon className="text-cyan-400" />,
    description: "3D modeling and rendering",
    category: "3D",
    recent: false,
    new: true,
    progress: 60,
  },
  {
    name: "FONT_FORGE",
    icon: <Type className="text-primary" />,
    description: "Typography and font creation",
    category: "Typography",
    recent: false,
    new: false,
    progress: 100,
  },
  {
    name: "COLOR_PALETTE",
    icon: <Palette className="text-cyan-400" />,
    description: "Color scheme creation and management",
    category: "Design",
    recent: false,
    new: false,
    progress: 100,
  },
]

// Sample data for recent files
const recentFiles = [
  {
    name: "brand_redesign.pxm",
    app: "PIXEL_MASTER",
    modified: "2 hours ago",
    icon: <ImageIcon className="text-primary" />,
    shared: true,
    size: "24.5 MB",
    collaborators: 3,
  },
  {
    name: "company_logo.vec",
    app: "VECTOR_PRO",
    modified: "Yesterday",
    icon: <Brush className="text-primary" />,
    shared: true,
    size: "8.2 MB",
    collaborators: 2,
  },
  {
    name: "product_launch.vid",
    app: "VIDEO_STUDIO",
    modified: "3 days ago",
    icon: <Video className="text-cyan-400" />,
    shared: false,
    size: "1.2 GB",
    collaborators: 0,
  },
  {
    name: "ui_animation.mfx",
    app: "MOTION_FX",
    modified: "Last week",
    icon: <Sparkles className="text-primary" />,
    shared: true,
    size: "345 MB",
    collaborators: 4,
  },
  {
    name: "magazine_layout.pgc",
    app: "PAGE_CRAFT",
    modified: "2 weeks ago",
    icon: <Layers className="text-cyan-400" />,
    shared: false,
    size: "42.8 MB",
    collaborators: 0,
  },
  {
    name: "mobile_app.uxf",
    app: "UX_FLOW",
    modified: "3 weeks ago",
    icon: <LayoutGrid className="text-primary" />,
    shared: true,
    size: "18.3 MB",
    collaborators: 5,
  },
  {
    name: "product_photo.phl",
    app: "PHOTO_LAB",
    modified: "Last month",
    icon: <Camera className="text-cyan-400" />,
    shared: false,
    size: "156 MB",
    collaborators: 0,
  },
]

// Sample data for projects
const projects = [
  {
    name: "Website Redesign",
    description: "Complete overhaul of company website",
    progress: 75,
    dueDate: "June 15, 2025",
    members: 4,
    files: 23,
  },
  {
    name: "Mobile App Launch",
    description: "Design and assets for new mobile application",
    progress: 60,
    dueDate: "July 30, 2025",
    members: 6,
    files: 42,
  },
  {
    name: "Brand Identity",
    description: "New brand guidelines and assets",
    progress: 90,
    dueDate: "May 25, 2025",
    members: 3,
    files: 18,
  },
  {
    name: "Marketing Campaign",
    description: "Summer promotion materials",
    progress: 40,
    dueDate: "August 10, 2025",
    members: 5,
    files: 31,
  },
]

// Sample data for tutorials
const tutorials = [
  {
    title: "Mastering Digital Illustration",
    description: "Learn advanced techniques for creating stunning digital art",
    duration: "1h 45m",
    level: "Advanced",
    instructor: "Sarah Chen",
    category: "Illustration",
    views: "24K",
  },
  {
    title: "UI/UX Design Fundamentals",
    description: "Essential principles for creating intuitive user interfaces",
    duration: "2h 20m",
    level: "Intermediate",
    instructor: "Michael Rodriguez",
    category: "Design",
    views: "56K",
  },
  {
    title: "Video Editing Masterclass",
    description: "Professional techniques for cinematic video editing",
    duration: "3h 10m",
    level: "Advanced",
    instructor: "James Wilson",
    category: "Video",
    views: "32K",
  },
  {
    title: "Typography Essentials",
    description: "Create beautiful and effective typography for any project",
    duration: "1h 30m",
    level: "Beginner",
    instructor: "Emma Thompson",
    category: "Typography",
    views: "18K",
  },
  {
    title: "Color Theory for Designers",
    description: "Understanding color relationships and psychology",
    duration: "2h 05m",
    level: "Intermediate",
    instructor: "David Kim",
    category: "Design",
    views: "41K",
  },
]

// Sample data for community posts
const communityPosts = [
  {
    title: "Minimalist Logo Design",
    author: "Alex Morgan",
    likes: 342,
    comments: 28,
    image: "/placeholder.svg?height=300&width=400",
    time: "2 days ago",
  },
  {
    title: "3D Character Concept",
    author: "Priya Sharma",
    likes: 518,
    comments: 47,
    image: "/placeholder.svg?height=300&width=400",
    time: "1 week ago",
  },
  {
    title: "UI Dashboard Redesign",
    author: "Thomas Wright",
    likes: 276,
    comments: 32,
    image: "/placeholder.svg?height=300&width=400",
    time: "3 days ago",
  },
  {
    title: "Product Photography Setup",
    author: "Olivia Chen",
    likes: 189,
    comments: 15,
    image: "/placeholder.svg?height=300&width=400",
    time: "5 days ago",
  },
]

// Sample data for sidebar navigation
const sidebarItems = [
  {
    title: "Home",
    icon: <Home />,
    isActive: true,
  },
  {
    title: "Apps",
    icon: <Grid />,
    badge: "2",
    items: [
      { title: "All Apps", url: "#" },
      { title: "Recent", url: "#" },
      { title: "Updates", url: "#", badge: "2" },
      { title: "Installed", url: "#" },
    ],
  },
  {
    title: "Files",
    icon: <FileText />,
    items: [
      { title: "Recent", url: "#" },
      { title: "Shared with me", url: "#", badge: "3" },
      { title: "Favorites", url: "#" },
      { title: "Trash", url: "#" },
    ],
  },
  {
    title: "Projects",
    icon: <Layers />,
    badge: "4",
    items: [
      { title: "Active Projects", url: "#", badge: "4" },
      { title: "Archived", url: "#" },
      { title: "Templates", url: "#" },
    ],
  },
  {
    title: "Learn",
    icon: <BookOpen />,
    items: [
      { title: "Tutorials", url: "#" },
      { title: "Courses", url: "#" },
      { title: "Webinars", url: "#" },
      { title: "Resources", url: "#" },
    ],
  },
  {
    title: "Community",
    icon: <Users />,
    items: [
      { title: "Explore", url: "#" },
      { title: "Following", url: "#" },
      { title: "Challenges", url: "#" },
      { title: "Events", url: "#" },
    ],
  },
  {
    title: "Resources",
    icon: <Bookmark />,
    items: [
      { title: "Stock Photos", url: "#" },
      { title: "Fonts", url: "#" },
      { title: "Icons", url: "#" },
      { title: "Templates", url: "#" },
    ],
  },
]

export function DesignaliCreative() {
  const [progress, setProgress] = useState(0)
  const [notifications, setNotifications] = useState(5)
  const [activeTab, setActiveTab] = useState("home")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})

  // Simulate progress loading
  useEffect(() => {
    const timer = setTimeout(() => setProgress(100), 1000)
    return () => clearTimeout(timer)
  }, [])

  const toggleExpanded = (title: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background cyber-grid">
      {/* Cyberpunk scanline overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 scanline opacity-50" />
      
      {/* Animated neon gradient background */}
      <motion.div
        className="absolute inset-0 -z-10 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 50% 50%, rgba(0, 255, 0, 0.15) 0%, rgba(0, 100, 0, 0.1) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 30% 70%, rgba(0, 255, 0, 0.2) 0%, rgba(0, 50, 0, 0.1) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 70% 30%, rgba(0, 200, 100, 0.15) 0%, rgba(0, 80, 40, 0.1) 50%, rgba(0, 0, 0, 0) 100%)",
            "radial-gradient(circle at 50% 50%, rgba(0, 255, 0, 0.15) 0%, rgba(0, 100, 0, 0.1) 50%, rgba(0, 0, 0, 0) 100%)",
          ],
        }}
        transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar - Mobile */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform bg-cyber-dark transition-transform duration-300 ease-in-out md:hidden",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col border-r border-primary/20">
          <div className="flex items-center justify-between p-4 border-b border-primary/20">
            <div className="flex items-center gap-3">
              <div className="flex aspect-square size-10 items-center justify-center border-2 border-primary bg-background text-primary">
                <Wand2 className="size-5" />
              </div>
              <div>
                <h2 className="font-mono font-bold text-primary tracking-wider">DESIGNALI</h2>
                <p className="text-xs text-muted-foreground font-mono">// CREATIVE_SUITE</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10" onClick={() => setMobileMenuOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="px-3 py-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-primary/50" />
              <Input type="search" placeholder="SEARCH_" className="w-full border-primary/30 bg-background pl-9 pr-4 py-2 font-mono text-sm focus:border-primary focus:ring-primary" />
            </div>
          </div>

          <ScrollArea className="flex-1 px-3 py-2">
            <div className="space-y-1">
              {sidebarItems.map((item) => (
                <div key={item.title} className="mb-1">
                  <button
                    className={cn(
                      "flex w-full items-center justify-between px-3 py-2 text-sm font-mono uppercase tracking-wide transition-colors",
                      item.isActive ? "bg-primary/10 text-primary border-l-2 border-primary" : "hover:bg-primary/5 hover:text-primary",
                    )}
                    onClick={() => item.items && toggleExpanded(item.title)}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span>{item.title}</span>
                    </div>
                    {item.badge && (
                      <Badge variant="outline" className="ml-auto border-primary/50 text-primary px-2 py-0.5 text-xs font-mono">
                        {item.badge}
                      </Badge>
                    )}
                    {item.items && (
                      <ChevronDown
                        className={cn(
                          "ml-2 h-4 w-4 transition-transform",
                          expandedItems[item.title] ? "rotate-180" : "",
                        )}
                      />
                    )}
                  </button>

                  {item.items && expandedItems[item.title] && (
                    <div className="mt-1 ml-6 space-y-1 border-l border-primary/30 pl-3">
                      {item.items.map((subItem) => (
                        <a
                          key={subItem.title}
                          href={subItem.url}
                          className="flex items-center justify-between px-3 py-2 text-sm font-mono hover:bg-primary/5 hover:text-primary transition-colors"
                        >
                          {subItem.title}
                          {subItem.badge && (
                            <Badge variant="outline" className="ml-auto border-primary/50 text-primary px-2 py-0.5 text-xs font-mono">
                              {subItem.badge}
                            </Badge>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="border-t border-primary/20 p-3">
            <div className="space-y-1">
              <button className="flex w-full items-center gap-3 px-3 py-2 text-sm font-mono uppercase hover:bg-primary/5 hover:text-primary transition-colors">
                <Settings className="h-5 w-5" />
                <span>SETTINGS</span>
              </button>
              <button className="flex w-full items-center justify-between px-3 py-2 text-sm font-mono hover:bg-primary/5 transition-colors">
                <div className="flex items-center gap-3">
                  <Avatar className="h-6 w-6 border border-primary">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
                    <AvatarFallback className="bg-primary/20 text-primary text-xs">JD</AvatarFallback>
                  </Avatar>
                  <span className="text-foreground">JOHN_DOE</span>
                </div>
                <Badge variant="outline" className="ml-auto border-primary text-primary">
                  PRO
                </Badge>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar - Desktop */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden w-64 transform border-r border-primary/20 bg-cyber-dark transition-transform duration-300 ease-in-out md:block",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="p-4 border-b border-primary/20">
            <div className="flex items-center gap-3">
              <div className="flex aspect-square size-10 items-center justify-center border-2 border-primary bg-background text-primary">
                <Wand2 className="size-5" />
              </div>
              <div>
                <h2 className="font-mono font-bold text-primary tracking-wider">DESIGNALI</h2>
                <p className="text-xs text-muted-foreground font-mono">// CREATIVE_SUITE</p>
              </div>
            </div>
          </div>

          <div className="px-3 py-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-primary/50" />
              <Input type="search" placeholder="SEARCH_" className="w-full border-primary/30 bg-background pl-9 pr-4 py-2 font-mono text-sm focus:border-primary focus:ring-primary" />
            </div>
          </div>

          <ScrollArea className="flex-1 px-3 py-2">
            <div className="space-y-1">
              {sidebarItems.map((item) => (
                <div key={item.title} className="mb-1">
                  <button
                    className={cn(
                      "flex w-full items-center justify-between px-3 py-2 text-sm font-mono uppercase tracking-wide transition-colors",
                      item.isActive ? "bg-primary/10 text-primary border-l-2 border-primary" : "hover:bg-primary/5 hover:text-primary",
                    )}
                    onClick={() => item.items && toggleExpanded(item.title)}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span>{item.title}</span>
                    </div>
                    {item.badge && (
                      <Badge variant="outline" className="ml-auto border-primary/50 text-primary px-2 py-0.5 text-xs font-mono">
                        {item.badge}
                      </Badge>
                    )}
                    {item.items && (
                      <ChevronDown
                        className={cn(
                          "ml-2 h-4 w-4 transition-transform",
                          expandedItems[item.title] ? "rotate-180" : "",
                        )}
                      />
                    )}
                  </button>

                  {item.items && expandedItems[item.title] && (
                    <div className="mt-1 ml-6 space-y-1 border-l border-primary/30 pl-3">
                      {item.items.map((subItem) => (
                        <a
                          key={subItem.title}
                          href={subItem.url}
                          className="flex items-center justify-between px-3 py-2 text-sm font-mono hover:bg-primary/5 hover:text-primary transition-colors"
                        >
                          {subItem.title}
                          {subItem.badge && (
                            <Badge variant="outline" className="ml-auto border-primary/50 text-primary px-2 py-0.5 text-xs font-mono">
                              {subItem.badge}
                            </Badge>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="border-t border-primary/20 p-3">
            <div className="space-y-1">
              <button className="flex w-full items-center gap-3 px-3 py-2 text-sm font-mono uppercase hover:bg-primary/5 hover:text-primary transition-colors">
                <Settings className="h-5 w-5" />
                <span>SETTINGS</span>
              </button>
              <button className="flex w-full items-center justify-between px-3 py-2 text-sm font-mono hover:bg-primary/5 transition-colors">
                <div className="flex items-center gap-3">
                  <Avatar className="h-6 w-6 border border-primary">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
                    <AvatarFallback className="bg-primary/20 text-primary text-xs">JD</AvatarFallback>
                  </Avatar>
                  <span className="text-foreground">JOHN_DOE</span>
                </div>
                <Badge variant="outline" className="ml-auto border-primary text-primary">
                  PRO
                </Badge>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={cn("min-h-screen transition-all duration-300 ease-in-out", sidebarOpen ? "md:pl-64" : "md:pl-0")}>
        <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-primary/20 bg-cyber-dark/95 px-4 backdrop-blur">
          <Button variant="ghost" size="icon" className="md:hidden text-primary hover:bg-primary/10" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden md:flex text-primary hover:bg-primary/10" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <PanelLeft className="h-5 w-5" />
          </Button>
          <div className="flex flex-1 items-center justify-between">
            <h1 className="text-xl font-mono font-bold tracking-wider text-primary">DESIGNALI_CREATIVE</h1>
            <div className="flex items-center gap-3">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-foreground hover:text-primary hover:bg-primary/10">
                      <Cloud className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent className="bg-cyber-dark border-primary/50 text-primary font-mono">CLOUD_STORAGE</TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-foreground hover:text-primary hover:bg-primary/10">
                      <MessageSquare className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent className="bg-cyber-dark border-primary/50 text-primary font-mono">MESSAGES</TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative text-foreground hover:text-primary hover:bg-primary/10">
                      <Bell className="h-5 w-5" />
                      {notifications > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center bg-primary text-primary-foreground text-xs font-mono">
                          {notifications}
                        </span>
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent className="bg-cyber-dark border-primary/50 text-primary font-mono">NOTIFICATIONS</TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <Avatar className="h-9 w-9 border-2 border-primary">
                <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                <AvatarFallback className="bg-primary/20 text-primary font-mono">JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6">
          <Tabs defaultValue="home" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <TabsList className="grid w-full max-w-[600px] grid-cols-5 border border-primary/30 bg-cyber-dark p-1">
                <TabsTrigger value="home" className="font-mono uppercase text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  HOME
                </TabsTrigger>
                <TabsTrigger value="apps" className="font-mono uppercase text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  APPS
                </TabsTrigger>
                <TabsTrigger value="files" className="font-mono uppercase text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  FILES
                </TabsTrigger>
                <TabsTrigger value="projects" className="font-mono uppercase text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  PROJECTS
                </TabsTrigger>
                <TabsTrigger value="learn" className="font-mono uppercase text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  LEARN
                </TabsTrigger>
              </TabsList>
              <div className="hidden md:flex gap-2">
                <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                  <Download className="mr-2 h-4 w-4" />
                  INSTALL_APP
                </Button>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/80 font-mono uppercase text-xs">
                  <Plus className="mr-2 h-4 w-4" />
                  NEW_PROJECT
                </Button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <TabsContent value="home" className="space-y-8 mt-0">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden border-2 border-primary bg-cyber-dark p-8 text-foreground relative"
                    >
                      {/* Cyber corner accents */}
                      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary" />
                      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary" />
                      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary" />
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary" />
                      
                      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-4">
                          <Badge className="bg-primary/20 text-primary border border-primary font-mono">// PREMIUM_ACCESS</Badge>
                          <h2 className="text-3xl font-mono font-bold text-primary tracking-wider">WELCOME_TO_DESIGNALI</h2>
                          <p className="max-w-[600px] text-muted-foreground font-mono">
                            {'>'} Unleash your creativity with our comprehensive suite of professional design tools and resources.
                          </p>
                          <div className="flex flex-wrap gap-3">
                            <Button className="bg-primary text-primary-foreground hover:bg-primary/80 font-mono uppercase">
                              EXPLORE_PLANS
                            </Button>
                            <Button
                              variant="outline"
                              className="border-primary text-primary hover:bg-primary/10 font-mono uppercase"
                            >
                              TAKE_TOUR
                            </Button>
                          </div>
                        </div>
                        <div className="hidden lg:block">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 50, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                            className="relative h-40 w-40"
                          >
                            <div className="absolute inset-0 border-2 border-primary/30 bg-primary/5" />
                            <div className="absolute inset-4 border border-primary/50 bg-primary/10" />
                            <div className="absolute inset-8 border border-primary/70 bg-primary/15" />
                            <div className="absolute inset-12 border border-primary bg-primary/20" />
                            <div className="absolute inset-16 bg-primary/30" />
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  </section>

                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// RECENT_APPS</h2>
                      <Button variant="ghost" className="text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                        VIEW_ALL
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {apps
                        .filter((app) => app.recent)
                        .map((app) => (
                          <motion.div key={app.name} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                            <Card className="overflow-hidden border border-primary/30 bg-cyber-dark hover:border-primary transition-all duration-300">
                              <CardHeader className="pb-2">
                                <div className="flex items-center justify-between">
                                  <div className="flex h-12 w-12 items-center justify-center border border-primary/50 bg-background">
                                    {app.icon}
                                  </div>
                                  <Button variant="ghost" size="icon" className="h-8 w-8 text-primary/50 hover:text-primary hover:bg-primary/10">
                                    <Star className="h-4 w-4" />
                                  </Button>
                                </div>
                              </CardHeader>
                              <CardContent className="pb-2">
                                <CardTitle className="text-lg font-mono text-foreground">{app.name}</CardTitle>
                                <CardDescription className="font-mono text-xs">{app.description}</CardDescription>
                              </CardContent>
                              <CardFooter>
                                <Button variant="secondary" className="w-full bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground font-mono uppercase text-xs">
                                  LAUNCH
                                </Button>
                              </CardFooter>
                            </Card>
                          </motion.div>
                        ))}
                    </div>
                  </section>

                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <section className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// RECENT_FILES</h2>
                        <Button variant="ghost" className="text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                          VIEW_ALL
                        </Button>
                      </div>
                      <div className="border border-primary/30 bg-cyber-dark">
                        <div className="grid grid-cols-1 divide-y divide-primary/20">
                          {recentFiles.slice(0, 4).map((file) => (
                            <motion.div
                              key={file.name}
                              whileHover={{ backgroundColor: "rgba(0,255,0,0.05)" }}
                              className="flex items-center justify-between p-4 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center border border-primary/50 bg-background">
                                  {file.icon}
                                </div>
                                <div>
                                  <p className="font-mono text-foreground">{file.name}</p>
                                  <p className="text-sm text-muted-foreground font-mono text-xs">
                                    {file.app} | {file.modified}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {file.shared && (
                                  <Badge variant="outline" className="border-primary/50 text-primary font-mono text-xs">
                                    <Users className="mr-1 h-3 w-3" />
                                    {file.collaborators}
                                  </Badge>
                                )}
                                <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 font-mono text-xs">
                                  OPEN
                                </Button>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>

                    <section className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// ACTIVE_PROJECTS</h2>
                        <Button variant="ghost" className="text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                          VIEW_ALL
                        </Button>
                      </div>
                      <div className="border border-primary/30 bg-cyber-dark">
                        <div className="grid grid-cols-1 divide-y divide-primary/20">
                          {projects.slice(0, 3).map((project) => (
                            <motion.div
                              key={project.name}
                              whileHover={{ backgroundColor: "rgba(0,255,0,0.05)" }}
                              className="p-4 transition-colors"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <h3 className="font-mono text-foreground">{project.name}</h3>
                                <Badge variant="outline" className="border-cyan-400/50 text-cyan-400 font-mono text-xs">
                                  DUE: {project.dueDate}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground font-mono text-xs mb-3">{project.description}</p>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm font-mono">
                                  <span className="text-muted-foreground">PROGRESS</span>
                                  <span className="text-primary">{project.progress}%</span>
                                </div>
                                <div className="h-2 bg-background border border-primary/30">
                                  <div 
                                    className="h-full bg-primary transition-all duration-500"
                                    style={{ width: `${project.progress}%` }}
                                  />
                                </div>
                              </div>
                              <div className="flex items-center justify-between mt-3 text-sm text-muted-foreground font-mono text-xs">
                                <div className="flex items-center">
                                  <Users className="mr-1 h-4 w-4 text-primary" />
                                  {project.members} MEMBERS
                                </div>
                                <div className="flex items-center">
                                  <FileText className="mr-1 h-4 w-4 text-primary" />
                                  {project.files} FILES
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>
                  </div>

                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// COMMUNITY_FEED</h2>
                      <Button variant="ghost" className="text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                        EXPLORE
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {communityPosts.map((post) => (
                        <motion.div key={post.title} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                          <Card className="overflow-hidden border border-primary/30 bg-cyber-dark hover:border-primary transition-colors">
                            <div className="aspect-[4/3] overflow-hidden bg-background border-b border-primary/20">
                              <img
                                src={post.image || "/placeholder.svg"}
                                alt={post.title}
                                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105 opacity-80 hover:opacity-100"
                              />
                            </div>
                            <CardContent className="p-4">
                              <h3 className="font-mono text-foreground">{post.title}</h3>
                              <p className="text-sm text-muted-foreground font-mono text-xs">by {post.author}</p>
                              <div className="mt-2 flex items-center justify-between text-sm font-mono">
                                <div className="flex items-center gap-2">
                                  <Heart className="h-4 w-4 text-primary" />
                                  <span className="text-primary">{post.likes}</span>
                                  <MessageSquare className="ml-2 h-4 w-4 text-cyan-400" />
                                  <span className="text-cyan-400">{post.comments}</span>
                                </div>
                                <span className="text-muted-foreground text-xs">{post.time}</span>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </section>
                </TabsContent>

                <TabsContent value="apps" className="space-y-8 mt-0">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden border-2 border-cyan-400 bg-cyber-dark p-8 text-foreground relative"
                    >
                      {/* Cyber corner accents */}
                      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400" />
                      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400" />
                      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400" />
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400" />
                      
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-mono font-bold text-cyan-400 tracking-wider">CREATIVE_APPS_COLLECTION</h2>
                          <p className="max-w-[600px] text-muted-foreground font-mono">
                            {'>'} Discover our full suite of professional design and creative applications.
                          </p>
                        </div>
                        <Button className="w-fit bg-cyan-400 text-black hover:bg-cyan-300 font-mono uppercase">
                          <Download className="mr-2 h-4 w-4" />
                          INSTALL_DESKTOP
                        </Button>
                      </div>
                    </motion.div>
                  </section>

                  <div className="flex flex-wrap gap-3 mb-6">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                      ALL_CATEGORIES
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      CREATIVE
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      VIDEO
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      WEB
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      3D
                    </Button>
                    <div className="flex-1"></div>
                    <div className="relative w-full md:w-auto mt-3 md:mt-0">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-primary/50" />
                      <Input
                        type="search"
                        placeholder="SEARCH_APPS_"
                        className="w-full border-primary/30 bg-background pl-9 md:w-[200px] font-mono text-sm focus:border-primary"
                      />
                    </div>
                  </div>

                  <section className="space-y-4">
                    <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// NEW_RELEASES</h2>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {apps
                        .filter((app) => app.new)
                        .map((app) => (
                          <motion.div key={app.name} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                            <Card className="overflow-hidden border border-primary/30 bg-cyber-dark hover:border-primary transition-all duration-300">
                              <CardHeader className="pb-2">
                                <div className="flex items-center justify-between">
                                  <div className="flex h-12 w-12 items-center justify-center border border-primary/50 bg-background">
                                    {app.icon}
                                  </div>
                                  <Badge className="bg-primary text-primary-foreground font-mono text-xs">NEW</Badge>
                                </div>
                              </CardHeader>
                              <CardContent className="pb-2">
                                <CardTitle className="text-lg font-mono text-foreground">{app.name}</CardTitle>
                                <CardDescription className="font-mono text-xs">{app.description}</CardDescription>
                                <div className="mt-2">
                                  <div className="flex items-center justify-between text-sm font-mono">
                                    <span className="text-muted-foreground text-xs">INSTALL</span>
                                    <span className="text-primary">{app.progress}%</span>
                                  </div>
                                  <div className="h-2 mt-1 bg-background border border-primary/30">
                                    <div 
                                      className="h-full bg-primary transition-all duration-500"
                                      style={{ width: `${app.progress}%` }}
                                    />
                                  </div>
                                </div>
                              </CardContent>
                              <CardFooter>
                                <Button variant="secondary" className="w-full bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground font-mono uppercase text-xs">
                                  {app.progress < 100 ? "CONTINUE" : "LAUNCH"}
                                </Button>
                              </CardFooter>
                            </Card>
                          </motion.div>
                        ))}
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// ALL_APPS</h2>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {apps.map((app) => (
                        <motion.div key={app.name} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                          <Card className="overflow-hidden border border-primary/30 bg-cyber-dark hover:border-primary transition-all duration-300">
                            <CardHeader className="pb-2">
                              <div className="flex items-center justify-between">
                                <div className="flex h-12 w-12 items-center justify-center border border-primary/50 bg-background">
                                  {app.icon}
                                </div>
                                <Badge variant="outline" className="border-primary/50 text-primary font-mono text-xs">
                                  {app.category.toUpperCase()}
                                </Badge>
                              </div>
                            </CardHeader>
                            <CardContent className="pb-2">
                              <CardTitle className="text-lg font-mono text-foreground">{app.name}</CardTitle>
                              <CardDescription className="font-mono text-xs">{app.description}</CardDescription>
                            </CardContent>
                            <CardFooter className="flex gap-2">
                              <Button variant="secondary" className="flex-1 bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground font-mono uppercase text-xs">
                                {app.progress < 100 ? "INSTALL" : "LAUNCH"}
                              </Button>
                              <Button variant="outline" size="icon" className="border-primary/50 text-primary hover:bg-primary/10">
                                <Star className="h-4 w-4" />
                              </Button>
                            </CardFooter>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </section>
                </TabsContent>

                <TabsContent value="files" className="space-y-8 mt-0">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden border-2 border-primary bg-cyber-dark p-8 text-foreground relative"
                    >
                      {/* Cyber corner accents */}
                      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary" />
                      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary" />
                      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary" />
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary" />
                      
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-mono font-bold text-primary tracking-wider">YOUR_CREATIVE_FILES</h2>
                          <p className="max-w-[600px] text-muted-foreground font-mono">
                            {'>'} Access, manage, and share all your design files in one place.
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          <Button className="bg-primary/20 border border-primary text-primary hover:bg-primary/30 font-mono uppercase">
                            <Cloud className="mr-2 h-4 w-4" />
                            CLOUD_STORAGE
                          </Button>
                          <Button className="bg-primary text-primary-foreground hover:bg-primary/80 font-mono uppercase">
                            <Plus className="mr-2 h-4 w-4" />
                            UPLOAD_FILES
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  </section>

                  <div className="flex flex-wrap gap-3 mb-6">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                      <FileText className="mr-2 h-4 w-4" />
                      ALL_FILES
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      <Clock className="mr-2 h-4 w-4" />
                      RECENT
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      <Users className="mr-2 h-4 w-4" />
                      SHARED
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      <Star className="mr-2 h-4 w-4" />
                      FAVORITES
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      <Trash className="mr-2 h-4 w-4" />
                      TRASH
                    </Button>
                    <div className="flex-1"></div>
                    <div className="relative w-full md:w-auto mt-3 md:mt-0">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-primary/50" />
                      <Input
                        type="search"
                        placeholder="SEARCH_FILES_"
                        className="w-full border-primary/30 bg-background pl-9 md:w-[200px] font-mono text-sm focus:border-primary"
                      />
                    </div>
                  </div>

                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// ALL_FILES</h2>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="border-primary/50 text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                          <PanelLeft className="mr-2 h-4 w-4" />
                          FILTER
                        </Button>
                        <Button variant="outline" size="sm" className="border-primary/50 text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                          <ArrowUpDown className="mr-2 h-4 w-4" />
                          SORT
                        </Button>
                      </div>
                    </div>

                    <div className="border border-primary/30 bg-cyber-dark overflow-hidden">
                      <div className="bg-primary/10 border-b border-primary/30 p-3 hidden md:grid md:grid-cols-12 text-sm font-mono uppercase text-primary">
                        <div className="col-span-6">FILE_NAME</div>
                        <div className="col-span-2">APP</div>
                        <div className="col-span-2">SIZE</div>
                        <div className="col-span-2">MODIFIED</div>
                      </div>
                      <div className="divide-y divide-primary/20">
                        {recentFiles.map((file) => (
                          <motion.div
                            key={file.name}
                            whileHover={{ backgroundColor: "rgba(0,255,0,0.05)" }}
                            className="p-3 md:grid md:grid-cols-12 items-center flex flex-col md:flex-row gap-3 md:gap-0 transition-colors"
                          >
                            <div className="col-span-6 flex items-center gap-3 w-full md:w-auto">
                              <div className="flex h-10 w-10 items-center justify-center border border-primary/50 bg-background">
                                {file.icon}
                              </div>
                              <div>
                                <p className="font-mono text-foreground">{file.name}</p>
                                {file.shared && (
                                  <div className="flex items-center text-xs text-muted-foreground font-mono">
                                    <Users className="mr-1 h-3 w-3 text-primary" />
                                    SHARED: {file.collaborators} users
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="col-span-2 text-sm md:text-base font-mono text-muted-foreground">{file.app}</div>
                            <div className="col-span-2 text-sm md:text-base font-mono text-muted-foreground">{file.size}</div>
                            <div className="col-span-2 flex items-center justify-between w-full md:w-auto">
                              <span className="text-sm md:text-base font-mono text-muted-foreground">{file.modified}</span>
                              <div className="flex gap-1">
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary/50 hover:text-primary hover:bg-primary/10">
                                  <Share2 className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-primary/50 hover:text-primary hover:bg-primary/10">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </section>
                </TabsContent>

                <TabsContent value="projects" className="space-y-8 mt-0">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden border-2 border-primary bg-cyber-dark p-8 text-foreground relative"
                    >
                      {/* Cyber corner accents */}
                      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary" />
                      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary" />
                      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary" />
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary" />
                      
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-mono font-bold text-primary tracking-wider">PROJECT_MANAGEMENT</h2>
                          <p className="max-w-[600px] text-muted-foreground font-mono">
                            {'>'} Organize your creative work into projects and collaborate with your team.
                          </p>
                        </div>
                        <Button className="w-fit bg-primary text-primary-foreground hover:bg-primary/80 font-mono uppercase">
                          <Plus className="mr-2 h-4 w-4" />
                          NEW_PROJECT
                        </Button>
                      </div>
                    </motion.div>
                  </section>

                  <div className="flex flex-wrap gap-3 mb-6">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                      <Layers className="mr-2 h-4 w-4" />
                      ALL_PROJECTS
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      <Clock className="mr-2 h-4 w-4" />
                      RECENT
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      <Users className="mr-2 h-4 w-4" />
                      SHARED
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      <Archive className="mr-2 h-4 w-4" />
                      ARCHIVED
                    </Button>
                    <div className="flex-1"></div>
                    <div className="relative w-full md:w-auto mt-3 md:mt-0">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-primary/50" />
                      <Input
                        type="search"
                        placeholder="SEARCH_PROJECTS_"
                        className="w-full border-primary/30 bg-background pl-9 md:w-[200px] font-mono text-sm focus:border-primary"
                      />
                    </div>
                  </div>

                  <section className="space-y-4">
                    <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// ACTIVE_PROJECTS</h2>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                      {projects.map((project) => (
                        <motion.div key={project.name} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                          <Card className="overflow-hidden border border-primary/30 bg-cyber-dark hover:border-primary transition-all duration-300">
                            <CardHeader>
                              <div className="flex items-center justify-between">
                                <CardTitle className="font-mono text-foreground">{project.name}</CardTitle>
                                <Badge variant="outline" className="border-cyan-400/50 text-cyan-400 font-mono text-xs">
                                  DUE: {project.dueDate}
                                </Badge>
                              </div>
                              <CardDescription className="font-mono text-xs">{project.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm font-mono">
                                  <span className="text-muted-foreground">PROGRESS</span>
                                  <span className="text-primary">{project.progress}%</span>
                                </div>
                                <div className="h-2 bg-background border border-primary/30">
                                  <div 
                                    className="h-full bg-primary transition-all duration-500"
                                    style={{ width: `${project.progress}%` }}
                                  />
                                </div>
                              </div>
                              <div className="flex items-center justify-between text-sm text-muted-foreground font-mono text-xs">
                                <div className="flex items-center">
                                  <Users className="mr-1 h-4 w-4 text-primary" />
                                  {project.members} MEMBERS
                                </div>
                                <div className="flex items-center">
                                  <FileText className="mr-1 h-4 w-4 text-primary" />
                                  {project.files} FILES
                                </div>
                              </div>
                            </CardContent>
                            <CardFooter className="flex gap-2">
                              <Button variant="secondary" className="flex-1 bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground font-mono uppercase text-xs">
                                OPEN_PROJECT
                              </Button>
                              <Button variant="outline" size="icon" className="border-primary/50 text-primary hover:bg-primary/10">
                                <Share2 className="h-4 w-4" />
                              </Button>
                            </CardFooter>
                          </Card>
                        </motion.div>
                      ))}
                      <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                        <Card className="flex h-full flex-col items-center justify-center border border-dashed border-primary/50 bg-cyber-dark p-8 hover:border-primary transition-all duration-300">
                          <div className="mb-4 flex h-12 w-12 items-center justify-center border border-primary/50 bg-background">
                            <Plus className="h-6 w-6 text-primary" />
                          </div>
                          <h3 className="text-lg font-mono text-foreground">CREATE_NEW_PROJECT</h3>
                          <p className="mb-4 text-center text-sm text-muted-foreground font-mono text-xs">
                            Start a new creative project from scratch or use a template
                          </p>
                          <Button className="bg-primary text-primary-foreground hover:bg-primary/80 font-mono uppercase">NEW_PROJECT</Button>
                        </Card>
                      </motion.div>
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// PROJECT_TEMPLATES</h2>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      <Card className="overflow-hidden border border-primary/30 bg-cyber-dark hover:border-primary transition-colors">
                        <div className="aspect-video border-b border-primary/30 bg-primary/10 p-6 relative">
                          <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-primary" />
                          <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-primary" />
                          <h3 className="text-lg font-mono text-primary">BRAND_IDENTITY</h3>
                          <p className="text-sm text-muted-foreground font-mono text-xs">Complete brand design package</p>
                        </div>
                        <CardFooter className="flex justify-between p-4">
                          <Badge variant="outline" className="border-primary/50 text-primary font-mono text-xs">
                            POPULAR
                          </Badge>
                          <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 font-mono text-xs">
                            USE_TEMPLATE
                          </Button>
                        </CardFooter>
                      </Card>
                      <Card className="overflow-hidden border border-cyan-400/30 bg-cyber-dark hover:border-cyan-400 transition-colors">
                        <div className="aspect-video border-b border-cyan-400/30 bg-cyan-400/10 p-6 relative">
                          <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-cyan-400" />
                          <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-cyan-400" />
                          <h3 className="text-lg font-mono text-cyan-400">MARKETING_CAMPAIGN</h3>
                          <p className="text-sm text-muted-foreground font-mono text-xs">Multi-channel marketing assets</p>
                        </div>
                        <CardFooter className="flex justify-between p-4">
                          <Badge variant="outline" className="border-cyan-400/50 text-cyan-400 font-mono text-xs">
                            NEW
                          </Badge>
                          <Button variant="ghost" size="sm" className="text-cyan-400 hover:bg-cyan-400/10 font-mono text-xs">
                            USE_TEMPLATE
                          </Button>
                        </CardFooter>
                      </Card>
                      <Card className="overflow-hidden border border-primary/30 bg-cyber-dark hover:border-primary transition-colors">
                        <div className="aspect-video border-b border-primary/30 bg-primary/10 p-6 relative">
                          <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-primary" />
                          <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-primary" />
                          <h3 className="text-lg font-mono text-primary">WEBSITE_REDESIGN</h3>
                          <p className="text-sm text-muted-foreground font-mono text-xs">Complete website design workflow</p>
                        </div>
                        <CardFooter className="flex justify-between p-4">
                          <Badge variant="outline" className="border-primary/50 text-primary font-mono text-xs">
                            FEATURED
                          </Badge>
                          <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 font-mono text-xs">
                            USE_TEMPLATE
                          </Button>
                        </CardFooter>
                      </Card>
                      <Card className="overflow-hidden border border-cyan-400/30 bg-cyber-dark hover:border-cyan-400 transition-colors">
                        <div className="aspect-video border-b border-cyan-400/30 bg-cyan-400/10 p-6 relative">
                          <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-cyan-400" />
                          <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-cyan-400" />
                          <h3 className="text-lg font-mono text-cyan-400">PRODUCT_LAUNCH</h3>
                          <p className="text-sm text-muted-foreground font-mono text-xs">Product launch campaign assets</p>
                        </div>
                        <CardFooter className="flex justify-between p-4">
                          <Badge variant="outline" className="border-cyan-400/50 text-cyan-400 font-mono text-xs">
                            POPULAR
                          </Badge>
                          <Button variant="ghost" size="sm" className="text-cyan-400 hover:bg-cyan-400/10 font-mono text-xs">
                            USE_TEMPLATE
                          </Button>
                        </CardFooter>
                      </Card>
                    </div>
                  </section>
                </TabsContent>

                <TabsContent value="learn" className="space-y-8 mt-0">
                  <section>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="overflow-hidden border-2 border-primary bg-cyber-dark p-8 text-foreground relative"
                    >
                      {/* Cyber corner accents */}
                      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary" />
                      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary" />
                      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary" />
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary" />
                      
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="space-y-2">
                          <h2 className="text-3xl font-mono font-bold text-primary tracking-wider">LEARN_&_GROW</h2>
                          <p className="max-w-[600px] text-muted-foreground font-mono">
                            {'>'} Expand your creative skills with tutorials, courses, and resources.
                          </p>
                        </div>
                        <Button className="w-fit bg-primary text-primary-foreground hover:bg-primary/80 font-mono uppercase">
                          <Crown className="mr-2 h-4 w-4" />
                          UPGRADE_TO_PRO
                        </Button>
                      </div>
                    </motion.div>
                  </section>

                  <div className="flex flex-wrap gap-3 mb-6">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                      <Play className="mr-2 h-4 w-4" />
                      ALL_TUTORIALS
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      <BookOpen className="mr-2 h-4 w-4" />
                      COURSES
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      <Lightbulb className="mr-2 h-4 w-4" />
                      TIPS_TRICKS
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      <TrendingUp className="mr-2 h-4 w-4" />
                      TRENDING
                    </Button>
                    <Button variant="outline" className="border-primary/50 text-primary/70 hover:bg-primary/10 font-mono uppercase text-xs">
                      <Bookmark className="mr-2 h-4 w-4" />
                      SAVED
                    </Button>
                    <div className="flex-1"></div>
                    <div className="relative w-full md:w-auto mt-3 md:mt-0">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-primary/50" />
                      <Input
                        type="search"
                        placeholder="SEARCH_TUTORIALS_"
                        className="w-full border-primary/30 bg-background pl-9 md:w-[200px] font-mono text-sm focus:border-primary"
                      />
                    </div>
                  </div>

                  <section className="space-y-4">
                    <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// FEATURED_TUTORIALS</h2>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {tutorials.slice(0, 3).map((tutorial) => (
                        <motion.div key={tutorial.title} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                          <Card className="overflow-hidden border border-primary/30 bg-cyber-dark hover:border-primary transition-colors">
                            <div className="aspect-video overflow-hidden bg-primary/10 border-b border-primary/30 relative">
                              <div className="absolute inset-0 flex items-center justify-center">
                                <Button size="icon" variant="secondary" className="h-14 w-14 bg-primary/20 border border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                                  <Play className="h-6 w-6" />
                                </Button>
                              </div>
                              <div className="absolute bottom-0 left-0 right-0 bg-cyber-dark/90 border-t border-primary/30 p-4">
                                <Badge className="bg-primary/20 text-primary border border-primary/50 font-mono text-xs">
                                  {tutorial.category.toUpperCase()}
                                </Badge>
                                <h3 className="mt-2 text-lg font-mono text-foreground">{tutorial.title}</h3>
                              </div>
                            </div>
                            <CardContent className="p-4">
                              <p className="text-sm text-muted-foreground font-mono text-xs">{tutorial.description}</p>
                              <div className="mt-4 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Avatar className="h-6 w-6 border border-primary/50">
                                    <AvatarFallback className="bg-primary/20 text-primary text-xs font-mono">{tutorial.instructor.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                  <span className="text-sm font-mono text-muted-foreground">{tutorial.instructor}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
                                  <Clock className="h-4 w-4 text-primary" />
                                  {tutorial.duration}
                                </div>
                              </div>
                            </CardContent>
                            <CardFooter className="flex items-center justify-between border-t border-primary/30 p-4">
                              <Badge variant="outline" className="border-cyan-400/50 text-cyan-400 font-mono text-xs">
                                {tutorial.level.toUpperCase()}
                              </Badge>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground font-mono">
                                <Eye className="h-4 w-4 text-primary" />
                                {tutorial.views} VIEWS
                              </div>
                            </CardFooter>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// POPULAR_COURSES</h2>
                      <Button variant="ghost" className="text-primary hover:bg-primary/10 font-mono uppercase text-xs">
                        VIEW_ALL
                      </Button>
                    </div>
                    <div className="border border-primary/30 bg-cyber-dark overflow-hidden">
                      <div className="divide-y divide-primary/20">
                        {tutorials.slice(3, 5).map((tutorial) => (
                          <motion.div
                            key={tutorial.title}
                            whileHover={{ backgroundColor: "rgba(0,255,0,0.05)" }}
                            className="p-4 flex flex-col md:flex-row gap-3 transition-colors"
                          >
                            <div className="flex-shrink-0">
                              <div className="relative h-20 w-20 overflow-hidden border border-primary/50 bg-primary/10">
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <Play className="h-8 w-8 text-primary" />
                                </div>
                              </div>
                            </div>
                            <div className="flex-1">
                              <h3 className="font-mono text-foreground">{tutorial.title}</h3>
                              <p className="text-sm text-muted-foreground font-mono text-xs">{tutorial.description}</p>
                              <div className="mt-2 flex flex-wrap items-center gap-3">
                                <Badge variant="outline" className="border-cyan-400/50 text-cyan-400 font-mono text-xs">
                                  {tutorial.level.toUpperCase()}
                                </Badge>
                                <div className="flex items-center gap-1 text-sm text-muted-foreground font-mono">
                                  <Clock className="h-3 w-3 text-primary" />
                                  {tutorial.duration}
                                </div>
                                <div className="flex items-center gap-1 text-sm text-muted-foreground font-mono">
                                  <Eye className="h-3 w-3 text-primary" />
                                  {tutorial.views} VIEWS
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center">
                              <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 font-mono text-xs">
                                WATCH_NOW
                              </Button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h2 className="text-2xl font-mono font-bold text-primary tracking-wide">// LEARNING_PATHS</h2>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                      <Card className="overflow-hidden border border-primary/30 bg-cyber-dark hover:border-primary transition-all duration-300">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <Badge className="bg-cyan-400/20 text-cyan-400 border border-cyan-400/50 font-mono text-xs">BEGINNER</Badge>
                            <Award className="h-5 w-5 text-primary" />
                          </div>
                          <CardTitle className="mt-2 font-mono text-foreground">UI/UX_DESIGN_FUNDAMENTALS</CardTitle>
                          <CardDescription className="font-mono text-xs">Master the basics of user interface and experience design</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm font-mono">
                              <span className="text-muted-foreground">8 COURSES | 24H</span>
                              <span className="text-primary">4.8 RATING</span>
                            </div>
                            <div className="h-2 bg-background border border-primary/30">
                              <div className="h-full bg-primary transition-all duration-500" style={{ width: '30%' }} />
                            </div>
                            <p className="text-xs text-muted-foreground font-mono">30% COMPLETED</p>
                          </div>
                        </CardContent>
                        <CardFooter>
                          <Button variant="secondary" className="w-full bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground font-mono uppercase text-xs">
                            CONTINUE_LEARNING
                          </Button>
                        </CardFooter>
                      </Card>

                      <Card className="overflow-hidden border border-cyan-400/30 bg-cyber-dark hover:border-cyan-400 transition-all duration-300">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <Badge className="bg-primary/20 text-primary border border-primary/50 font-mono text-xs">INTERMEDIATE</Badge>
                            <Award className="h-5 w-5 text-cyan-400" />
                          </div>
                          <CardTitle className="mt-2 font-mono text-foreground">DIGITAL_ILLUSTRATION_MASTERY</CardTitle>
                          <CardDescription className="font-mono text-xs">Create stunning digital artwork and illustrations</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm font-mono">
                              <span className="text-muted-foreground">12 COURSES | 36H</span>
                              <span className="text-cyan-400">4.9 RATING</span>
                            </div>
                            <div className="h-2 bg-background border border-cyan-400/30">
                              <div className="h-full bg-cyan-400 transition-all duration-500" style={{ width: '0%' }} />
                            </div>
                            <p className="text-xs text-muted-foreground font-mono">NOT_STARTED</p>
                          </div>
                        </CardContent>
                        <CardFooter>
                          <Button variant="secondary" className="w-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 hover:bg-cyan-400 hover:text-black font-mono uppercase text-xs">
                            START_LEARNING
                          </Button>
                        </CardFooter>
                      </Card>

                      <Card className="overflow-hidden border border-primary/30 bg-cyber-dark hover:border-primary transition-all duration-300">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <Badge className="bg-red-500/20 text-red-400 border border-red-500/50 font-mono text-xs">ADVANCED</Badge>
                            <Award className="h-5 w-5 text-primary" />
                          </div>
                          <CardTitle className="mt-2 font-mono text-foreground">MOTION_GRAPHICS_&_ANIMATION</CardTitle>
                          <CardDescription className="font-mono text-xs">Create professional motion graphics and animations</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm font-mono">
                              <span className="text-muted-foreground">10 COURSES | 30H</span>
                              <span className="text-primary">4.7 RATING</span>
                            </div>
                            <div className="h-2 bg-background border border-primary/30">
                              <div className="h-full bg-primary transition-all duration-500" style={{ width: '0%' }} />
                            </div>
                            <p className="text-xs text-muted-foreground font-mono">NOT_STARTED</p>
                          </div>
                        </CardContent>
                        <CardFooter>
                          <Button variant="secondary" className="w-full bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground font-mono uppercase text-xs">
                            START_LEARNING
                          </Button>
                        </CardFooter>
                      </Card>
                    </div>
                  </section>
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
