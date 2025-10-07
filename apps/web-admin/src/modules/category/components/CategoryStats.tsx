import { ArrowUpRight, BarChart3, Edit, RefreshCw } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@metube/ui"

type StatCardProps = {
  title: string
  icon: React.ReactNode
  value: string | number
  description: string
}

const StatCard = ({ title, icon, value, description }: StatCardProps) => (
  <Card className="overflow-hidden">
    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <div className="w-4 h-4 text-muted-foreground">{icon}</div>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground mt-1">{description}</p>
    </CardContent>
  </Card>
)

export default function CategoryStats() {
  const stats = [
    {
      title: "Total Categories",
      icon: <RefreshCw />,
      value: 42,
      description: "8 parent categories",
    },
    {
      title: "Featured Categories",
      icon: <Edit />,
      value: 12,
      description: "Shown on homepage",
    },
    {
      title: "Most Popular",
      icon: <BarChart3 />,
      value: "Gaming",
      description: "28,450 videos",
    },
    {
      title: "Fastest Growing",
      icon: <ArrowUpRight />,
      value: "Technology",
      description: "+24% this month",
    },
  ]
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-2">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  )
}
